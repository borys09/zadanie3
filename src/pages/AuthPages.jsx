import { useState } from 'react';
import { Link } from 'react-router-dom';
import { postExternalResource } from '../api/jsonPlaceholder.js';

export function Login() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    await postExternalResource('/posts', { title: 'Logowanie', body: email, userId: 1 });
    setMessage('Zalogowano demonstracyjnie i wyslano POST do API.');
  }

  return (
    <section className="form-page">
      <h1>Logowanie</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Email
          <input value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <label>
          Haslo
          <input type="password" required />
        </label>
        <button className="button" type="submit">
          Zaloguj
        </button>
      </form>
      {message && <p className="notice">{message}</p>}
      <Link to="/register">Nie masz konta? Zarejestruj sie</Link>
    </section>
  );
}

export function Register() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    await postExternalResource('/users', { name, email: `${name || 'user'}@example.com` });
    setMessage('Konto utworzone testowo przez POST.');
  }

  return (
    <section className="form-page">
      <h1>Rejestracja</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Imie i nazwisko
          <input value={name} onChange={(event) => setName(event.target.value)} required />
        </label>
        <label>
          Email
          <input type="email" required />
        </label>
        <label>
          Haslo
          <input type="password" required />
        </label>
        <button className="button" type="submit">
          Zarejestruj
        </button>
      </form>
      {message && <p className="notice">{message}</p>}
    </section>
  );
}

export function Logout() {
  return (
    <section className="form-page">
      <h1>Wylogowanie</h1>
      <p>Sesja zostala zakonczona. W projekcie to widok demonstracyjny.</p>
      <Link className="button" to="/">
        Wroc na strone glowna
      </Link>
    </section>
  );
}
