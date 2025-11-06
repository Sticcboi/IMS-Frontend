// src/App.js

import React from 'react';
// Pastikan Anda sudah menjalankan "npm install react-router-dom"
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css'; // Kita tetap pakai CSS utama

// Impor halaman-halaman yang sudah kita buat
import Products from './pages/Products';
import Suppliers from './pages/Suppliers';

// Halaman Dashboard sederhana untuk homepage
function Dashboard() {
  return (
    <div className="container-content">
      <h1>Dashboard Inventaris</h1>
      <p>Selamat datang di sistem manajemen inventaris.</p>
      <p>Silakan pilih menu di atas untuk mengelola data.</p>
    </div>
  );
}

// Komponen Navigasi (Menu)
function Navigation() {
  return (
    <nav className="main-nav">
      <Link to="/">Dashboard</Link>
      <Link to="/products">Produk</Link>
      <Link to="/suppliers">Supplier</Link>
      {/* Tambahkan link lain di sini saat Anda membuat halaman baru */}
    </nav>
  );
}

// Ini adalah App utama kita
function App() {
  return (
    <BrowserRouter> {/* 1. Bungkus semua dengan Router */}
      <div className="container">
        <Navigation /> {/* 2. Tampilkan menu navigasi di SEMUA halaman */}

        {/* 3. Tentukan halaman mana yang muncul berdasarkan URL */}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/suppliers" element={<Suppliers />} />
          {/* Tambahkan route lain di sini */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;