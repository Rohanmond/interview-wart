# Day 7 · File explorer with an accessible tree (React + TS)

| Asked at | Time box | Senior twist |
| --- | --- | --- |
| Atlassian (accessible ARIA file tree), Cars24 (File Explorer), Swiggy SDE-1 OA, Postman (nested folders) | 75 min | Immutable recursive updates, duplicate-name validation, roving-tabindex keyboard navigation |

## What you're building

A **VS Code-style file tree**, built in React:

```
[New file] [New folder]
▸ public                [+f] [+d] [✎] [✕]
▾ src                   [+f] [+d] [✎] [✕]
    ▸ components        [+f] [+d] [✎] [✕]
      App.tsx                     [✎] [✕]
      index.ts                    [✎] [✕]
  package.json                    [✎] [✕]
  README.md                       [✎] [✕]
```

- Click a folder name to open or close it.
- The buttons add a file or folder inside a folder, rename, or delete.
- New names are typed into a small input: Enter saves, Escape cancels, and duplicate names are rejected.
- Keyboard users move with the arrow keys, like in VS Code's explorer.

The tests check behaviour through **accessible names and roles** (`treeitem`, `aria-expanded`, button labels), so your markup has to follow the contract below.

## How to approach it

1. **State:** `tree` (the data), `expanded` (a `Set` of open folder ids), `draft` (what is being added or renamed, if anything), `error` (the duplicate message), and later `focusedId` for the keyboard.
2. **Render recursively:** a function that renders one level and calls itself for an open folder's children. Sort each level: folders first, then by name.
3. **Pure helpers** that return a **new** tree: `addChild`, `rename`, `remove`. Never mutate; copy each node along the path you change.
4. **Inputs:** one small component for "type a name, Enter or Escape". Check siblings for duplicates before saving.
5. **Keyboard last:** flatten the **visible** nodes into a list in display order; the arrow keys move an index in that list.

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
