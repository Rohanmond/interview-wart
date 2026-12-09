// 03b · the SAME code as 03, but run as CommonJS (.cjs, plain Node)
Promise.resolve()
  .then(() => {
    console.log('p1');
    process.nextTick(() => console.log('tick from p1'));
  })
  .then(() => console.log('p2'));
process.nextTick(() => console.log('t1'));
console.log('sync');
