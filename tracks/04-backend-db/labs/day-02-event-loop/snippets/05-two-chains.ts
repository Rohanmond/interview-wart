// 05 · two promise chains started at the same time
Promise.resolve()
  .then(() => console.log('chain1 step1'))
  .then(() => console.log('chain1 step2'))
  .then(() => console.log('chain1 step3'));
Promise.resolve()
  .then(() => console.log('chain2 step1'))
  .then(() => console.log('chain2 step2'));
