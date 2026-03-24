#!/usr/bin/env node

/**
 * dag-scheduler.mjs — AIDLC Construction DAG 调度器
 *
 * 输入：task-spec 目录（解析每个 .md 文件的调度元数据）
 * 输出：Execution Groups + Wave 划分 + execution-plan.md
 *
 * 用法：
 *   node dag-scheduler.mjs <tasks-dir> [--out <output-file>] [--json]
 *
 * 示例：
 *   node dag-scheduler.mjs aidlc-docs/construction/tasks/
 *   node dag-scheduler.mjs aidlc-docs/construction/tasks/ --out aidlc-docs/construction/plans/execution-plan.md
 *   node dag-scheduler.mjs aidlc-docs/construction/tasks/ --json
 */

import { readFileSync, readdirSync, writeFileSync } from 'fs';
import { join, basename } from 'path';

// ─── Parse CLI args ─────────────────────────────────────────────
const args = process.argv.slice(2);
let tasksDir = null;
let outFile = null;
let jsonMode = false;

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out' && args[i + 1]) { outFile = args[++i]; continue; }
  if (args[i] === '--json') { jsonMode = true; continue; }
  if (!tasksDir) { tasksDir = args[i]; continue; }
}

if (!tasksDir) {
  console.error('Usage: node dag-scheduler.mjs <tasks-dir> [--out <file>] [--json]');
  process.exit(1);
}

// ─── Parse task-spec metadata ───────────────────────────────────
function parseTaskSpec(filePath) {
  const content = readFileSync(filePath, 'utf-8');
  const name = basename(filePath, '.md');

  // Parse title
  const titleMatch = content.match(/^#\s+Task:\s*(.+)/m);
  const title = titleMatch ? titleMatch[1].trim() : name;

  // Find 调度元数据 section
  const metaSection = content.split(/^##\s+调度元数据/m)[1];
  if (!metaSection) {
    console.error(`⚠️  ${name}: 没有找到 "## 调度元数据" 段落，跳过`);
    return null;
  }

  // Parse depends_on
  const depsMatch = metaSection.match(/depends_on:\s*\[([^\]]*)\]/);
  const dependsOn = depsMatch
    ? depsMatch[1].split(',').map(s => s.trim()).filter(Boolean)
    : [];

  // Parse touches
  const touchesMatch = metaSection.match(/touches:\s*\[([^\]]*)\]/);
  const touches = touchesMatch
    ? touchesMatch[1].split(',').map(s => s.trim()).filter(Boolean)
    : [];

  return { name, title, dependsOn, touches, file: basename(filePath) };
}

// ─── Read all task-specs ────────────────────────────────────────
const files = readdirSync(tasksDir)
  .filter(f => f.endsWith('.md'))
  .sort();

const tasks = [];
const taskMap = new Map(); // name → task

for (const f of files) {
  const task = parseTaskSpec(join(tasksDir, f));
  if (task) {
    tasks.push(task);
    taskMap.set(task.name, task);
  }
}

if (tasks.length === 0) {
  console.error('❌ 没有找到包含调度元数据的 task-spec');
  process.exit(1);
}

console.error(`📋 解析了 ${tasks.length} 个 task-spec`);

// ─── Validate dependencies ─────────────────────────────────────
let hasErrors = false;
for (const task of tasks) {
  for (const dep of task.dependsOn) {
    if (!taskMap.has(dep)) {
      console.error(`❌ ${task.name}: depends_on "${dep}" 不存在`);
      hasErrors = true;
    }
  }
}

// ─── Detect file conflicts (touches intersection) ──────────────
const conflicts = []; // [taskA, taskB, sharedFiles]

for (let i = 0; i < tasks.length; i++) {
  for (let j = i + 1; j < tasks.length; j++) {
    const a = tasks[i], b = tasks[j];
    const shared = a.touches.filter(f => b.touches.includes(f));
    if (shared.length > 0) {
      conflicts.push({ a: a.name, b: b.name, files: shared });
      console.error(`⚠️  文件冲突: ${a.name} ↔ ${b.name} → ${shared.join(', ')}`);
    }
  }
}

// ─── Union-Find for grouping ───────────────────────────────────
const parent = new Map();
function find(x) {
  if (!parent.has(x)) parent.set(x, x);
  if (parent.get(x) !== x) parent.set(x, find(parent.get(x)));
  return parent.get(x);
}
function union(x, y) {
  const px = find(x), py = find(y);
  if (px !== py) parent.set(py, px);
}

// Initialize each task as its own group
for (const t of tasks) find(t.name);

// Merge tasks with file conflicts
for (const c of conflicts) {
  union(c.a, c.b);
}

