// 04 · what `await` does to the order of things
async function work() {
  console.log('work: before await');
  await null;
  console.log('work: after await');
}
console.log('start');
work();
console.log('end');
