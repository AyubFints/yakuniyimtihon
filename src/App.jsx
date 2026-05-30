import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import "./App.css";
import Header from "./components/Header";
import Home from "./pages/Home/Home";
import Shop from "./pages/Shop/Shop";
import CartPage from "./components/CartPage";
import Account from "./pages/Account/Account"; // 1. Yangi sahifani import qiling
import Footer from './components/Footer';

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const exist = prevCart.find((item) => item.id === product.id);
      if (exist) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...product, qty: 1 }];
    });
  };

  return (
    <>
      <Header cart={cart} />
      <Routes>
        <Route path="/" element={<Home addToCart={addToCart} />} />
        <Route path="/shop" element={<Shop addToCart={addToCart} cart={cart} setCart={setCart} />} />
        <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />
        {/* 2. Yangi account yo'nalishini qo'shing */}
        <Route path="/account" element={<Account />} /> 
      </Routes>
      <Footer/>
    </>
  );
}

export default App;