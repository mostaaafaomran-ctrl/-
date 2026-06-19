'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import Link from 'next/link';
import { Trophy, Medal } from 'lucide-react';
import { User } from '@/lib/types';

export default function LeaderboardPage() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    api.get('/user/leaderboard').then(res => setUsers(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6">
      <div className="max-w-2xl mx-auto">
        <header className="mb-10">
          <Link href="/dashboard" className="text-orange-500">← Back to Lobby</Link>
        </header>

        <h1 className="text-4xl font-bold mb-10 text-center flex items-center justify-center gap-4">
          <Trophy size={40} className="text-yellow-500" />
          Global Leaderboard
        </h1>

        <div className="bg-[#1a1a1a] rounded-2xl border border-gray-800 overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#2a2a2a] text-gray-400 text-sm">
                <th className="p-4">Rank</th>
                <th className="p-4">User</th>
                <th className="p-4 text-right">LVL</th>
                <th className="p-4 text-right">Coins</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user._id} className="border-t border-gray-800 hover:bg-[#222] transition">
                  <td className="p-4 font-bold">
                    {index === 0 ? <Medal className="text-yellow-500" /> :
                     index === 1 ? <Medal className="text-gray-400" /> :
                     index === 2 ? <Medal className="text-amber-700" /> : index + 1}
                  </td>
                  <td className="p-4 font-bold">{user.username}</td>
                  <td className="p-4 text-right text-orange-500 font-bold">{user.level}</td>
                  <td className="p-4 text-right font-mono text-yellow-500">{user.coins.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
