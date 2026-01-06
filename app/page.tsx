'use client';
import Image from 'next/image';
import { Wallet } from '@coinbase/onchainkit/wallet';
// Import komponen ShakeButton yang sudah dibuat di folder components
import ShakeButton from '../components/ShakeButton'; 

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-950 text-white font-sans">
      
      {/* Header: Tombol Connect Wallet di pojok kanan */}
      <header className="flex justify-end p-6 border-b border-gray-800">
        <div className="bg-gray-800 rounded-xl">
           <Wallet />
        </div>
      </header>

      {/* Konten Utama: Tengah Layar */}
      <main className="flex flex-col items-center justify-center flex-grow p-4 text-center">
        
        {/* Ikon Sphere bawaan (kita pakai biar tetap estetik) */}
        <div className="mb-6 animate-bounce-slow">
          <Image
            src="/sphere.svg"
            alt="Base Sphere"
            width={120}
            height={120}
          />
        </div>

        <h1 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
          Shake to Buy
        </h1>

        <p className="mb-10 text-gray-400 max-w-md text-lg">
          Demo interaksi mobile untuk Base. <br/>
          Hubungkan wallet, lalu <b>goyangkan HP-mu!</b> 📱💨
        </p>

        {/* Ini komponen logika goyang yang kita buat */}
        <ShakeButton />

      </main>

      <footer className="p-4 text-center text-gray-600 text-sm">
        Built with OnchainKit & Base
      </footer>
    </div>
  );
}