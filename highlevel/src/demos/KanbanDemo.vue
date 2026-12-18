<script setup lang="ts">
import { onBeforeUnmount, ref, shallowRef, watch } from 'vue';
import { createBoardApi } from '../../vue/02-kanban-board/http';
import PipelineBoard from '../../vue/02-kanban-board/PipelineBoard.vue';
import { useBoardStore } from '../../vue/02-kanban-board/store';
import type { Opportunity, Stage } from '../../vue/02-kanban-board/types';

const api = createBoardApi('/api');
// Loose type on purpose: applyRemote is an optional stretch, so it may or may not exist on your store.
const store = useBoardStore() as unknown as { applyRemote?: (o: Opportunity, m: string | null) => void };
const pipelineId = ref('p_small');
const stages = shallowRef<Stage[]>([]);
const opportunities = shallowRef<Opportunity[]>([]);
const status = ref('Loading…');
const feed = ref<string[]>([]);

watch(
  pipelineId,
  async (id) => {
    status.value = 'Loading…';
    try {
      const data = await api.loadBoard(id);
      stages.value = data.stages;
      opportunities.value = data.opportunities;
      status.value = '';
    } catch {
      status.value = 'Could not reach the mock API. Is `npm run hl dev` running?';
    }
  },
  { immediate: true },
);

// Stretch: live updates from other users (Server-Sent Events). Wired only once your store has applyRemote().
const events = new EventSource('/api/events');
events.addEventListener('opportunity.updated', (e) => {
  const data = JSON.parse((e as MessageEvent).data);
  feed.value = [`${data.actor} moved "${data.opportunity.name}"`, ...feed.value].slice(0, 5);
  store.applyRemote?.(data.opportunity, data.mutationId);
});
onBeforeUnmount(() => events.close());
</script>

<template>
  <p class="hint">
    The "Always fails to move" card always gets a 500 (rollback practice); other moves fail ~10% of the time.
    <label>Pipeline <select v-model="pipelineId"><option value="p_small">Small (25 deals)</option><option value="p_big">Big (first 200 of 5,000)</option></select></label>
  </p>
  <p v-if="status">{{ status }}</p>
  <PipelineBoard v-else :stages="stages" :opportunities="opportunities" :api="api" />
  <aside v-if="feed.length">
    <strong>Live feed {{ store.applyRemote ? '' : '(add applyRemote to your store to apply these)' }}</strong>
    <ul><li v-for="f in feed" :key="f">{{ f }}</li></ul>
  </aside>
</template>
