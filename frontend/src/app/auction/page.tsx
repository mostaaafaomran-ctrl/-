'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import Link from 'next/link';
import { Gavel, Clock, Coins } from 'lucide-react';
import { Auction } from '@/lib/types';
import { AxiosError } from 'axios';

export default function AuctionPage() {
  const { user, refreshUser } = useAuth();
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [bidAmount, setBidAmount] = useState<{[key: string]: number}>({});
  const initialFetchDone = useRef(false);

  const fetchAuctions = useCallback(async () => {
    const res = await api.get('/auction');
    setAuctions(res.data);
  }, []);

  useEffect(() => {
    if (initialFetchDone.current) return;
    initialFetchDone.current = true;
    void fetchAuctions();
  }, [fetchAuctions]);

  const handleBid = async (id: string) => {
    try {
      await api.post(`/auction/bid/${id}`, { amount: bidAmount[id] });
      alert('Bid placed!');
      void fetchAuctions();
      void refreshUser();
    } catch (err) {
      const axiosError = err as AxiosError<{msg: string}>;
      alert(axiosError.response?.data?.msg || 'Bid failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <Link href="/dashboard" className="text-orange-500">← Back to Lobby</Link>
          <div className="flex items-center gap-2 bg-[#1a1a1a] px-4 py-2 rounded-lg border border-gray-800">
            <Coins className="text-yellow-500" />
            <span className="font-bold">{user?.coins}</span>
          </div>
        </header>

        <h1 className="text-4xl font-bold mb-10 text-center flex items-center justify-center gap-4">
          <Gavel size={40} className="text-orange-500" />
          Auction House
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {auctions.map((auction) => (
            <div key={auction._id} className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-[#2a2a2a] text-[10px] px-2 py-1 rounded text-gray-400">Seller: {auction.seller.username}</span>
                <span className="flex items-center gap-1 text-red-500 text-xs font-bold">
                    <Clock size={12} />
                    {new Date(auction.endTime).toLocaleTimeString()}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-1">{auction.item.name}</h3>
              <p className="text-xs text-gray-500 mb-4 italic">{auction.item.rarity.toUpperCase()}</p>

              <div className="bg-[#0a0a0a] p-4 rounded-lg mb-6 border border-gray-800 text-center">
                <p className="text-gray-400 text-xs uppercase mb-1">Current Bid</p>
                <p className="text-2xl font-bold text-yellow-500 flex items-center justify-center gap-2">
                    <Coins size={20} /> {auction.currentBid}
                </p>
              </div>

              <div className="mt-auto">
                <input
                    type="number"
                    placeholder="Bid amount"
                    className="w-full p-2 bg-[#2a2a2a] rounded mb-2 border border-gray-700 outline-none focus:border-orange-500"
                    onChange={(e) => setBidAmount({...bidAmount, [auction._id]: Number(e.target.value)})}
                />
                <button
                    onClick={() => handleBid(auction._id)}
                    className="w-full bg-orange-600 hover:bg-orange-700 py-2 rounded font-bold transition"
                >
                    Place Bid
                </button>
              </div>
            </div>
          ))}
          {auctions.length === 0 && <p className="col-span-3 text-center text-gray-500 py-20">No active auctions at the moment.</p>}
        </div>
      </div>
    </div>
  );
}
