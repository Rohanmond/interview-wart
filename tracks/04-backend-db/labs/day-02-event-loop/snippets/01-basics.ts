// 01 · sync code, process.nextTick, promise microtasks and timers
console.log('A');
setTimeout(() => console.log('B (timeout 0)'), 0);
Promise.resolve().then(() => console.log('C (promise)'));
process.nextTick(() => console.log('D (nextTick)'));
console.log('E');
