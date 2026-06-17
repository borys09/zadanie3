import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Card from '../components/Card.jsx';
import { getExternalResource } from '../api/jsonPlaceholder.js';
import { categories, products, stores, users } from '../data/catalog.js';

export function CategoryDetails() {
  const { id } = useParams();
  const category = categories.find((item) => item.id === Number(id));
  const categoryProducts = products.filter((product) => product.categoryId === Number(id));

  if (!category) return <Missing />;

  return (
    <section className="details">
      <Card>
        <p className="eyebrow">Szczegoly kategorii</p>
        <h1>{category.name}</h1>
        <p>{category.description}</p>
        <p>Liczba produktow: {categoryProducts.length}</p>
        <Link className="button" to="/products">
          Produkty w katalogu
        </Link>
      </Card>
    </section>
  );
}

export function UserDetails() {
  const { id } = useParams();
  const user = users.find((item) => item.id === Number(id));
  const [remoteUser, setRemoteUser] = useState(null);

  useEffect(() => {
    getExternalResource(`/users/${id}`).then(setRemoteUser).catch(() => setRemoteUser(null));
  }, [id]);

  if (!user) return <Missing />;

  return (
    <section className="details">
      <Card>
        <p className="eyebrow">Szczegoly profilu</p>
        <h1>{user.name}</h1>
        <p>{user.role}</p>
        <p>{user.email}</p>
        <p>{user.city}</p>
        <p>Liczba zamowien: {user.orders}</p>
        {remoteUser && <p className="notice">GET profilu z API: {remoteUser.username}</p>}
      </Card>
    </section>
  );
}

export function StoreDetails() {
  const { id } = useParams();
  const store = stores.find((item) => item.id === Number(id));

  if (!store) return <Missing />;

  return (
    <section className="details">
      <Card>
        <p className="eyebrow">Szczegoly sklepu</p>
        <h1>{store.name}</h1>
        <p>{store.city}</p>
        <p>{store.address}</p>
        <p>Godziny otwarcia: {store.hours}</p>
      </Card>
    </section>
  );
}

function Missing() {
  return (
    <section className="form-page">
      <h1>Nie znaleziono danych</h1>
      <Link className="button" to="/">
        Strona glowna
      </Link>
    </section>
  );
}
