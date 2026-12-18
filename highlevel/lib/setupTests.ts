import { afterEach, expect } from 'vitest';
import * as matchers from '@testing-library/jest-dom/matchers';

// jest-dom matchers (toBeInTheDocument, toHaveValue, …) only make sense in the jsdom tests.
if (typeof document !== 'undefined') {
  expect.extend(matchers);
  const { cleanup } = await import('@testing-library/vue');
  afterEach(() => {
    cleanup();
    document.body.replaceChildren();
  });
}
