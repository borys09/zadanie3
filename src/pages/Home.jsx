import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/Card.jsx';
import { getExternalResource } from '../api/jsonPlaceholder.js';
import { products, stores } from '../data/catalog.js';

export default function Home() {
  const [remotePost, setRemotePost] = useState(null);

  useEffect(() => {
    getExternalResource('/posts/1').then(setRemotePost).catch(() => setRemotePost(null));
  }, []);

  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">Projekt React + Django REST Framework</p>
        <h1>Marketly</h1>
        <p>
          Responsywna aplikacja sklepu z rozbudowanym trasowaniem, stanami globalnymi i
          zadaniami HTTP wykonywanymi przez fetch.
        </p>
        <div className="hero-actions">
          <Link className="button" to="/products">
            Zobacz produkty
          </Link>
          <Link className="button secondary" to="/api-lab">
            Sprawdz API
          </Link>
        </div>
      </div>
      <div className="stats-grid">
        <Card>
          <strong>{products.length}</strong>
          <span>produktow w katalogu</span>
        </Card>
        <Card>
          <strong>{stores.length}</strong>
          <span>sklepy stacjonarne</span>
        </Card>
        <Card>
          <strong>{remotePost ? 'GET OK' : '...'}</strong>
          <span>zewnetrzne API</span>
        </Card>
      </div>
    </section>
  );
}
