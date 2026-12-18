import { isMain } from '../../lib/harness';

export interface Card {
  id: string;
  stageId: string;
  position: number;
  version: number;
  title: string;
  value: number;
}

export interface MoveRequest {
  stageId: string;
  position: number;
  version: number;
}

export interface BoardApi {
  moveCard(id: string, request: MoveRequest, mutationId: string): Promise<Card>;
}

/** Thrown by the API on 409: someone else changed the card first. */
export class ConflictError extends Error {
  constructor(public current: Card) {
    super('VERSION_CONFLICT');
    this.name = 'ConflictError';
  }
}

export interface BoardOptions {
  onError?: (message: string, card: Card) => void;
  createMutationId?: () => string;
}

export interface Board {
  column(stageId: string): Card[];
  get(id: string): Card | undefined;
  move(id: string, toStageId: string, toIndex: number): Promise<void>;
  applyRemote(card: Card, mutationId: string | null): void;
  isPending(id: string): boolean;
  subscribe(listener: () => void): () => void;
}

/** Spec: README.md in this folder. */
export function createBoard(cards: Card[], api: BoardApi, options: BoardOptions = {}): Board {
  // TODO(Rohan)
  throw new Error('createBoard: not implemented yet');
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run hl run -- js/05-optimistic-board/solution.ts
if (isMain(import.meta.url)) {
  const cards: Card[] = [
    { id: 'A', stageId: 'new', position: 1000, version: 1, title: 'Acme Dental · SEO', value: 50_000 },
    { id: 'B', stageId: 'new', position: 2000, version: 1, title: 'Lotus Salon · Ads', value: 20_000 },
  ];
  const api: BoardApi = {
    moveCard: (id, req) =>
      new Promise((resolve, reject) =>
        setTimeout(() => (id === 'A' ? reject(new Error('500')) : resolve({ ...cards.find((c) => c.id === id)!, ...req, version: req.version + 1 })), id === 'A' ? 400 : 300),
      ),
  };
  const board = createBoard(cards, api, { onError: (m) => console.log('toast:', m) });
  const show = (when: string) => console.log(when, 'new:', board.column('new').map((c) => c.id), 'won:', board.column('won').map((c) => c.id));
  board.move('A', 'won', 0);
  board.move('B', 'won', 1);
  show('t=0  ');
  setTimeout(() => show('t=500'), 500); // A back in new, B still in won
}
