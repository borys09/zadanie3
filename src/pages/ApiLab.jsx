import { useEffect, useState } from 'react';
import Card from '../components/Card.jsx';
import { runRequiredHttpDemo } from '../api/jsonPlaceholder.js';

export default function ApiLab() {
  const [summary, setSummary] = useState(null);
  const [status, setStatus] = useState('Uruchamiam wymagane zadania HTTP...');

  useEffect(() => {
    runRequiredHttpDemo()
      .then((result) => {
        setSummary(result);
        setStatus('Wykonano po 3 zadania dla GET, POST, PUT, PATCH i DELETE.');
      })
      .catch(() => setStatus('Nie udalo sie polaczyc z JSONPlaceholder.'));
  }, []);

  return (
    <section>
      <header className="page-title">
        <p className="eyebrow">JSONPlaceholder</p>
        <h1>Laboratorium API</h1>
        <p>{status}</p>
      </header>
      <div className="grid">
        {['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].map((method) => (
          <Card key={method}>
            <h2>{method}</h2>
            <strong>{summary?.[method] ?? 0} / 3</strong>
            <p>Zapytania wyslane funkcja fetch do zewnetrznego API.</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
