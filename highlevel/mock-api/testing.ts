import type { AddressInfo } from 'node:net';
import { createMockApi, type MockApiOptions } from './server';

/** Start the mock API on a random free port for a test. Instant and reliable unless you say otherwise. */
export async function startMockApi(options: MockApiOptions = {}) {
  const server = createMockApi({ latency: () => 0, failRate: 0, realtimeMs: 0, ...options });
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
  const { port } = server.address() as AddressInfo;
  return {
    baseUrl: `http://127.0.0.1:${port}`,
    close: () => new Promise<void>((r) => { server.closeAllConnections(); server.close(() => r()); }),
  };
}
