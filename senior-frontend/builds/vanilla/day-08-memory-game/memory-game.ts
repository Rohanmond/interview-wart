export interface MemoryGameOptions {
  symbols: string[];
  shuffle?: <T>(cards: T[]) => T[];
  mismatchDelay?: number;
}

/** Spec: README.md in this folder. */
export function createMemoryGame(root: HTMLElement, options: MemoryGameOptions): { destroy(): void } {
  // TODO(Rohan)
  throw new Error('createMemoryGame: not implemented yet');
}
