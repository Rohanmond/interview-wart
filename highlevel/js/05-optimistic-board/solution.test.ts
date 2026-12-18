import { describe, expect, it, vi } from 'vitest';
import { deferred, flushMicrotasks } from '../../lib/harness';
import { ConflictError, createBoard, type BoardApi, type Card, type MoveRequest } from './solution';

const card = (id: string, stageId: string, position: number, version = 1): Card => ({ id, stageId, position, version, title: `Deal ${id}`, value: 1000 });

function setup() {
  const cards = [card('A', 'new', 1000), card('B', 'new', 2000), card('C', 'new', 3000), card('X', 'won', 1000), card('Y', 'won', 2000)];
  const calls: Array<{ id: string; req: MoveRequest; mutationId: string; d: ReturnType<typeof deferred<Card>> }> = [];
  const api: BoardApi = {
    moveCard: vi.fn((id: string, req: MoveRequest, mutationId: string) => {
      const d = deferred<Card>();
      calls.push({ id, req, mutationId, d });
      return d.promise;
    }),
  };
  const onError = vi.fn();
  const board = createBoard(cards, api, { onError });
  const ids = (stage: string) => board.column(stage).map((c) => c.id);
  const ok = (i: number) => {
    const { id, req } = calls[i];
    calls[i].d.resolve({ ...card(id, req.stageId, req.position, req.version + 1) });
  };
  return { board, api, calls, onError, ids, ok };
}

describe('createBoard', () => {
  it('column() is sorted by position and returns a new array', () => {
    const { board, ids } = setup();
    expect(ids('new')).toEqual(['A', 'B', 'C']);
    const col = board.column('new');
    col.pop();
    expect(ids('new')).toEqual(['A', 'B', 'C']);
  });

  it('moves the card immediately, before the API answers', () => {
    const { board, ids } = setup();
    void board.move('A', 'won', 1);
    expect(ids('new')).toEqual(['B', 'C']);
    expect(ids('won')).toEqual(['X', 'A', 'Y']);
    expect(board.isPending('A')).toBe(true);
  });

  it('calls the API with stage, a position between the neighbours, the current version, and a mutation id', () => {
    const { board, calls } = setup();
    void board.move('A', 'won', 1);
    expect(calls).toHaveLength(1);
    expect(calls[0].id).toBe('A');
    expect(calls[0].req.stageId).toBe('won');
    expect(calls[0].req.version).toBe(1);
    expect(calls[0].req.position).toBeGreaterThan(1000);
    expect(calls[0].req.position).toBeLessThan(2000);
    expect(typeof calls[0].mutationId).toBe('string');
    expect(calls[0].mutationId.length).toBeGreaterThan(0);
  });

  it('works out positions at the top, the bottom and in an empty column', () => {
    const { board, ids } = setup();
    void board.move('A', 'won', 0);
    void board.move('B', 'won', 99);
    void board.move('C', 'lost', 0);
    expect(ids('won')).toEqual(['A', 'X', 'Y', 'B']);
    expect(ids('lost')).toEqual(['C']);
  });

  it('reorders inside the same column', () => {
    const { board, ids } = setup();
    void board.move('C', 'new', 0);
    expect(ids('new')).toEqual(['C', 'A', 'B']);
  });

  it('on success, the card becomes the server copy', async () => {
    const { board, ok } = setup();
    const done = board.move('A', 'won', 0);
    ok(0);
    await done;
    expect(board.get('A')!.version).toBe(2);
    expect(board.isPending('A')).toBe(false);
  });

  it('on failure, only that card goes back; others stay moved', async () => {
    const { board, calls, ids, ok, onError } = setup();
    const a = board.move('A', 'won', 0);
    const b = board.move('B', 'won', 0);
    ok(1);
    await b;
    calls[0].d.reject(new Error('500'));
    await a; // must not reject
    expect(ids('new')).toEqual(['A', 'C']);
    expect(board.get('A')!.position).toBe(1000);
    expect(ids('won')).toEqual(['B', 'X', 'Y']);
    expect(onError).toHaveBeenCalledWith(expect.stringMatching(/couldn't move/i), expect.objectContaining({ id: 'A' }));
  });

  it('on a 409 conflict, shows the server state and says someone else changed it', async () => {
    const { board, calls, ids, onError } = setup();
    const a = board.move('A', 'won', 0);
    calls[0].d.reject(new ConflictError(card('A', 'lost', 500, 4)));
    await a;
    expect(board.get('A')).toMatchObject({ stageId: 'lost', version: 4 });
    expect(ids('lost')).toEqual(['A']);
    expect(onError).toHaveBeenCalledWith(expect.stringMatching(/someone else/i), expect.objectContaining({ id: 'A' }));
  });

  it('ignores a second move of a card that is still pending', () => {
    const { board, api, ids } = setup();
    void board.move('A', 'won', 0);
    void board.move('A', 'lost', 0);
    expect(api.moveCard).toHaveBeenCalledTimes(1);
    expect(ids('won')[0]).toBe('A');
  });

  it('does nothing when a card is dropped where it already is', async () => {
    const { board, api } = setup();
    await board.move('B', 'new', 1);
    expect(api.moveCard).not.toHaveBeenCalled();
    expect(board.isPending('B')).toBe(false);
  });

  it('applyRemote applies newer versions and ignores older or equal ones', () => {
    const { board, ids } = setup();
    board.applyRemote(card('X', 'new', 1500, 3), null);
    expect(ids('new')).toEqual(['A', 'X', 'B', 'C']);
    board.applyRemote(card('X', 'lost', 1, 2), null);
    board.applyRemote(card('X', 'lost', 1, 3), null);
    expect(board.get('X')).toMatchObject({ stageId: 'new', version: 3 });
  });

  it('ignores the echo of its own mutation, even if it arrives before the API answers', async () => {
    const { board, calls, ok } = setup();
    const done = board.move('A', 'won', 0);
    const echo = card('A', 'won', calls[0].req.position, 2);
    board.applyRemote(echo, calls[0].mutationId);
    expect(board.isPending('A')).toBe(true);
    ok(0);
    await done;
    expect(board.get('A')).toMatchObject({ stageId: 'won', version: 2 });
    const spy = vi.fn();
    board.subscribe(spy);
    board.applyRemote(echo, calls[0].mutationId);
    expect(spy).not.toHaveBeenCalled();
  });

  it('a remote change during a pending move wins if the move fails', async () => {
    const { board, calls } = setup();
    const done = board.move('A', 'won', 0);
    board.applyRemote(card('A', 'lost', 700, 2), null); // Priya moved it meanwhile
    expect(board.get('A')!.stageId).toBe('won'); // still showing our optimistic move
    calls[0].d.reject(new Error('500'));
    await done;
    expect(board.get('A')).toMatchObject({ stageId: 'lost', version: 2 });
  });

  it('notifies subscribers on every change; unsubscribe stops it', async () => {
    const { board, ok } = setup();
    const spy = vi.fn();
    const off = board.subscribe(spy);
    const done = board.move('A', 'won', 0);
    expect(spy).toHaveBeenCalledTimes(1);
    ok(0);
    await done;
    await flushMicrotasks();
    expect(spy).toHaveBeenCalledTimes(2);
    off();
    board.applyRemote(card('B', 'won', 5, 9), null);
    expect(spy).toHaveBeenCalledTimes(2);
  });
});
