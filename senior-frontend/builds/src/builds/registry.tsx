import type { ComponentType } from 'react';
import FileExplorerPage from './day-07-file-explorer/FileExplorerPage';
import CartPage from '../debug/debug-01-cart/CartPage';
import DebugTwoPage from '../debug/debug-02-countdown-search/DebugTwoPage';

export interface BuildEntry {
  day: number;
  title: string;
  askedAt: string;
  timeBox: string;
  /** React builds: a page component, shown at /builds/<slug>. */
  slug?: string;
  Page?: ComponentType;
  /** Vanilla builds: a separate HTML page (no framework). */
  href?: string;
}

/** One line per build. The sidebar is generated from this list. */
export const builds: BuildEntry[] = [
  {
    day: 5,
    title: 'Autocomplete (React) — lives in tracks/03',
    askedAt: 'MakeMyTrip, ServiceNow, Swiggy',
    timeBox: '60 min',
    href: 'http://localhost:5173/builds/day-01-autocomplete',
  },
  {
    day: 6,
    title: 'Data table + pagination with ellipsis',
    askedAt: 'Zeta, MakeMyTrip, smallcase',
    timeBox: '90 min',
    href: '/vanilla/day-06-data-table/index.html',
  },
  {
    day: 7,
    title: 'File explorer (ARIA tree)',
    askedAt: 'Atlassian, Cars24, Swiggy',
    timeBox: '75 min',
    slug: 'day-07-file-explorer',
    Page: FileExplorerPage,
  },
  {
    day: 8,
    title: 'Memory-pairs game with timer',
    askedAt: 'Zeta',
    timeBox: '60 min',
    href: '/vanilla/day-08-memory-game/index.html',
  },
  {
    day: 8,
    title: 'Grid Lights',
    askedAt: 'Cars24, Uber',
    timeBox: '30 min',
    href: '/vanilla/day-08-grid-lights/index.html',
  },
  {
    day: 12,
    title: 'Debug 01 · Cart state bugs',
    askedAt: 'Walmart, MakeMyTrip (debugging rounds)',
    timeBox: '40 min',
    slug: 'debug-01-cart',
    Page: CartPage,
  },
  {
    day: 19,
    title: 'Debug 02 · OTP timer + search race',
    askedAt: 'Walmart, MakeMyTrip (debugging rounds)',
    timeBox: '40 min',
    slug: 'debug-02-countdown-search',
    Page: DebugTwoPage,
  },
];
