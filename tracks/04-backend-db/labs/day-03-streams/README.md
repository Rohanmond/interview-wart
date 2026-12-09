# Day 3 · Streams + backpressure

| Learn (45 min) | Apply (45 min) | Self-check |
| --- | --- | --- |
| The 4 stream types, chunk boundaries, `pipeline()`, backpressure and `highWaterMark` | Line splitter → constant-memory CSV aggregation → COPY into Postgres | "What breaks if you ignore `write()` returning false?" Answer in 90 s |

This is the foundation of BrowserStack's `tail -f` log-viewer round (Day 16 build), and of any "process a 5 GB file" question.

## 1 · Learn (about 45 min)

1. [Node.js: Backpressuring in streams](https://nodejs.org/en/learn/modules/backpressuring-in-streams)
2. [Node.js API: `stream.pipeline`](https://nodejs.org/api/stream.html#streampipelinesource-transforms-destination-callback). Learn why it beats `.pipe()`: errors propagate and everything is cleaned up.
3. Run the two given scripts and read their code:

```bash
npm run be run -- labs/day-03-streams/backpressure-demo.ts            # write() === false and 'drain', visibly
npm run be run -- labs/day-03-streams/generate-sales-csv.ts 1000000   # writes data/sales.csv (~70 MB) the correct way
```

Key ideas to say out loud:

- **Readable, Writable, Duplex, Transform.** A Transform is a Duplex whose output is computed from its input.
- **Chunks are arbitrary.** A chunk can end in the middle of a line, or in the middle of a multi-byte UTF-8 character. Always carry the leftover piece over to the next chunk, and decode bytes with `StringDecoder` or `setEncoding`.
- **Backpressure:** `writable.write()` returns `false` when its buffer passes `highWaterMark`. Stop writing until `'drain'`. `pipeline()` and `for await` do this for you.
- **objectMode:** chunks are JS values, and `highWaterMark` counts objects instead of bytes.

## 2 · Apply

### Task A · `src/lines.ts` · `lineSplitter()`

A `Transform` with `readableObjectMode: true`: bytes or strings in, **one line per push** out (strings, without the newline).

| # | Rule (each is a test) |
| --- | --- |
| A1 | `"a\nb\nc\n"` → `a`, `b`, `c` |
| A2 | Lines split across chunks are joined: `["ab", "c\nde", "f\n", "g"]` → `abc`, `def`, `g` |
| A3 | The last line is emitted even without a trailing newline (use `flush`) |
| A4 | `\r\n` works, even when `\r` and `\n` arrive in different chunks |
| A5 | Empty lines are skipped |
| A6 | A multi-byte UTF-8 character (₹) split across two Buffer chunks is decoded correctly |

### Task B · `src/aggregate.ts` · `salesByModel(input)`

Read a CSV with header `id,showroom,model,price_paise,sold_at` and return `{ [model]: { count, revenuePaise } }`.

| # | Rule |
| --- | --- |
| B1 | Skip the header. Sum counts and revenue (integer paise) per model. |
| B2 | Works whatever the chunk boundaries are, because it uses your `lineSplitter`. |
| B3 | A row without exactly 5 columns, or with a non-integer price, **rejects** with an Error whose message contains `line N` (1-based; the header is line 1). |
| B4 | **Constant memory:** the test runs your code on 1.5M rows (~100 MB) with `--max-old-space-size=48`. Buffering crashes it. |

### Task C · `src/import-to-postgres.ts` · `importSalesCsv(filePath, pool)` (needs Docker)

```bash
npm run db:up        # Postgres on :5432 with the schema from db/schema.sql
```

Stream the file into `sales_import` with `COPY sales_import (id, showroom, model, price_paise, sold_at) FROM STDIN WITH (FORMAT csv, HEADER true)` using `pg-copy-streams` and `pipeline(fs.createReadStream(file), client.query(copyFrom(sql)))`. `TRUNCATE` first so it can run again, release the client in `finally`, and return the row count. Then try it on the 1M-row file and time it against row-by-row `INSERT`s: say the ratio in the interview.

The Task C test **skips automatically** when Postgres is not running.

## 3 · Run

```bash
npm run be watch -- day-03-streams
```

## 4 · Self-check, out loud

1. What breaks if you ignore `write()` returning `false`? (Memory grows without limit and the process OOMs on big uploads.)
2. Why `pipeline()` over `.pipe()`? (Errors and cleanup: `.pipe()` leaks the source on error.)
3. How would you return the **last 10 lines** of a 5 GB file without reading all of it? (Read backwards from the end in fixed chunks, using `fs.open` + `read` at a position. That is BrowserStack, Day 16.)
4. Why is COPY so much faster than INSERTs? (One round-trip and one transaction, no per-statement parse/plan cost.)

## Hints

Paste your attempt and ask for hint 1, 2 or 3. Task A's chunk-boundary logic is the classic place to get stuck.
