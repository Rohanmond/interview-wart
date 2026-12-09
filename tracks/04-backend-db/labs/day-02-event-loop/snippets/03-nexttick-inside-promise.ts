// 03 · a nextTick queued from inside a promise callback
Promise.resolve()
  .then(() => {
    console.log('p1');
    process.nextTick(() => console.log('tick from p1'));
  })
  .then(() => console.log('p2'));
process.nextTick(() => console.log('t1'));
console.log('sync');
