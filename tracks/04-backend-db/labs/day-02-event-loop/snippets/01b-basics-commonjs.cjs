// 01b · the SAME code as 01, but run as CommonJS (.cjs, plain Node), like most interview questions assume
console.log('A');
setTimeout(() => console.log('B (timeout 0)'), 0);
Promise.resolve().then(() => console.log('C (promise)'));
process.nextTick(() => console.log('D (nextTick)'));
console.log('E');
