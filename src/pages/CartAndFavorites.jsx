import { useEffect, useMemo, useState } from 'react';
import Card from '../components/Card.jsx';
import { patchExternalResource, postExternalResource } from '../api/jsonPlaceholder.js';
import { useAppContext } from '../context/AppContext.jsx';
import { products } from '../data/catalog.js';

export function Cart() {
  const { cart, changeQuantity, removeFromCart } = useAppContext();
  const [syncStatus, setSyncStatus] = useState('Koszyk oczekuje na zmiany.');
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartSignature = useMemo(
    () => cart.map((item) => `${item.id}:${item.quantity}`).join('|'),
    [cart],
  );

  useEffect(() => {
    if (!cartSignature) return;
    patchExternalResource('/todos/1', { title: `Koszyk ${cartSignature}` })
      .then(() => setSyncStatus('PATCH wyslany po zmianie stanu koszyka.'))
      .catch(() => setSyncStatus('Synchronizacja koszyka nie powiodla sie.'));
  }, [cartSignature]);

  return (
    <section>
      <header className="page-title">
        <p className="eyebrow">Stan globalny</p>
        <h1>Koszyk</h1>
        <p>{syncStatus}</p>
      </header>
      <div className="grid">
        {cart.map((item) => (
          <Card key={item.id}>
            <h2>{item.name}</h2>
            <strong>{item.price * item.quantity} zl</strong>
            <label>
              Ilosc
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(event) => changeQuantity(item.id, Number(event.target.value))}
              />
            </label>
            <button className="button secondary" onClick={() => removeFromCart(item.id)}>
              Usun
            </button>
          </Card>
        ))}
      </div>
      <h2 className="total">Razem: {total} zl</h2>
    </section>
  );
}

export function Favorites() {
  const { likedPosts, toggleLikedPost } = useAppContext();
  const [status, setStatus] = useState('Polub produkt, aby wyslac zadanie.');
  const likedProducts = products.filter((product) => likedPosts.includes(product.id));

  useEffect(() => {
    if (!likedPosts.length) return;
    postExternalResource('/posts', { title: 'Zmiana polubien', body: likedPosts.join(','), userId: 1 })
      .then(() => setStatus('POST wyslany po zmianie polubien.'))
      .catch(() => setStatus('Nie udalo sie wyslac polubien.'));
  }, [likedPosts]);

  return (
    <section>
      <header className="page-title">
        <p className="eyebrow">Stan globalny</p>
        <h1>Polubione produkty</h1>
        <p>{status}</p>
      </header>
      <div className="grid">
        {likedProducts.map((product) => (
          <Card key={product.id}>
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <button className="button secondary" onClick={() => toggleLikedPost(product.id)}>
              Usun polubienie
            </button>
          </Card>
        ))}
      </div>
    </section>
  );
}
