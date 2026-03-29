
import { useState, useEffect } from 'react';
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
  const [signals, setSignals] = useState<Signal[]>(() => {
    const saved = localStorage.getItem('signals');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState<Signal>({ id: '', value: 0, weight: 1 });
  const [result, setResult] = useState<EngineResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [inputError, setInputError] = useState<string | null>(null);

  // Persist signals to localStorage
  useEffect(() => {
    localStorage.setItem('signals', JSON.stringify(signals));
  }, [signals]);

  const addSignal = () => {
    // Validation
    if (!input.id.trim()) {
      setInputError('Signal ID is required.');
      return;
    }
    if (signals.some(s => s.id === input.id)) {
      setInputError('Signal ID must be unique.');
      return;
    }
    if (isNaN(input.value) || isNaN(input.weight)) {
      setInputError('Value and weight must be numbers.');
      return;
    }
    setSignals([...signals, input]);
    setInput({ id: '', value: 0, weight: 1 });
    setInputError(null);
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
      {inputError && (
        <div className={styles.error} style={{ marginTop: 0 }}>{inputError}</div>
      )}
      <ul className={styles.signalList}>
        {signals.map((s, i) => (
          <li key={i}>
            <b>{s.id}</b>: value={s.value}, weight={s.weight}
            <button
              onClick={() => setSignals(signals.filter((_, idx) => idx !== i))}
              aria-label={`Remove signal ${s.id}`}
              style={{
                marginLeft: 10,
                background: 'none',
                border: 'none',
                color: '#ff4d4f',
                fontSize: '1.1em',
                cursor: 'pointer',
                padding: 0,
                verticalAlign: 'middle',
                lineHeight: 1
              }}
              title="Remove"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
        <button onClick={runEngine} disabled={signals.length === 0 || loading}>
          {loading ? 'Running...' : 'Run Engine'}
        </button>
        <button
          type="button"
          style={{ background: '#2a2e3d', color: '#b0b8c9', border: 'none', borderRadius: 8, padding: '0.5rem 1.2rem', cursor: 'pointer' }}
          onClick={() => {
            setSignals([]);
            setResult(null);
            setError(null);
            setInputError && setInputError(null);
          }}
        >
          Reset
        </button>
      </div>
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
