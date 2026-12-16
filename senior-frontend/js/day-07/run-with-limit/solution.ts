import { isMain, sleep } from "../../lib/harness";

/** Spec: README.md in this folder. */
export function runWithLimit<T>(
  tasks: Array<() => Promise<T>>,
  limit: number,
): Promise<T[]> {
  return new Promise((resolve, rej) => {
    let resultCounter = 0;
    let currTaskCounter = 0;
    const outputResult = Array.from({ length: tasks.length }, () => null);

    const run = () => {
      const currTaskIndex = currTaskCounter;
      currTaskCounter++;
      Promise.resolve(tasks[currTaskIndex])
        .then((data) => {
          outputResult[currTaskIndex] = data;
          resultCounter++;
          if (resultCounter === outputResult.length) resolve(outputResult);

          run();
        })
        .catch((error) => {
          rej(error);
        });
    };

    for (let i = 0; i < limit; i++) {
      run();
    }
  });
}

// ───────────────────────────── Playground ─────────────────────────────
// npm run sjs run -- day-07/run-with-limit/solution.ts
if (isMain(import.meta.url)) {
  const start = Date.now();
  const tasks = [300, 100, 200, 50].map((ms, i) => async () => {
    console.log(`${Date.now() - start}ms start ${i}`);
    await sleep(ms);
    console.log(`${Date.now() - start}ms done  ${i}`);
    return i;
  });
  runWithLimit(tasks, 2).then((r) => console.log("result", r)); // [0, 1, 2, 3] after ~350ms
}
