export type PageItem = number | "…";

/** Spec: README.md, part 1. */
export function getPageItems(
  current: number,
  total: number,
  siblings = 1,
): PageItem[] {
  if (total < 1 || current < 1 || current > total)
    throw new RangeError("Range is wrong");

  const set = new Set<number>();

  set.add(1);
  set.add(current);
  set.add(total);

  const startIndex = current - siblings < 1 ? 1 : current - siblings;
  const endIndex = current + siblings > total ? total : current + siblings;

  for (let i = startIndex; i <= endIndex; i++) {
    if (i > 0 && i <= total) set.add(i);
  }

  const pages = [...set].sort((a, b) => a - b);

  const items: PageItem[] = [];

  for (let i = 0; i < pages.length; i++) {
    const value = pages[i];

    const prevVal = items.length > 0 ? items[items.length - 1] : null;
    if (prevVal) {
      if (value - prevVal > 2) items.push("…");
      if (value - prevVal === 2) items.push(prevVal + 1);
    }

    items.push(value);
  }
  return items;
}
