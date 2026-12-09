// 06 · blocking the event loop
const scheduledAt = Date.now();
setTimeout(() => {
  const lateBy = Date.now() - scheduledAt - 10;
  console.log(`timer fired ${lateBy >= 80 ? 'at least 80ms late' : 'on time'}`);
}, 10);
const start = Date.now();
while (Date.now() - start < 100) {
  // busy CPU work for 100ms (think: JSON.parse of a huge payload, a sync crypto call)
}
console.log('sync work done');
