/**
 * Non-uniform stagger: gaps shrink as the group goes on (ease-out on the delays),
 * so a list reads as one wave instead of a metronome. `i` is the item index,
 * `n` the group size, `total` the delay of the last item in seconds.
 */
export function waveDelay(i: number, n: number, total = 0.36, base = 0): number {
  if (n <= 1) return base;
  const t = Math.min(i, n - 1) / (n - 1);
  return base + total * (1 - (1 - t) * (1 - t));
}
