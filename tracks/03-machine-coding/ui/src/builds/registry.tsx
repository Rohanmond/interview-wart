import type { ComponentType } from 'react';
import AutocompletePage from './day-01-autocomplete/AutocompletePage';
import SelectPage from './day-02-select/SelectPage';
import ProgressQueuePage from './day-03-progress-queue/ProgressQueuePage';
import StopwatchPage from './day-03-stopwatch/StopwatchPage';

export interface BuildEntry {
  /** URL path segment, e.g. /builds/day-01-autocomplete */
  slug: string;
  day: number;
  title: string;
  playbookRef: string;
  timeBox: string;
  Page: ComponentType;
  /** Plain-JS version of the same build, if it exists (served as a separate HTML page). */
  vanillaHref?: string;
}

/**
 * Add a line here for every new build. The sidebar and routes are generated from this list.
 * Days 5+ are added in later batches.
 */
export const builds: BuildEntry[] = [
  {
    slug: 'day-01-autocomplete',
    day: 1,
    title: 'Autocomplete / typeahead',
    playbookRef: '6.1',
    timeBox: '60 min',
    Page: AutocompletePage,
    vanillaHref: '/vanilla/autocomplete/index.html',
  },
  { slug: 'day-02-select', day: 2, title: 'Reusable Select with search', playbookRef: '6.2', timeBox: '60 min', Page: SelectPage },
  { slug: 'day-03-stopwatch', day: 3, title: 'Stopwatch with laps', playbookRef: '6.13', timeBox: '30 min', Page: StopwatchPage },
  {
    slug: 'day-03-progress-queue',
    day: 3,
    title: 'Queued progress bars',
    playbookRef: '6.14',
    timeBox: '45 min',
    Page: ProgressQueuePage,
  },
];
