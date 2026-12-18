import { fireEvent, render, screen, within } from '@testing-library/vue';
import userEvent from '@testing-library/user-event';
import { createPinia, setActivePinia } from 'pinia';
import { describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { deferred } from '../../lib/harness';
import PipelineBoard from './PipelineBoard.vue';
import { useBoardStore } from './store';
import { ConflictError, type BoardApi, type MoveBody, type Opportunity, type Stage } from './types';

const stages: Stage[] = [
  { id: 'new', name: 'New lead', position: 0 },
  { id: 'proposal', name: 'Proposal sent', position: 1 },
  { id: 'won', name: 'Won', position: 2 },
];
const opp = (id: string, name: string, stageId: string, position: number, monetaryValue: number, version = 1): Opportunity => ({
  id, name, stageId, position, monetaryValue, version,
  pipelineId: 'p', contactId: 'c', contactName: `Contact of ${name}`, status: 'open', updatedAt: '', customFields: {},
});
const initial = () => [
  opp('a', 'Acme · SEO', 'new', 1000, 50_000),
  opp('b', 'Bright · Ads', 'new', 2000, 70_000),
  opp('c', 'Lotus · Website', 'proposal', 1000, 100_000),
];

function setup() {
  const calls: Array<{ id: string; body: MoveBody; mutationId: string; d: ReturnType<typeof deferred<Opportunity>> }> = [];
  const api: BoardApi = {
    moveOpportunity: vi.fn((id: string, body: MoveBody, mutationId: string) => {
      const d = deferred<Opportunity>();
      calls.push({ id, body, mutationId, d });
      return d.promise;
    }),
  };
  const pinia = createPinia();
  setActivePinia(pinia);
  render(PipelineBoard, { props: { stages, opportunities: initial(), api }, global: { plugins: [pinia] } });
  const store = useBoardStore();
  const user = userEvent.setup();
  return { api, calls, store, user };
}

const column = (name: string) => screen.getByRole('region', { name });
const list = (name: string) => within(column(name)).getByRole('list');
const cardsIn = (name: string) => within(list(name)).queryAllByRole('listitem').map((li) => li.textContent ?? '');
const titles = (name: string) => cardsIn(name).map((t) => ['Acme · SEO', 'Bright · Ads', 'Lotus · Website'].find((x) => t.includes(x)));
const card = (name: string) => screen.getAllByRole('listitem').find((li) => li.textContent?.includes(name))!;
const flush = async () => {
  for (let i = 0; i < 5; i++) {
    await Promise.resolve();
    await nextTick();
  }
};

function dataTransfer() {
  const data: Record<string, string> = {};
  return { setData: (k: string, v: string) => (data[k] = v), getData: (k: string) => data[k] ?? '', dropEffect: 'move', effectAllowed: 'all', types: [] as string[] };
}
async function drag(from: HTMLElement, to: HTMLElement) {
  const dt = dataTransfer();
  await fireEvent.dragStart(from, { dataTransfer: dt });
  await fireEvent.dragEnter(to, { dataTransfer: dt });
  await fireEvent.dragOver(to, { dataTransfer: dt });
  await fireEvent.drop(to, { dataTransfer: dt });
  await fireEvent.dragEnd(from, { dataTransfer: dt });
}
const ok = (call: { id: string; body: MoveBody; d: ReturnType<typeof deferred<Opportunity>> }) => {
  const before = initial().find((o) => o.id === call.id)!;
  call.d.resolve({ ...before, ...call.body, version: call.body.version + 1 });
};

describe('PipelineBoard', () => {
  it('renders a region per stage with a header and a list of cards', () => {
    setup();
    expect(screen.getAllByRole('region').map((r) => within(r).getByRole('heading', { level: 2 }).textContent)).toEqual(['New lead', 'Proposal sent', 'Won']);
    expect(titles('New lead')).toEqual(['Acme · SEO', 'Bright · Ads']);
    expect(cardsIn('Won')).toEqual([]);
    expect(list('Won')).toBeInTheDocument();
  });

  it('shows count and total per column, formatted in rupees', () => {
    setup();
    expect(column('New lead')).toHaveTextContent('2 deals · ₹1,20,000');
    expect(column('Proposal sent')).toHaveTextContent('1 deal · ₹1,00,000');
    expect(column('Won')).toHaveTextContent('0 deals · ₹0');
  });

  it('cards are focusable and draggable, and show name, contact and value', () => {
    setup();
    const a = card('Acme · SEO');
    expect(a).toHaveAttribute('draggable', 'true');
    expect(a).toHaveAttribute('tabindex', '0');
    expect(a).toHaveTextContent('Contact of Acme · SEO');
    expect(a).toHaveTextContent('₹50,000');
  });

  it('keeps the board in the Pinia store', () => {
    const { store } = setup();
    expect(store.columns.map((c) => c.stage.name)).toEqual(['New lead', 'Proposal sent', 'Won']);
    expect(store.columns[0].cards.map((c) => c.id)).toEqual(['a', 'b']);
    expect(store.columns[0].total).toBe(120_000);
  });

  it('dropping on a list moves the card to the end, immediately, and calls the API', async () => {
    const { calls, store } = setup();
    await drag(card('Acme · SEO'), list('Proposal sent'));
    expect(titles('Proposal sent')).toEqual(['Lotus · Website', 'Acme · SEO']);
    expect(titles('New lead')).toEqual(['Bright · Ads']);
    expect(card('Acme · SEO')).toHaveAttribute('aria-busy', 'true');
    expect(calls).toHaveLength(1);
    expect(calls[0].id).toBe('a');
    expect(calls[0].body).toMatchObject({ stageId: 'proposal', version: 1 });
    expect(calls[0].body.position).toBeGreaterThan(1000);
    expect(typeof calls[0].mutationId).toBe('string');
    expect(store.columns[1].cards.map((c) => c.id)).toEqual(['c', 'a']);
  });

  it('dropping on a card puts the dragged card before it (also inside the same column)', async () => {
    setup();
    await drag(card('Bright · Ads'), card('Acme · SEO'));
    expect(titles('New lead')).toEqual(['Bright · Ads', 'Acme · SEO']);
    await drag(card('Lotus · Website'), card('Acme · SEO'));
    expect(titles('New lead')).toEqual(['Bright · Ads', 'Lotus · Website', 'Acme · SEO']);
  });

  it('updates header counts and totals with the move', async () => {
    setup();
    await drag(card('Acme · SEO'), list('Won'));
    expect(column('New lead')).toHaveTextContent('1 deal · ₹70,000');
    expect(column('Won')).toHaveTextContent('1 deal · ₹50,000');
  });

  it('sends the current version: after one successful move the next uses version 2', async () => {
    const { calls } = setup();
    await drag(card('Acme · SEO'), list('Proposal sent'));
    ok(calls[0]);
    await flush();
    expect(card('Acme · SEO')).not.toHaveAttribute('aria-busy', 'true');
    await drag(card('Acme · SEO'), list('Won'));
    expect(calls[1].body.version).toBe(2);
  });

  it('on failure, puts only that card back and shows an alert', async () => {
    const { calls } = setup();
    await drag(card('Acme · SEO'), list('Won'));
    await drag(card('Lotus · Website'), list('Won'));
    ok(calls[1]);
    await flush();
    calls[0].d.reject(new Error('500'));
    await flush();
    expect(titles('New lead')).toEqual(['Acme · SEO', 'Bright · Ads']);
    expect(titles('Won')).toEqual(['Lotus · Website']);
    expect(screen.getByRole('alert')).toHaveTextContent(/couldn't move/i);
  });

  it('on a 409, shows the server state and says someone else changed it', async () => {
    const { calls } = setup();
    await drag(card('Acme · SEO'), list('Won'));
    calls[0].d.reject(new ConflictError(opp('a', 'Acme · SEO', 'proposal', 500, 50_000, 3)));
    await flush();
    expect(titles('Proposal sent')).toEqual(['Acme · SEO', 'Lotus · Website']);
    expect(cardsIn('Won')).toEqual([]);
    expect(screen.getByRole('alert')).toHaveTextContent(/someone else/i);
  });

  it('keyboard: Space picks up, → moves between columns, Space drops; focus stays on the card', async () => {
    const { calls, user } = setup();
    card('Acme · SEO').focus();
    await user.keyboard(' ');
    expect(screen.getByRole('status')).toHaveTextContent(/picked up/i);
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('status')).toHaveTextContent(/proposal sent/i);
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('status')).toHaveTextContent(/won/i);
    await user.keyboard(' ');
    await flush();
    expect(calls).toHaveLength(1);
    expect(calls[0].body.stageId).toBe('won');
    expect(titles('Won')).toEqual(['Acme · SEO']);
    expect(document.activeElement).toBe(card('Acme · SEO'));
  });

  it('keyboard: Escape cancels with no API call', async () => {
    const { calls, user } = setup();
    card('Bright · Ads').focus();
    await user.keyboard(' {ArrowRight}{Escape}');
    expect(calls).toHaveLength(0);
    expect(titles('New lead')).toEqual(['Acme · SEO', 'Bright · Ads']);
    expect(screen.getByRole('status')).toHaveTextContent(/cancelled/i);
  });
});
