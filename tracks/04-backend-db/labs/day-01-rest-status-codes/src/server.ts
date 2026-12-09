// Given: run the API for real so you can poke it with curl or Postman.
//   npm run be run -- labs/day-01-rest-status-codes/src/server.ts
import { createApp } from './app';

createApp().listen(4100, () => console.log('showroom API on http://localhost:4100 (x-api-key: admin-key | viewer-key)'));
