'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { Coins, Map, ShoppingBag, Gavel, Trophy, User, Crown, PlusCircle } from 'lucide-react';
import { InventoryItem } from '@/lib/types';
import api from '@/lib/api';
import { AxiosError } from 'axios';

export default function DashboardPage() {
  const { user, loading, logout, refreshUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  const handleEquip = async (id: string) => {
    try {
      await api.post(`/user/equip/${id}`);
      void refreshUser();
    } catch {
      alert('Failed to equip item');
    }
  };

  const handleBuyCoins = async (pack: string) => {
      try {
          const res = await api.post('/user/purchase-coins', { pack });
          alert(res.data.msg);
          void refreshUser();
      } catch {
          alert('Purchase failed');
      }
  };

  const handleUpgradeVIP = async () => {
      try {
          const res = await api.post('/user/upgrade-vip');
          alert(res.data.msg);
          void refreshUser();
      } catch (err) {
          const axiosError = err as AxiosError<{msg: string}>;
          alert(axiosError.response?.data?.msg || 'Upgrade failed');
      }
  };

  const handleClaimDaily = async () => {
      try {
          const res = await api.post('/user/daily');
          alert(res.data.msg);
          void refreshUser();
      } catch (err) {
          const axiosError = err as AxiosError<{msg: string}>;
          alert(axiosError.response?.data?.msg || 'Failed to claim daily reward');
      }
  };

  if (loading || !user) return <div className="text-white text-center mt-20">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6">
      <header className="flex justify-between items-center mb-10 bg-[#1a1a1a] p-4 rounded-xl border border-gray-800">
        <h1 className="text-2xl font-bold text-orange-500">Ezolve World</h1>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Coins className="text-yellow-500" />
            <span className="font-bold">{user.coins}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400">LVL {user.level}</span>
          </div>
          {user.vip && <Crown className="text-orange-500" />}
          <button onClick={logout} className="text-sm bg-red-900/50 hover:bg-red-900 p-2 rounded transition">Logout</button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <aside className="md:col-span-1 space-y-6">
          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800">
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 bg-orange-900/20 rounded-full flex items-center justify-center mb-4 border-2 border-orange-500 relative">
                <User size={48} className="text-orange-500" />
                {user.vip && <Crown className="absolute -top-2 -right-2 text-yellow-500 fill-yellow-500" size={24} />}
              </div>
              <h2 className="text-xl font-bold">{user.username}</h2>
            </div>
            <nav className="space-y-4">
              <Link href="/dashboard" className="flex items-center gap-3 p-3 bg-orange-600 rounded-lg"><User /> Lobby</Link>
              <Link href="/explore" className="flex items-center gap-3 p-3 hover:bg-[#2a2a2a] rounded-lg transition"><Map /> Explore</Link>
              <Link href="/marketplace" className="flex items-center gap-3 p-3 hover:bg-[#2a2a2a] rounded-lg transition"><ShoppingBag /> Marketplace</Link>
              <Link href="/auction" className="flex items-center gap-3 p-3 hover:bg-[#2a2a2a] rounded-lg transition"><Gavel /> Auctions</Link>
              <Link href="/leaderboard" className="flex items-center gap-3 p-3 hover:bg-[#2a2a2a] rounded-lg transition"><Trophy /> Leaderboard</Link>
            </nav>
          </div>

          <div className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-800 space-y-4">
              <h3 className="font-bold text-lg mb-2">Economy</h3>
              <button onClick={handleClaimDaily} className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded font-bold transition">Claim Daily Rewards</button>
              <button onClick={() => handleBuyCoins('small')} className="w-full bg-[#2a2a2a] hover:bg-[#333] py-2 rounded transition flex items-center justify-center gap-2">
                  <PlusCircle size={16} /> 500 Coins
              </button>
              {!user.vip && (
                  <button onClick={handleUpgradeVIP} className="w-full bg-orange-600 hover:bg-orange-700 py-2 rounded font-bold transition flex items-center justify-center gap-2">
                      <Crown size={16} /> Buy VIP (1000)
                  </button>
              )}
          </div>
        </aside>

        <main className="md:col-span-3 space-y-6">
          <section className="bg-[#1a1a1a] p-8 rounded-xl border border-gray-800 min-h-[400px]">
            <h3 className="text-2xl font-bold mb-6 border-b border-gray-800 pb-4">Personal Lobby</h3>
            <div className="grid grid-cols-4 gap-4">
              {user.inventory?.filter((i: InventoryItem) => i.equipped).map((item: InventoryItem) => (
                <div key={item._id} className="bg-[#2a2a2a] p-4 rounded-lg text-center border border-orange-500/50 cursor-pointer hover:bg-[#333]" onClick={() => handleEquip(item._id)}>
                  <div className="w-12 h-12 bg-orange-500/20 mx-auto rounded-lg mb-2"></div>
                  <p className="text-xs">{item.item.name}</p>
                </div>
              ))}
              {Array.from({ length: 4 - (user.inventory?.filter((i: InventoryItem) => i.equipped).length || 0) }).map((_, i) => (
                <div key={i} className="bg-[#151515] p-4 rounded-lg border border-dashed border-gray-700 flex items-center justify-center text-gray-600">
                  Empty Slot
                </div>
              ))}
            </div>
          </section>

          <section className="bg-[#1a1a1a] p-8 rounded-xl border border-gray-800">
            <h3 className="text-2xl font-bold mb-6">Inventory</h3>
            <div className="grid grid-cols-6 gap-4">
               {user.inventory?.map((item: InventoryItem) => (
                 <button key={item._id} onClick={() => handleEquip(item._id)} className={`bg-[#2a2a2a] p-3 rounded-lg text-center border transition cursor-pointer ${item.equipped ? 'border-orange-500 bg-orange-900/10' : 'border-transparent hover:border-orange-500'}`}>
                    <p className="text-[10px] text-gray-400">{item.item.rarity.toUpperCase()}</p>
                    <p className="text-xs truncate font-bold">{item.item.name}</p>
                 </button>
               ))}
               {user.inventory?.length === 0 && <p className="col-span-6 text-gray-500 italic">No items yet. Visit the Marketplace!</p>}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