// Merge tasks where B depends on A AND they share touches
// (already covered by conflict detection above, but also handle
// explicit intra-group dependency chains)
for (const task of tasks) {
  for (const dep of task.dependsOn) {
    const depTask = taskMap.get(dep);
    if (depTask) {
      const shared = task.touches.filter(f => depTask.touches.includes(f));
      if (shared.length > 0) {
        union(task.name, dep);
      }
    }
  }
}

// ─── Build Execution Groups ────────────────────────────────────
const groupMembers = new Map(); // root → [task names]
for (const t of tasks) {
  const root = find(t.name);
  if (!groupMembers.has(root)) groupMembers.set(root, []);
  groupMembers.get(root).push(t.name);
}

// Assign group labels (G0, GA, GB, ...)
const groups = [];
const taskToGroup = new Map();
let groupIndex = 0;

// Sort groups by earliest task position for stable labeling
const sortedRoots = [...groupMembers.keys()].sort((a, b) => {
  const idxA = tasks.findIndex(t => t.name === groupMembers.get(a)[0]);
  const idxB = tasks.findIndex(t => t.name === groupMembers.get(b)[0]);
  return idxA - idxB;
});

for (const root of sortedRoots) {
  const members = groupMembers.get(root);
  const label = groupIndex === 0 ? 'G0' : `G${String.fromCharCode(64 + groupIndex)}`;
  groupIndex++;

  // Topological sort within group (respect internal depends_on)
  const sorted = topoSortSubset(members);

  const group = {
    label,
    tasks: sorted,
    dependsOnGroups: new Set(),
  };
  groups.push(group);
  for (const m of members) taskToGroup.set(m, group);
}

function topoSortSubset(names) {
  const nameSet = new Set(names);
  const inDeg = new Map();
  const adj = new Map();
  for (const n of names) { inDeg.set(n, 0); adj.set(n, []); }
  for (const n of names) {
    const t = taskMap.get(n);
    for (const dep of t.dependsOn) {
      if (nameSet.has(dep)) {
        adj.get(dep).push(n);
        inDeg.set(n, inDeg.get(n) + 1);
      }
    }
  }
  const queue = names.filter(n => inDeg.get(n) === 0);
  const result = [];
  while (queue.length) {
    const cur = queue.shift();
    result.push(cur);
    for (const next of adj.get(cur)) {
      inDeg.set(next, inDeg.get(next) - 1);
      if (inDeg.get(next) === 0) queue.push(next);
    }
  }
  if (result.length !== names.length) {
    console.error(`❌ 组内存在循环依赖: ${names.join(', ')}`);
    hasErrors = true;
    return names; // fallback
  }
  return result;
}

// ─── Build Group DAG ────────────────────────────────────────────
for (const group of groups) {
  for (const taskName of group.tasks) {
    const task = taskMap.get(taskName);
    for (const dep of task.dependsOn) {
      const depGroup = taskToGroup.get(dep);
      if (depGroup && depGroup !== group) {
        group.dependsOnGroups.add(depGroup.label);
      }
    }
  }
}

// ─── Topological sort → Waves ───────────────────────────────────
const groupMap = new Map(groups.map(g => [g.label, g]));
const waves = [];
const assigned = new Set();

let safety = 0;
while (assigned.size < groups.length) {
  if (safety++ > groups.length + 1) {
    console.error('❌ 检测到 Group 间循环依赖！');
    hasErrors = true;
    break;
  }

  const wave = [];
  for (const group of groups) {
    if (assigned.has(group.label)) continue;
    const allDepsAssigned = [...group.dependsOnGroups].every(d => assigned.has(d));
    if (allDepsAssigned) wave.push(group);
  }

  if (wave.length === 0 && assigned.size < groups.length) {
    console.error('❌ 无法继续调度，可能存在循环依赖');
    hasErrors = true;
    break;
  }

  waves.push(wave);
  for (const g of wave) {
    assigned.add(g.label);
    g.wave = waves.length - 1;
  }
}

// Assign wave number to each task
for (const group of groups) {
  for (const taskName of group.tasks) {
    const task = taskMap.get(taskName);
    task.group = group.label;
    task.wave = group.wave;
  }
}

if (hasErrors) {
  console.error('\n❌ 存在错误，请修复后重新运行');
  process.exit(1);
}

