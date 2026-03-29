
import { useState } from 'react';
import Header from './components/Header';
import styles from './styles/App.module.css';

type Signal = {
  id: string;
  value: number;
  weight: number;
};


interface EngineResult {
  probability: number;
  aggregate: number;
}

function App() {
  const [signals, setSignals] = useState<Signal[]>([]);
  const [input, setInput] = useState<Signal>({ id: '', value: 0, weight: 1 });
  const [result, setResult] = useState<EngineResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addSignal = () => {
    if (!input.id) return;
    setSignals([...signals, input]);
    setInput({ id: '', value: 0, weight: 1 });
  };

  const runEngine = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch('http://localhost:4000/engine/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ signals }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unknown error');
      setResult({ probability: data.probability, aggregate: data.aggregate });
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <Header />
      <div className={styles.inputPanel}>
        <input
          placeholder="Signal ID"
          value={input.id}
          onChange={e => setInput({ ...input, id: e.target.value })}
        />
        <input
          type="number"
          placeholder="Value"
          value={input.value}
          onChange={e => setInput({ ...input, value: Number(e.target.value) })}
        />
        <input
          type="number"
          placeholder="Weight"
          value={input.weight}
          onChange={e => setInput({ ...input, weight: Number(e.target.value) })}
        />
        <button onClick={addSignal}>Add Signal</button>
      </div>
      <ul className={styles.signalList}>
        {signals.map((s, i) => (
          <li key={i}>
            <b>{s.id}</b>: value={s.value}, weight={s.weight}
          </li>
        ))}
      </ul>
      <button onClick={runEngine} disabled={signals.length === 0 || loading}>
        {loading ? 'Running...' : 'Run Engine'}
      </button>
      {result !== null && (
        <div className={styles.resultPanel}>
          <div><b>Aggregate:</b> {result.aggregate}</div>
          <div><b>Probability:</b> {result.probability}</div>
        </div>
      )}
      {error && (
        <div className={styles.error}>{error}</div>
      )}
    </div>
  );
}

export default App;
