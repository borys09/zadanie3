import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import { AppProvider } from './context/AppContext.jsx';
import Home from './pages/Home.jsx';
import { Login, Logout, Register } from './pages/AuthPages.jsx';
import { Categories, Orders, Stores, Subcategories, Users } from './pages/ListPages.jsx';
import { ProductDetails, Products } from './pages/ProductPages.jsx';
import { CategoryDetails, StoreDetails, UserDetails } from './pages/DetailsPages.jsx';
import { Cart, Favorites } from './pages/CartAndFavorites.jsx';
import ApiLab from './pages/ApiLab.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/logout" element={<Logout />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/categories/:id" element={<CategoryDetails />} />
            <Route path="/subcategories" element={<Subcategories />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/users" element={<Users />} />
            <Route path="/users/:id" element={<UserDetails />} />
            <Route path="/stores" element={<Stores />} />
            <Route path="/stores/:id" element={<StoreDetails />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/api-lab" element={<ApiLab />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