// ─── JSON output ────────────────────────────────────────────────
if (jsonMode) {
  const result = {
    tasks: tasks.map(t => ({
      name: t.name, title: t.title, file: t.file,
      dependsOn: t.dependsOn, touches: t.touches,
      group: t.group, wave: t.wave,
    })),
    groups: groups.map(g => ({
      label: g.label, tasks: g.tasks,
      dependsOn: [...g.dependsOnGroups],
      wave: g.wave,
    })),
    conflicts: conflicts.map(c => ({ a: c.a, b: c.b, files: c.files })),
    waves: waves.map((w, i) => ({
      wave: i,
      groups: w.map(g => g.label),
      parallel: w.length > 1,
    })),
    stats: {
      totalTasks: tasks.length,
      totalGroups: groups.length,
      totalWaves: waves.length,
      maxParallel: Math.max(...waves.map(w => w.length)),
    },
  };
  console.log(JSON.stringify(result, null, 2));
  process.exit(0);
}

// ─── Generate execution-plan.md ─────────────────────────────────
const lines = [];
lines.push('# Execution Plan');
lines.push('');
lines.push(`> 自动生成 · ${new Date().toISOString().slice(0, 19)}Z · dag-scheduler.mjs`);
lines.push('');

// Stats
lines.push('## 概览');
lines.push('');
lines.push(`- Tasks: ${tasks.length}`);
lines.push(`- Execution Groups: ${groups.length}`);
lines.push(`- Waves: ${waves.length}`);
lines.push(`- 最大并行度: ${Math.max(...waves.map(w => w.length))}`);
lines.push('');

// Conflicts
if (conflicts.length > 0) {
  lines.push('## 文件冲突（已自动合并到同一 Group）');
  lines.push('');
  for (const c of conflicts) {
    lines.push(`- **${c.a}** ↔ **${c.b}**: \`${c.files.join('`, `')}\``);
  }
  lines.push('');
}

// Mermaid DAG
lines.push('## Task DAG');
lines.push('');
lines.push('```mermaid');
lines.push('graph TD');
for (const task of tasks) {
  const label = `${task.name}["${task.name}<br/>${task.title}"]`;
  lines.push(`    ${label}`);
}
for (const task of tasks) {
  for (const dep of task.dependsOn) {
    lines.push(`    ${dep} --> ${task.name}`);
  }
}
// Highlight groups with subgraph
for (const group of groups) {
  if (group.tasks.length > 1) {
    lines.push(`    subgraph ${group.label}["${group.label} (合并组)"]`);
    for (const t of group.tasks) {
      lines.push(`        ${t}`);
    }
    lines.push('    end');
  }
}
lines.push('```');
lines.push('');

// Execution Groups table
lines.push('## Execution Groups');
lines.push('');
lines.push('| Group | Tasks | Kiro Session | Wave | 依赖 |');
lines.push('|-------|-------|-------------|------|------|');
for (const group of groups) {
  const taskList = group.tasks.join(', ');
  const session = `proj-${group.label.toLowerCase()}`;
  const deps = group.dependsOnGroups.size > 0 ? [...group.dependsOnGroups].join(', ') : '—';
  lines.push(`| ${group.label} | ${taskList} | ${session} | ${group.wave} | ${deps} |`);
}
lines.push('');

// Wave schedule
lines.push('## Wave 调度');
lines.push('');
for (let i = 0; i < waves.length; i++) {
  const wave = waves[i];
  const groupLabels = wave.map(g => {
    const taskNames = g.tasks.map(t => taskMap.get(t).title).join(' → ');
    return `${g.label}(${taskNames})`;
  });

  const mode = wave.length > 1 ? `**并行 ×${wave.length}**` : '串行';
  lines.push(`- **Wave ${i}**: ${groupLabels.join(' | ')} — ${mode}`);
}
lines.push('');

// Per-task detail
lines.push('## Task 详情');
lines.push('');
lines.push('| Task | Title | Group | Wave | depends_on | touches |');
lines.push('|------|-------|-------|------|-----------|---------|');
for (const task of tasks) {
  const deps = task.dependsOn.length > 0 ? task.dependsOn.join(', ') : '—';
  const touch = task.touches.length > 0 ? task.touches.map(t => `\`${t}\``).join(', ') : '—';
  lines.push(`| ${task.name} | ${task.title} | ${task.group} | ${task.wave} | ${deps} | ${touch} |`);
}
lines.push('');

// Footer
lines.push('---');
lines.push('');
lines.push('_由 dag-scheduler.mjs 自动生成。如需修改分组，请调整 task-spec 中的 depends_on 和 touches 字段后重新运行。_');

const output = lines.join('\n');

if (outFile) {
  writeFileSync(outFile, output, 'utf-8');
  console.error(`\n✅ 已写入 ${outFile}`);
} else {
  console.log(output);
}

console.error(`\n📊 结果: ${tasks.length} tasks → ${groups.length} groups → ${waves.length} waves (最大并行 ${Math.max(...waves.map(w => w.length))})`);
