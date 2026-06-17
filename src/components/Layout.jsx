import { NavLink, Outlet } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';

const links = [
  ['/', 'Start'],
  ['/categories', 'Kategorie'],
  ['/subcategories', 'Podkategorie'],
  ['/products', 'Produkty'],
  ['/users', 'Uzytkownicy'],
  ['/stores', 'Sklepy'],
  ['/orders', 'Zamowienia'],
  ['/favorites', 'Polubienia'],
  ['/cart', 'Koszyk'],
  ['/api-lab', 'API'],
];

export default function Layout() {
  const { cart, likedPosts } = useAppContext();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink to="/" className="brand">
          <span className="brand-mark">M</span>
          <span>Marketly</span>
        </NavLink>
        <nav className="nav">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="top-actions">
          <span>{likedPosts.length} polubien</span>
          <span>{cartCount} w koszyku</span>
          <NavLink to="/login" className="button secondary">
            Logowanie
          </NavLink>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
