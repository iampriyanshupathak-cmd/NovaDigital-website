import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';
import './index.css';
import Layout from './Layout.jsx';
import Home from './Components/Home.jsx';
import Deals from './Components/Deals.jsx';
import CategoryPage from './Components/CategoryPage.jsx';
import ProductDetails from './Components/ProductDetails.jsx';
import Wishlist from './Components/Wishlist.jsx';
import Cart from './Components/Cart.jsx';
import Checkout from './Components/Checkout.jsx';
import Account from './Components/Account.jsx';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="deals" element={<Deals />} />
      <Route path="categories" element={<CategoryPage />} />
      <Route path="categories/:categoryName" element={<CategoryPage />} />
      <Route path="product/:id" element={<ProductDetails />} />
      <Route path="wishlist" element={<Wishlist />} />
      <Route path="cart" element={<Cart />} />
      <Route path="checkout" element={<Checkout />} />
      <Route path="account" element={<Account />} />
    </Route>
  )
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
