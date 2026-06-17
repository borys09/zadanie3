import { Link } from 'react-router-dom';
import Card from '../components/Card.jsx';
import { categories, orders, stores, subcategories, users } from '../data/catalog.js';

export function Categories() {
  return (
    <section>
      <PageTitle title="Kategorie" subtitle="Glowne dzialy katalogu Marketly." />
      <div className="grid">
        {categories.map((category) => (
          <Card key={category.id}>
            <div className="icon">{category.icon}</div>
            <h2>{category.name}</h2>
            <p>{category.description}</p>
            <Link to={`/categories/${category.id}`}>Szczegoly kategorii</Link>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function Subcategories() {
  return (
    <section>
      <PageTitle title="Podkategorie" subtitle="Podzial kategorii na konkretne grupy produktow." />
      <div className="grid">
        {subcategories.map((subcategory) => (
          <Card key={subcategory.id}>
            <h2>{subcategory.name}</h2>
            <p>{subcategory.productsCount} produkty w podkategorii</p>
            <Link to={`/categories/${subcategory.categoryId}`}>Kategoria nadrzedna</Link>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function Users() {
  return (
    <section>
      <PageTitle title="Uzytkownicy" subtitle="Reprezentatywna lista klientow i pracownikow." />
      <div className="grid">
        {users.map((user) => (
          <Card key={user.id}>
            <h2>{user.name}</h2>
            <p>{user.role}</p>
            <p>{user.city}</p>
            <Link to={`/users/${user.id}`}>Profil uzytkownika</Link>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function Stores() {
  return (
    <section>
      <PageTitle title="Sklepy stacjonarne" subtitle="Placowki Marketly w polskich miastach." />
      <div className="grid">
        {stores.map((store) => (
          <Card key={store.id}>
            <h2>{store.name}</h2>
            <p>{store.city}</p>
            <p>{store.hours}</p>
            <Link to={`/stores/${store.id}`}>Szczegoly sklepu</Link>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function Orders() {
  return (
    <section>
      <PageTitle title="Zamowienia" subtitle="Przykladowe zamowienia z wartosciami i statusami." />
      <div className="grid">
        {orders.map((order) => (
          <Card key={order.id}>
            <h2>Zamowienie #{order.id}</h2>
            <p>Status: {order.status}</p>
            <p>{order.items} pozycje</p>
            <strong>{order.total} zl</strong>
          </Card>
        ))}
      </div>
    </section>
  );
}

function PageTitle({ title, subtitle }) {
  return (
    <header className="page-title">
      <p className="eyebrow">Lista danych</p>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </header>
  );
}
