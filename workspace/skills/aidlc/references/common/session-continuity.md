# Session Continuity

## Resuming Work

When detecting an existing AI-DLC project (aidlc-state.md exists):

1. **Read `aidlc-state.md`** to determine current progress
2. **Load previous stage artifacts** relevant to the current stage
3. **Present status summary**:
   - Project name
   - Current phase (INCEPTION / CONSTRUCTION / OPERATIONS)
   - Current stage
   - Last completed step
   - Next step
4. **Ask**: Continue where left off, or review a previous stage?

## Smart Context Loading by Stage

| Resuming At | Load These Artifacts |
|-------------|---------------------|
| Early stages (WD, RE) | Workspace analysis |
| Requirements / Stories | Reverse engineering + requirements artifacts |
| Design stages | Requirements + stories + architecture + design |
| Code stages | ALL artifacts + existing code files |

## Artifact Loading Order

Load ONE file at a time, sequentially:
1. `aidlc-state.md` (always first)
2. `audit.md` (recent entries)
3. Stage-specific artifacts in dependency order

## Error Handling

If artifacts are missing or corrupted:
1. Log the issue in `audit.md`
2. Inform the user which artifacts are missing
3. Offer to regenerate from available context
4. Do NOT silently proceed with incomplete context
