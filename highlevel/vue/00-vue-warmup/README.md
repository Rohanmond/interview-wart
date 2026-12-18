# Vue warm-up for a React developer: `<TagInput v-model>`

| Why | Time box | What it drills |
| --- | --- | --- |
| HighLevel's stack is Vue 3 + Pinia + Vite. The JD says "Vue preferred; React fine if you're willing to work in Vue". The round may let you use React, but the EM will talk Vue. | 30 min | `<script setup>`, `ref`, `computed`, `defineModel` (v-model), `defineEmits`, `v-for` + `:key`, `nextTick`, template refs |

## React → Vue in one table

| React | Vue 3 (`<script setup>`) | Watch out |
| --- | --- | --- |
| `const [x, setX] = useState(0)` | `const x = ref(0)`, then `x.value++` | `.value` in script, **not** in the template (it auto-unwraps there) |
| `useMemo(() => a + b, [a, b])` | `const sum = computed(() => a.value + b.value)` | No dependency array: Vue tracks what you read |
| `useEffect(() => {...}, [q])` | `watch(q, (newQ, oldQ, onCleanup) => {...})` | `onCleanup` = the effect's cleanup function; `{ immediate: true }` runs it on mount |
| `useEffect(() => {...}, [])` | `onMounted(() => {...})`, `onBeforeUnmount(() => {...})` | |
| props + `onChange` callback | `defineModel()` → `v-model` | Expands to `modelValue` prop + `update:modelValue` event |
| `props.onSomething()` | `const emit = defineEmits<{ limit: [max: number] }>()`, then `emit('limit', 5)` | The parent listens with `@limit` |
| `useRef<HTMLInputElement>()` | `const input = ref<HTMLInputElement>()` + `<input ref="input">` | Vue 3.5 also has `useTemplateRef('input')` |
| `{list.map(x => <li key={x.id}>)}` | `<li v-for="x in list" :key="x.id">` | Never `v-if` on the same element as `v-for` |
| `{cond && <p/>}` | `<p v-if="cond">` (`v-show` keeps it in the DOM, just hidden) | |
| `className`, `onClick` | `class`, `@click`; `:class="{ active: isActive }"` | `@keydown.enter.prevent` = key filter + `preventDefault` |
| `flushSync` / effect after render | `await nextTick()` | Vue batches DOM updates; wait before focusing or measuring |
| children / render props | `<slot>` / scoped slots `<slot :item="item">` | |
| Context | `provide` / `inject` | |
| Redux / Zustand | Pinia (`defineStore`) | `storeToRefs(store)` when destructuring, or you lose reactivity |

## In plain words

Build a **tag input**, like the "Tags" field on a HighLevel contact. You type a tag and press Enter; it becomes a chip with a × to remove it.

```
Tags                                             2 / 5
┌───────────────────────────────────────────────────┐
│ [vip ×] [hot lead ×]  type a tag…                 │
└───────────────────────────────────────────────────┘
```

The tags live in the **parent** through `v-model`. You never change the array you were given; you emit a **new** one, exactly like you'd call `onChange(newArray)` in React.

## How to approach it

1. `const tags = defineModel<string[]>({ default: () => [] })`. Read with `tags.value`. Write with `tags.value = [...tags.value, t]`, which emits `update:modelValue` for you.
2. `const draft = ref('')` for the input, bound with `v-model="draft"`.
3. `const count = computed(() => tags.value.length)`, and `isFull` the same way.
4. `@keydown.enter.prevent="add"`. In `add`: trim, skip if empty, skip duplicates (ignore case) and set a message, emit `limit` if full, else push and clear `draft`.
5. `@keydown.backspace` on an empty input removes the last tag.
6. After removing a chip with its × button, focus the input: `await nextTick(); input.value?.focus()`. The button you clicked no longer exists, so focus would otherwise drop to `<body>`.

## Contract

```vue
<TagInput v-model="tags" label="Tags" :max="5" @limit="onLimit" />
```

## Rules

1. The label is linked to the input (clicking it focuses the input; tests find the input by its label).
2. Each tag is a list item with a button labelled `Remove <tag>`.
3. Enter or comma adds the trimmed text, clears the input and keeps focus. Blank text is ignored.
4. A duplicate (ignoring case) isn't added. Show "Already added" in a `role="status"` element.
5. A counter shows `<count> / <max>` (default max 5). When full, adding emits `limit` with the max and adds nothing.
6. Backspace in an empty input removes the last tag.
7. Removing with × focuses the input.
8. Never mutate the array prop. Emit a new array.

## Run it

```bash
npm run hl watch -- warmup
npm run hl dev        # playground: http://localhost:5175/#warmup
```

## Follow-ups

1. Why does `defineModel` need `default: () => []` and not `default: []`? (Like React's shared-object trap: one array would be shared by every instance.)
2. `ref([])` vs `reactive([])`? (`reactive` can't be reassigned, and destructuring loses reactivity. Most teams default to `ref`.)
3. When would you reach for `shallowRef`? (Big lists you replace and never mutate in place, such as 5,000 deals.)
