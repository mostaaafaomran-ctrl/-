'use client';

import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import Link from 'next/link';
import { ShoppingBag, Coins } from 'lucide-react';
import { Item } from '@/lib/types';
import { AxiosError } from 'axios';

export default function MarketplacePage() {
  const { user, refreshUser } = useAuth();
  const [items, setItems] = useState<Item[]>([]);
  const initialFetchDone = useRef(false);

  useEffect(() => {
    if (initialFetchDone.current) return;
    initialFetchDone.current = true;
    api.get('/market/items').then(res => setItems(res.data));
  }, []);

  const handleBuy = async (id: string) => {
    try {
      await api.post(`/market/buy/${id}`);
      alert('Item purchased!');
      void refreshUser();
    } catch (err) {
      const axiosError = err as AxiosError<{msg: string}>;
      alert(axiosError.response?.data?.msg || 'Purchase failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6">
      <header className="flex justify-between items-center mb-10 max-w-6xl mx-auto">
        <Link href="/dashboard" className="text-orange-500">← Back to Lobby</Link>
        <div className="flex items-center gap-2 bg-[#1a1a1a] px-4 py-2 rounded-lg border border-gray-800">
          <Coins className="text-yellow-500" />
          <span className="font-bold">{user?.coins}</span>
        </div>
      </header>

      <h1 className="text-4xl font-bold mb-10 text-center flex items-center justify-center gap-4">
        <ShoppingBag size={40} className="text-orange-500" />
        Marketplace
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {items.map((item) => (
          <div key={item._id} className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800 hover:border-orange-500 transition group">
            <div className="w-full h-32 bg-[#2a2a2a] rounded-lg mb-4 flex items-center justify-center group-hover:bg-[#333]">
                <div className={`w-16 h-16 rounded-full ${
                    item.rarity === 'legendary' ? 'bg-purple-500/20 shadow-[0_0_20px_rgba(168,85,247,0.4)]' :
                    item.rarity === 'epic' ? 'bg-red-500/20' :
                    item.rarity === 'rare' ? 'bg-blue-500/20' : 'bg-gray-500/20'
                }`}></div>
            </div>
            <p className={`text-[10px] font-bold mb-1 ${
                item.rarity === 'legendary' ? 'text-purple-500' :
                item.rarity === 'epic' ? 'text-red-500' :
                item.rarity === 'rare' ? 'text-blue-500' : 'text-gray-500'
            }`}>{item.rarity.toUpperCase()}</p>
            <h3 className="text-lg font-bold mb-2">{item.name}</h3>
            <p className="text-sm text-gray-400 mb-4 h-10 overflow-hidden">{item.description}</p>
            <button
              onClick={() => handleBuy(item._id)}
              className="w-full bg-orange-600 hover:bg-orange-700 py-2 rounded font-bold transition flex items-center justify-center gap-2"
            >
              <Coins size={16} /> {item.price}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
