import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Card from '../components/Card.jsx';
import { getExternalResource } from '../api/jsonPlaceholder.js';
import { useAppContext } from '../context/AppContext.jsx';
import { categories, products } from '../data/catalog.js';

export function Products() {
  const [categoryId, setCategoryId] = useState('all');
  const [apiInfo, setApiInfo] = useState('Wybierz filtr, aby zsynchronizowac liste.');
  const { addToCart } = useAppContext();

  const visibleProducts = useMemo(() => {
    if (categoryId === 'all') return products;
    return products.filter((product) => product.categoryId === Number(categoryId));
  }, [categoryId]);

  useEffect(() => {
    getExternalResource(`/posts/${categoryId === 'all' ? 1 : categoryId}`)
      .then((data) => setApiInfo(`GET po zmianie filtra: ${data.title.slice(0, 42)}...`))
      .catch(() => setApiInfo('Nie udalo sie pobrac danych z JSONPlaceholder.'));
  }, [categoryId]);

  return (
    <section>
      <header className="page-title">
        <p className="eyebrow">Lista danych</p>
        <h1>Produkty</h1>
        <p>{apiInfo}</p>
      </header>
      <div className="toolbar">
        <label>
          Filtr kategorii
          <select value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>
            <option value="all">Wszystkie</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid products-grid">
        {visibleProducts.map((product) => (
          <Card key={product.id}>
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p>Ocena: {product.rating} / 5</p>
            <strong>{product.price} zl</strong>
            <div className="card-actions">
              <Link to={`/products/${product.id}`}>Szczegoly</Link>
              <button className="button small" onClick={() => addToCart(product)}>
                Do koszyka
              </button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function ProductDetails() {
  const { id } = useParams();
  const { addToCart, likedPosts, toggleLikedPost } = useAppContext();
  const [remoteComment, setRemoteComment] = useState(null);
  const product = products.find((item) => item.id === Number(id));

  useEffect(() => {
    getExternalResource(`/comments/${id}`).then(setRemoteComment).catch(() => setRemoteComment(null));
  }, [id]);

  if (!product) return <NotFoundDetails label="produktu" />;

  return (
    <section className="details">
      <Card>
        <p className="eyebrow">Szczegoly produktu</p>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <p>Na magazynie: {product.stock}</p>
        <p>Ocena klientow: {product.rating}</p>
        <strong>{product.price} zl</strong>
        {remoteComment && <p className="notice">GET szczegolow: {remoteComment.name}</p>}
        <div className="card-actions">
          <button className="button" onClick={() => addToCart(product)}>
            Dodaj do koszyka
          </button>
          <button className="button secondary" onClick={() => toggleLikedPost(product.id)}>
            {likedPosts.includes(product.id) ? 'Odlub' : 'Polub'}
          </button>
        </div>
      </Card>
    </section>
  );
}

function NotFoundDetails({ label }) {
  return (
    <section className="form-page">
      <h1>Nie znaleziono {label}</h1>
      <Link className="button" to="/">
        Strona glowna
      </Link>
    </section>
  );
}
