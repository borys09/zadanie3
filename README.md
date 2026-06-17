# Zadanie projektowe nr 3

Projekt zawiera responsywny frontend React z routingiem w `src/App.jsx` oraz backend Django REST Framework.

## Frontend

```bash
npm install
npm run dev
```

Najwazniejsze elementy:

- `BrowserRouter` i 19 tras w `src/App.jsx`
- listy: kategorie, podkategorie, produkty, uzytkownicy, sklepy, zamowienia
- szczegoly: kategoria, produkt, uzytkownik, sklep
- globalny stan koszyka i polubionych produktow w `src/context/AppContext.jsx`
- `useState` i `useEffect` uzyte w wielu komponentach
- po 3 zadania `GET`, `POST`, `PUT`, `PATCH`, `DELETE` do JSONPlaceholder
- zmiany stanu, ktore wysylaja `fetch`: filtr produktow, koszyk, polubienia

## Backend DRF

```bash
python3 manage.py runserver 127.0.0.1:8000
```

Endpointy:

- `/api/categories/`
- `/api/products/`
- `/api/stores/`
- `/api/users/`
- `/api/orders/`

Kazdy endpoint obsluguje liste, szczegoly oraz metody `POST`, `PUT`, `PATCH`, `DELETE`.
