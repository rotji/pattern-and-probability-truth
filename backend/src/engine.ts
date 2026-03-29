// Engine integration for /engine/run
import { AggregateSignals, AggregateResult } from '../../core/usecases/AggregateSignals';
import { Signal } from '../../core/entities/Signal';

export function runEngine(signals: Signal[]): AggregateResult {
  const aggregator = new AggregateSignals();
  return aggregator.execute(signals);
}
