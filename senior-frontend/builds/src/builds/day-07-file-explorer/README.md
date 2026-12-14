# Day 7 · File explorer with an accessible tree (React + TS)

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Atlassian (accessible ARIA file tree), Cars24 (File Explorer), Swiggy SDE-1 OA, Postman (nested folders) | 75 min | Immutable recursive updates, duplicate-name validation, roving-tabindex keyboard navigation |

## Contract (the tests use exactly this)

```ts
interface FsNode { id: string; name: string; type: 'file' | 'folder'; children?: FsNode[] }
<FileExplorer initialTree={FsNode[]} onChange?={(tree: FsNode[]) => void} />
```

## Requirements

**Tree and display**

1. A `<ul role="tree" aria-label="Files">`. Each node is an `<li role="treeitem">` with `aria-label={name}` and `aria-level` (1 for the root level). Folders also have `aria-expanded`.
2. Folders start **collapsed**. A collapsed folder's children are **not rendered**. An expanded folder renders its children inside `<ul role="group">`.
3. Clicking a folder's **name** toggles it.
4. Within each level, folders come before files; names sort case-insensitively.

**Actions** (buttons, matched by these exact accessible names)

5. Toolbar above the tree: `New file` and `New folder` add at the root level.
6. Each folder row has `New file in {name}` and `New folder in {name}`. Every row has `Rename {name}` and `Delete {name}`.
7. **Add:** show a text input labelled `New file name` or `New folder name`. **Enter** commits, **Escape** cancels, and a blank name cancels. Adding inside a collapsed folder expands it first.
8. **Rename:** show an input labelled `New name for {name}`, pre-filled with the current name. Enter commits, Escape cancels, and a blank name keeps the old one.
9. **Duplicates:** a name that matches a sibling, ignoring case, is rejected. Show `"{name}" already exists here` in an element with `role="alert"` and keep the input open. Renaming a node to its own current name is fine.
10. **Delete** removes the node and everything inside it. No confirm dialog; never use `window.confirm` in an interview.
11. Call `onChange(newTree)` after every successful add, rename or delete. **Never mutate** `initialTree`: build new objects along the changed path.

**Keyboard (WAI-ARIA tree pattern)**

12. **Roving tabindex:** exactly one treeitem has `tabIndex={0}`, the focused one (the first item at the start). All the others have `-1`.
13. With a treeitem focused:
    - **ArrowDown / ArrowUp** move to the next or previous visible item.
    - **ArrowRight** on a collapsed folder expands it; on an expanded folder it moves to the first child.
    - **ArrowLeft** on an expanded folder collapses it; otherwise it moves to the parent.
    - **Enter** on a folder toggles it.

## Suggested plan for the 75 minutes

- **0–10 min:** types, sample data, recursive render with expand/collapse.
- **10–35 min:** pure helpers (`insertNode`, `renameNode`, `removeNode`, `siblingsOf`), then wire up add, rename and delete.
- **35–50 min:** duplicate validation and the input states.
- **50–70 min:** keyboard. Flatten the visible items into a list; arrow keys move an index.
- **70–75 min:** read your code once for naming and dead code.

## Run it

```bash
npm run sfe dev                      # sidebar → Day 7 · File explorer
npm run sfe watch -- day-07
```

## Follow-ups interviewers ask

1. 50,000 files: what do you change? (Virtualise the flattened visible list; lazy-load folder children from an API; memoise rows.)
2. Where does state live if the tree comes from a server? (Server cache with React Query; optimistic rename with rollback on 409.)
3. Drag and drop to move files. How do you stop a folder being dropped into its own child?
4. Is a button inside a `treeitem` accessible? What would you do instead? (Context menu or toolbar acting on the focused item; `aria-activedescendant` as an alternative to roving tabindex.)

## Retro (fill in after the time box)

- Finished in: __ min. Tests passing: __ / __
- What slowed me down:
- What I'd structure differently:
