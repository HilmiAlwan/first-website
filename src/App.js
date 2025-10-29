import React from 'react';

// =================================================================
// ▼▼▼ INI ADALAH BAGIAN YANG MEMPERBAIKI ERROR ANDA ▼▼▼
// Anda perlu mengimpor komponen sebelum bisa menggunakannya.
// =================================================================
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';

// File App.js sekarang hanya bertugas menyusun tata letak utama
export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Sekarang kode ini tidak akan error, karena 'Navbar', 'Home', 
        dan 'Footer' sudah di-impor di baris 7-9 di atas.
      */}
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}

