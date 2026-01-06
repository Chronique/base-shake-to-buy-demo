'use client';
import { useState } from 'react';
import { useShake } from '../hooks/useShake'; // Path ini naik satu level ke folder hooks

export default function ShakeButton() {
  const [status, setStatus] = useState('📳 Goyangkan HP untuk Beli!');
  const [isShaking, setIsShaking] = useState(false);

  const handleShake = () => {
    if (isShaking) return; 
    
    setIsShaking(true);
    setStatus('🚀 MEMPROSES TRANSAKSI...');
    
    setTimeout(() => {
      setStatus('✅ SUKSES DIBELI!');
      setIsShaking(false);
      setTimeout(() => {
        setStatus('📳 Goyangkan HP untuk Beli!');
      }, 3000);
    }, 2000);
  };

  useShake(handleShake);

  return (
    <div className={`
      p-8 rounded-2xl text-center text-xl font-bold text-white transition-all duration-300
      ${isShaking ? 'bg-green-500 scale-110' : 'bg-blue-600'}
    `}>
      {status}
    </div>
  );
}