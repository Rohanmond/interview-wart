import type { Contact, CustomFieldDef, Opportunity, Pipeline } from './types';

/** Small seeded random generator so the data is the same on every run. */
export function seeded(seed = 42) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FIRST = ['Aarav', 'Priya', 'Rohan', 'Ananya', 'Vikram', 'Sneha', 'Arjun', 'Kavya', 'Ishaan', 'Meera', 'Rahul', 'Diya', 'Karan', 'Nisha', 'Aditya', 'Pooja', 'Sameer', 'Tara', 'Neha', 'Siddharth', 'José', 'Zoë', 'Emily', 'Liam', 'Olivia', 'Noah'];
const LAST = ['Sharma', 'Verma', 'Iyer', 'Reddy', 'Nair', 'Gupta', 'Mehta', 'Kapoor', 'Das', 'Banerjee', 'Mondal', 'Rao', 'Singh', 'Patel', 'Joshi', 'García', 'Müller', 'Smith', 'Brown', 'Chen'];
const COMPANY = ['Acme Dental', 'Bright Smiles', 'Urban Fitness', 'Green Leaf Cafe', 'Skyline Realty', 'Pixel Agency', 'Blue Ocean Spa', 'Metro Auto', 'Sunrise Yoga', 'Northwind Legal', 'Lotus Salon', 'Cedar Roofing', 'Peak Plumbing', 'Nova Clinic', 'Kite Media'];
const DEAL = ['Website redesign', 'SEO retainer', 'Ads management', 'Annual plan', 'Onboarding package', 'Reputation management', 'Funnel build', 'SMS campaign', 'Chatbot setup', 'Review booster'];

export interface Db {
  contacts: Contact[];
  pipelines: Pipeline[];
  opportunities: Map<string, Opportunity>;
  customFields: CustomFieldDef[];
}

export function createDb(seed = 42): Db {
  const rand = seeded(seed);
  const pick = <T,>(xs: T[]) => xs[Math.floor(rand() * xs.length)];

  const contacts: Contact[] = [];
  for (let i = 1; i <= 3000; i++) {
    const first = pick(FIRST);
    const last = pick(LAST);
    const company = pick(COMPANY);
    contacts.push({
      id: `c_${i}`,
      name: `${first} ${last}`,
      email: `${first}.${last}${i}@${company.replace(/\s+/g, '').toLowerCase()}.com`.toLowerCase(),
      companyName: company,
      phone: `+91 9${String(Math.floor(rand() * 1e9)).padStart(9, '0')}`,
    });
  }

  const stageNames = ['New lead', 'Contacted', 'Proposal sent', 'Negotiation', 'Won'];
  const pipelines: Pipeline[] = [
    { id: 'p_small', name: 'Agency sales (small)', stages: stageNames.map((name, i) => ({ id: `s_small_${i}`, name, position: i })) },
    { id: 'p_big', name: 'Franchise leads (5,000 deals)', stages: stageNames.map((name, i) => ({ id: `s_big_${i}`, name, position: i })) },
  ];

  const opportunities = new Map<string, Opportunity>();
  const addDeals = (pipeline: Pipeline, count: number) => {
    const positions = new Map<string, number>();
    for (let i = 1; i <= count; i++) {
      const stage = pipeline.stages[Math.floor(rand() * pipeline.stages.length)];
      const contact = pick(contacts);
      const pos = (positions.get(stage.id) ?? 0) + 1;
      positions.set(stage.id, pos);
      const id = `o_${pipeline.id.slice(2)}_${i}`;
      opportunities.set(id, {
        id,
        name: `${contact.companyName} · ${pick(DEAL)}`,
        pipelineId: pipeline.id,
        stageId: stage.id,
        position: pos * 1000,
        monetaryValue: Math.round(5 + rand() * 195) * 1000,
        contactId: contact.id,
        contactName: contact.name,
        status: 'open',
        version: 1,
        updatedAt: new Date(Date.UTC(2026, 10, 1) + i * 3600_000).toISOString(),
        customFields: { source: pick(['Facebook ad', 'Google ad', 'Referral', 'Walk-in']), priority: pick(['Low', 'Medium', 'High']) },
      });
    }
  };
  addDeals(pipelines[0], 24);
  addDeals(pipelines[1], 5000);

  // Two deterministic cards for practising failure handling on the small board.
  const first = pipelines[0].stages[0].id;
  opportunities.set('o_fail', {
    ...opportunities.get('o_small_1')!,
    id: 'o_fail',
    name: 'Always fails to move (rollback practice)',
    stageId: first,
    position: 0,
  });

  const customFields: CustomFieldDef[] = [
    { id: 'cf_1', key: 'source', label: 'Lead source', type: 'select', options: ['Facebook ad', 'Google ad', 'Referral', 'Walk-in'], required: true },
    { id: 'cf_2', key: 'priority', label: 'Priority', type: 'select', options: ['Low', 'Medium', 'High'] },
    { id: 'cf_3', key: 'budget', label: 'Budget', type: 'currency', min: 0 },
    { id: 'cf_4', key: 'seats', label: 'Seats', type: 'number', min: 1, max: 500 },
    { id: 'cf_5', key: 'closeDate', label: 'Expected close date', type: 'date' },
    { id: 'cf_6', key: 'services', label: 'Services', type: 'multiselect', options: ['SEO', 'Ads', 'Website', 'SMS', 'Chatbot'] },
    { id: 'cf_7', key: 'billingEmail', label: 'Billing email', type: 'email', placeholder: 'accounts@client.com' },
    { id: 'cf_8', key: 'notes', label: 'Notes', type: 'text' },
    { id: 'cf_9', key: 'nda', label: 'NDA signed', type: 'checkbox' },
    { id: 'cf_10', key: 'happiness', label: 'Client happiness', type: 'rating' },
  ];

  return { contacts, pipelines, opportunities, customFields };
}
