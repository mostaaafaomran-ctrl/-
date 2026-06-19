'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import Link from 'next/link';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/register', { username, email, password });
      login(res.data.token);
      router.push('/dashboard');
    } catch {
      alert('Registration failed');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0a] text-white">
      <form onSubmit={handleSubmit} className="p-8 bg-[#1a1a1a] rounded-lg shadow-xl w-96 border border-gray-800">
        <h1 className="text-3xl font-bold mb-6 text-orange-500">Join the World</h1>
        <div className="mb-4">
          <label className="block mb-1">Username</label>
          <input
            type="text"
            className="w-full p-2 bg-[#2a2a2a] rounded border border-gray-700 focus:outline-none focus:border-orange-500"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block mb-1">Email</label>
          <input
            type="email"
            className="w-full p-2 bg-[#2a2a2a] rounded border border-gray-700 focus:outline-none focus:border-orange-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-6">
          <label className="block mb-1">Password</label>
          <input
            type="password"
            className="w-full p-2 bg-[#2a2a2a] rounded border border-gray-700 focus:outline-none focus:border-orange-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 p-2 rounded font-bold transition">
          Create Account
        </button>
        <p className="mt-4 text-sm text-gray-400">
          Already have an account? <Link href="/login" className="text-orange-500">Login</Link>
        </p>
      </form>
    </div>
  );
}
