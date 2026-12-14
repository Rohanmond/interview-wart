# Machine-coding builds

A Vite lab for React + TS builds, with vanilla JS builds as separate pages (React isn't loaded there, as in no-framework rounds).

| Day | Build | Kind | Tests |
| --- | --- | --- | --- |
| 5 | Autocomplete | React (lives in `tracks/03-machine-coding/ui`, day-01) | 11+ |
| 6 | Data table + pagination with ellipsis | Vanilla (`vanilla/day-06-data-table`) | 25 |
| 7 | File explorer with an ARIA tree | React (`src/builds/day-07-file-explorer`) | 13 |
| 8 | Memory-pairs game · Grid Lights | Vanilla (`vanilla/day-08-*`) | 10 + 6 |

```bash
npm run sfe dev                   # http://localhost:5174, sidebar lists every build
npm run sfe watch -- day-07       # tests for one build
npm i -w @iw/sfe-builds <pkg>     # add any package you'd use in a real round
```

Every README ends with a **Retro** section. Fill it in when the timer stops, before you look at anything else.
