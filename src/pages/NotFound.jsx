import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="form-page">
      <h1>404</h1>
      <p>Ta trasa nie istnieje w aplikacji.</p>
      <Link className="button" to="/">
        Strona glowna
      </Link>
    </section>
  );
}
