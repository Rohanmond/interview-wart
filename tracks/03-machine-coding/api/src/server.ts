import { createApp } from './app';

const PORT = Number(process.env.PORT ?? 4000);

createApp().listen(PORT, () => {
  console.log(`mock + fullstack API listening on http://localhost:${PORT}`);
  console.log(`try: http://localhost:${PORT}/api/suggestions?q=pul`);
});
