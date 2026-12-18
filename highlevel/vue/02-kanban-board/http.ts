// Given (not an exercise): the real API client the playground uses against the mock API.
// You wrote one of these in vue/01 (api.ts); this one is ready so the kanban round stays about the board.
import { ConflictError, type BoardApi, type Opportunity, type Stage } from './types';

export function createBoardApi(baseUrl = '/api'): BoardApi & {
  loadBoard(pipelineId: string): Promise<{ stages: Stage[]; opportunities: Opportunity[] }>;
} {
  return {
    async moveOpportunity(id, body, mutationId) {
      const res = await fetch(`${baseUrl}/opportunities/${id}`, {
        method: 'PATCH',
        headers: { 'content-type': 'application/json', 'x-mutation-id': mutationId },
        body: JSON.stringify(body),
      });
      const json = await res.json().catch(() => ({}));
      if (res.status === 409) throw new ConflictError(json.error.current);
      if (!res.ok) throw new Error(json.error?.message ?? `HTTP ${res.status}`);
      return json.opportunity;
    },
    async loadBoard(pipelineId) {
      const { pipelines } = await fetch(`${baseUrl}/pipelines`).then((r) => r.json());
      const pipeline = pipelines.find((p: { id: string }) => p.id === pipelineId);
      const { opportunities } = await fetch(`${baseUrl}/pipelines/${pipelineId}/opportunities?limit=200`).then((r) => r.json());
      return { stages: pipeline.stages, opportunities };
    },
  };
}
