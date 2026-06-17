export const categories = [
  { id: 1, name: 'Elektronika', description: 'Sprzet do pracy, nauki i rozrywki.', icon: '💻' },
  { id: 2, name: 'Dom i kuchnia', description: 'Praktyczne produkty do codziennego uzytku.', icon: '🏠' },
  { id: 3, name: 'Sport', description: 'Akcesoria dla aktywnych uzytkownikow.', icon: '🏃' },
  { id: 4, name: 'Ksiazki', description: 'Literatura, poradniki i materialy edukacyjne.', icon: '📚' },
  { id: 5, name: 'Zdrowie', description: 'Produkty wellness i higiena osobista.', icon: '🩺' },
];

export const subcategories = [
  { id: 1, categoryId: 1, name: 'Laptopy', productsCount: 3 },
  { id: 2, categoryId: 1, name: 'Smartfony', productsCount: 2 },
  { id: 3, categoryId: 2, name: 'Kawa i herbata', productsCount: 2 },
  { id: 4, categoryId: 3, name: 'Fitness', productsCount: 2 },
  { id: 5, categoryId: 4, name: 'Programowanie', productsCount: 2 },
  { id: 6, categoryId: 5, name: 'Suplementy', productsCount: 1 },
];

export const products = [
  { id: 1, categoryId: 1, subcategoryId: 1, name: 'Laptop NovaBook 14', price: 3499, rating: 4.8, stock: 12, description: 'Lekki laptop z ekranem 14 cali, 16 GB RAM i szybkim dyskiem SSD.' },
  { id: 2, categoryId: 1, subcategoryId: 1, name: 'Laptop StudioMax 16', price: 5899, rating: 4.9, stock: 5, description: 'Mocna stacja robocza dla projektantow i programistow.' },
  { id: 3, categoryId: 1, subcategoryId: 2, name: 'Smartfon Pixelio X', price: 2299, rating: 4.6, stock: 20, description: 'Telefon z jasnym ekranem OLED i aparatem nocnym.' },
  { id: 4, categoryId: 2, subcategoryId: 3, name: 'Ekspres Barista Mini', price: 799, rating: 4.5, stock: 8, description: 'Kompaktowy ekspres cisnieniowy do domowej kawy.' },
  { id: 5, categoryId: 3, subcategoryId: 4, name: 'Mata treningowa ProGrip', price: 129, rating: 4.7, stock: 34, description: 'Antyposlizgowa mata do jogi, pilatesu i cwiczen silowych.' },
  { id: 6, categoryId: 4, subcategoryId: 5, name: 'React w praktyce', price: 89, rating: 4.9, stock: 16, description: 'Ksiazka z projektami frontendowymi i dobrymi praktykami.' },
  { id: 7, categoryId: 5, subcategoryId: 6, name: 'Zestaw witamin Daily', price: 59, rating: 4.3, stock: 42, description: 'Zestaw suplementow wspierajacy codzienna energie.' },
  { id: 8, categoryId: 2, subcategoryId: 3, name: 'Czajnik SmartHeat', price: 219, rating: 4.4, stock: 13, description: 'Czajnik z regulacja temperatury i trybem podtrzymania ciepla.' },
];

export const users = [
  { id: 1, name: 'Anna Kowalska', role: 'Klient premium', city: 'Warszawa', orders: 8, email: 'anna@example.com' },
  { id: 2, name: 'Michal Nowak', role: 'Sprzedawca', city: 'Krakow', orders: 3, email: 'michal@example.com' },
  { id: 3, name: 'Julia Wisniewska', role: 'Klient', city: 'Gdansk', orders: 5, email: 'julia@example.com' },
  { id: 4, name: 'Tomasz Zielinski', role: 'Administrator', city: 'Wroclaw', orders: 14, email: 'tomasz@example.com' },
];

export const stores = [
  { id: 1, name: 'Marketly Centrum', city: 'Warszawa', address: 'ul. Marszalkowska 10', hours: '9:00-21:00' },
  { id: 2, name: 'Marketly Kazimierz', city: 'Krakow', address: 'ul. Starowislna 4', hours: '10:00-20:00' },
  { id: 3, name: 'Marketly Wrzeszcz', city: 'Gdansk', address: 'al. Grunwaldzka 50', hours: '9:00-20:00' },
  { id: 4, name: 'Marketly Nadodrze', city: 'Wroclaw', address: 'ul. Jednosci 19', hours: '10:00-22:00' },
];

export const orders = [
  { id: 1001, userId: 1, status: 'Oplacone', total: 3718, items: 2 },
  { id: 1002, userId: 3, status: 'W realizacji', total: 188, items: 2 },
  { id: 1003, userId: 2, status: 'Wyslane', total: 5899, items: 1 },
  { id: 1004, userId: 4, status: 'Nowe', total: 878, items: 2 },
];
