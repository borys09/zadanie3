CATEGORIES = [
    {'id': 1, 'name': 'Elektronika', 'description': 'Sprzet do pracy, nauki i rozrywki.'},
    {'id': 2, 'name': 'Dom i kuchnia', 'description': 'Praktyczne produkty do codziennego uzytku.'},
    {'id': 3, 'name': 'Sport', 'description': 'Akcesoria dla aktywnych uzytkownikow.'},
    {'id': 4, 'name': 'Ksiazki', 'description': 'Literatura, poradniki i materialy edukacyjne.'},
    {'id': 5, 'name': 'Zdrowie', 'description': 'Produkty wellness i higiena osobista.'},
]

PRODUCTS = [
    {'id': 1, 'category_id': 1, 'name': 'Laptop NovaBook 14', 'price': 3499, 'stock': 12},
    {'id': 2, 'category_id': 1, 'name': 'Laptop StudioMax 16', 'price': 5899, 'stock': 5},
    {'id': 3, 'category_id': 1, 'name': 'Smartfon Pixelio X', 'price': 2299, 'stock': 20},
    {'id': 4, 'category_id': 2, 'name': 'Ekspres Barista Mini', 'price': 799, 'stock': 8},
    {'id': 5, 'category_id': 3, 'name': 'Mata treningowa ProGrip', 'price': 129, 'stock': 34},
    {'id': 6, 'category_id': 4, 'name': 'React w praktyce', 'price': 89, 'stock': 16},
    {'id': 7, 'category_id': 5, 'name': 'Zestaw witamin Daily', 'price': 59, 'stock': 42},
    {'id': 8, 'category_id': 2, 'name': 'Czajnik SmartHeat', 'price': 219, 'stock': 13},
]

STORES = [
    {'id': 1, 'name': 'Marketly Centrum', 'city': 'Warszawa', 'address': 'ul. Marszalkowska 10'},
    {'id': 2, 'name': 'Marketly Kazimierz', 'city': 'Krakow', 'address': 'ul. Starowislna 4'},
    {'id': 3, 'name': 'Marketly Wrzeszcz', 'city': 'Gdansk', 'address': 'al. Grunwaldzka 50'},
    {'id': 4, 'name': 'Marketly Nadodrze', 'city': 'Wroclaw', 'address': 'ul. Jednosci 19'},
]

USERS = [
    {'id': 1, 'name': 'Anna Kowalska', 'role': 'Klient premium', 'city': 'Warszawa'},
    {'id': 2, 'name': 'Michal Nowak', 'role': 'Sprzedawca', 'city': 'Krakow'},
    {'id': 3, 'name': 'Julia Wisniewska', 'role': 'Klient', 'city': 'Gdansk'},
    {'id': 4, 'name': 'Tomasz Zielinski', 'role': 'Administrator', 'city': 'Wroclaw'},
]

ORDERS = [
    {'id': 1001, 'user_id': 1, 'status': 'Oplacone', 'total': 3718},
    {'id': 1002, 'user_id': 3, 'status': 'W realizacji', 'total': 188},
    {'id': 1003, 'user_id': 2, 'status': 'Wyslane', 'total': 5899},
    {'id': 1004, 'user_id': 4, 'status': 'Nowe', 'total': 878},
]
