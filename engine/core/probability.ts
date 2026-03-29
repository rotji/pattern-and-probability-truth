// Core: Probability output
import { aggregateSignals } from './aggregate';
import { Signal } from './signal';

export function calculateProbability(signals: Signal[]): number {
  // For now, just return the aggregate as the probability
  return aggregateSignals(signals);
}
