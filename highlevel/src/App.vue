<script setup lang="ts">
// The playground: `npm run hl dev` starts the mock API (port 4010) and this page (port 5175).
// Each demo uses YOUR component from vue/… against the mock API (through Vite's /api proxy).
import { computed, onBeforeUnmount, ref } from 'vue';
import CustomFieldsDemo from './demos/CustomFieldsDemo.vue';
import KanbanDemo from './demos/KanbanDemo.vue';
import TypeaheadDemo from './demos/TypeaheadDemo.vue';
import WarmupDemo from './demos/WarmupDemo.vue';

const demos = {
  warmup: { title: '00 · Vue warm-up: TagInput', component: WarmupDemo },
  typeahead: { title: '01 · Contact search select (reported round)', component: TypeaheadDemo },
  kanban: { title: '02 · Pipeline board', component: KanbanDemo },
  'custom-fields': { title: '03 · Custom fields form', component: CustomFieldsDemo },
} as const;
type Key = keyof typeof demos;

const hash = ref(location.hash.slice(1));
const onHash = () => (hash.value = location.hash.slice(1));
window.addEventListener('hashchange', onHash);
onBeforeUnmount(() => window.removeEventListener('hashchange', onHash));
const current = computed(() => (hash.value in demos ? demos[hash.value as Key] : null));
</script>

<template>
  <header>
    <strong>HighLevel prep</strong>
    <nav>
      <a v-for="(d, key) in demos" :key="key" :href="`#${key}`" :aria-current="hash === key ? 'page' : undefined">{{ d.title }}</a>
    </nav>
  </header>
  <main>
    <template v-if="current">
      <h1>{{ current.title }}</h1>
      <component :is="current.component" />
    </template>
    <p v-else>Pick an exercise above. Make sure the mock API is running (<code>npm run hl dev</code> starts both).</p>
  </main>
</template>
