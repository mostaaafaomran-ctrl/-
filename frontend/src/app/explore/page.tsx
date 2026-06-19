'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { Wind, Trees, Building2, Battery } from 'lucide-react';
import Link from 'next/link';
import { Reward } from '@/lib/types';

export default function ExplorePage() {
  const { user, refreshUser } = useAuth();
  const [exploring, setExploring] = useState(false);
  const [reward, setReward] = useState<Reward | null>(null);

  const handleExplore = async (region: string) => {
    if (!user || user.energy < 10) return alert('Not enough energy!');
    setExploring(true);
    setReward(null);
    try {
      const res = await api.post('/explore/explore', { region });
      setReward(res.data.reward);
      void refreshUser();
    } catch {
      alert('Exploration failed');
    } finally {
      setExploring(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8">
            <Link href="/dashboard" className="text-orange-500 hover:underline">← Back to Lobby</Link>
            <div className="flex gap-4">
                <div className="flex items-center gap-2 bg-[#1a1a1a] px-4 py-2 rounded-lg border border-gray-800">
                    <Battery className={user.energy < 20 ? "text-red-500" : "text-green-500"} />
                    <span>{user.energy} / {user.maxEnergy}</span>
                </div>
            </div>
        </header>

        <h1 className="text-4xl font-bold mb-8 text-center">World Exploration</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <button className="bg-yellow-900/20 p-8 rounded-2xl border border-yellow-500/30 text-center hover:scale-105 transition cursor-pointer" onClick={() => handleExplore('desert')}>
                <Wind size={48} className="mx-auto mb-4 text-yellow-500" />
                <h3 className="text-xl font-bold">Desert</h3>
                <p className="text-sm text-gray-400">High risk, high reward</p>
            </button>
            <button className="bg-green-900/20 p-8 rounded-2xl border border-green-500/30 text-center hover:scale-105 transition cursor-pointer" onClick={() => handleExplore('forest')}>
                <Trees size={48} className="mx-auto mb-4 text-green-500" />
                <h3 className="text-xl font-bold">Forest</h3>
                <p className="text-sm text-gray-400">Balanced environment</p>
            </button>
            <button className="bg-blue-900/20 p-8 rounded-2xl border border-blue-500/30 text-center hover:scale-105 transition cursor-pointer" onClick={() => handleExplore('city')}>
                <Building2 size={48} className="mx-auto mb-4 text-blue-500" />
                <h3 className="text-xl font-bold">City</h3>
                <p className="text-sm text-gray-400">Safe but low value</p>
            </button>
        </div>

        {exploring && (
            <div className="text-center animate-pulse">
                <p className="text-2xl font-bold text-orange-500">Exploring...</p>
            </div>
        )}

        {reward && (
            <div className="bg-[#1a1a1a] p-10 rounded-2xl border border-orange-500 text-center shadow-[0_0_50px_rgba(249,115,22,0.2)] animate-in fade-in zoom-in duration-500">
                <h2 className="text-3xl font-bold mb-4">You found something!</h2>
                <div className={`text-4xl font-black mb-2 ${
                    reward.rarity === 'legendary' ? 'text-purple-500' :
                    reward.rarity === 'epic' ? 'text-red-500' :
                    reward.rarity === 'rare' ? 'text-blue-500' : 'text-gray-400'
                }`}>
                    {reward.name}
                </div>
                <p className="text-xl text-yellow-500">+{reward.value} Coins</p>
                <p className="text-sm text-gray-500 mt-4 italic">Rarity: {reward.rarity}</p>
            </div>
        )}
      </div>
    </div>
  );
}
