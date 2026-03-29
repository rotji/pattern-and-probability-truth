// Core: Aggregation logic
import { Signal } from './signal';
import { applyWeight } from './weight';

export function aggregateSignals(signals: Signal[]): number {
  if (signals.length === 0) return 0;
  const total = signals.reduce((sum, s) => sum + applyWeight(s.value, s.weight), 0);
  return total / signals.length;
}
