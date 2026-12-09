// 08 · where errors surface in async code
async function failing() {
  console.log('failing: start');
  throw new Error('boom');
}
const p = failing();
console.log('after calling failing()');
p.catch((e: Error) => console.log(`caught: ${e.message}`));
Promise.resolve().then(() => console.log('unrelated microtask'));
