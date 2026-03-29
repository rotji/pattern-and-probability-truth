// Usecase: Aggregate Signals
import { Signal } from '../entities/Signal';

export interface AggregateResult {
  aggregate: number;
  probability: number;
}

export class AggregateSignals {
  execute(signals: Signal[]): AggregateResult {
    if (signals.length === 0) return { aggregate: 0, probability: 0 };
    const aggregate = signals.reduce((sum, s) => sum + s.value * s.weight, 0);
    const probability = aggregate / signals.length;
    return { aggregate, probability };
  }
}
