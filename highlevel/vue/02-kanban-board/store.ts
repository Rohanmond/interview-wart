// Spec: README.md in this folder. A Pinia setup store; the logic is the same as js/05-optimistic-board.
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import type { BoardApi, Opportunity, Stage } from './types';

export interface Column {
  stage: Stage;
  cards: Opportunity[];
  count: number;
  total: number;
}

export const useBoardStore = defineStore('board', () => {
  const stages = ref<Stage[]>([]);

  // TODO(Rohan): cards, pending, error, api

  const columns = computed<Column[]>(() => {
    // TODO(Rohan)
    return [];
  });

  function load(nextStages: Stage[], opportunities: Opportunity[], boardApi: BoardApi) {
    // TODO(Rohan)
  }

  async function moveCard(id: string, toStageId: string, toIndex: number): Promise<void> {
    // TODO(Rohan): optimistic move, API call, rollback / conflict
  }

  return { stages, columns, load, moveCard };
});
