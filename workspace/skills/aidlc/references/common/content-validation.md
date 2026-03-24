# Content Validation Rules

## MANDATORY: Validate Before Writing

All generated content MUST be validated before writing to files.

## Mermaid Diagram Validation

1. **Syntax check**: Validate Mermaid syntax before file creation
2. **Character escaping**: Node IDs use alphanumeric + underscore only; escape `"` and `'` in labels
3. **Connection validation**: All flowchart connections must reference valid node IDs
4. **Fallback**: Always include a text alternative alongside Mermaid diagrams

### Pattern
```markdown
### Workflow (Mermaid)
\`\`\`mermaid
[validated diagram]
\`\`\`

### Workflow (Text Fallback)
Phase 1: INCEPTION
  - Workspace Detection (COMPLETED)
  - Requirements Analysis (IN PROGRESS)
```

## ASCII Diagram Standards

1. Use ONLY: `+` `-` `|` `^` `v` `<` `>` and spaces
2. NO Unicode box-drawing characters (`┌` `─` `│` `└` etc.)
3. All lines in a diagram MUST be same width
4. Spaces only (NO tabs)
5. Verify box corners align vertically

## General Checklist

- [ ] Validate embedded code blocks (Mermaid, JSON, YAML)
- [ ] Check special character escaping
- [ ] Verify markdown syntax correctness
- [ ] Include fallback content for complex visual elements

## On Validation Failure

1. Log what failed
2. Use text-based fallback
3. Don't block the workflow on validation failures
4. Inform the user that simplified content was used
