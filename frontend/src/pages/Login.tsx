import { useState } from 'react';
import { useStore } from '../store/useStore';
import client from '../api/client';
import { ShieldCheckIcon } from '@heroicons/react/24/solid';

export default function Login() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setToken, setUser } = useStore();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const formData = new URLSearchParams();
      formData.append('username', username);
      formData.append('password', password);

      const res = await client.post('/auth/login', formData);
      setToken(res.data.access_token);
      
      const meRes = await client.get('/auth/me', {
        headers: { Authorization: `Bearer ${res.data.access_token}` }
      });
      setUser(meRes.data);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-slate flex items-center justify-center p-4 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
      <div className="max-w-md w-full bg-surface p-8 rounded-xl border border-gray-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-amber-alert"></div>
        
        <div className="flex justify-center mb-8">
          <div className="bg-amber-alert/10 p-4 rounded-full border border-amber-alert/30">
            <ShieldCheckIcon className="h-12 w-12 text-amber-alert" />
          </div>
        </div>
        
        <h2 className="text-center text-3xl font-display font-bold text-white mb-2 uppercase tracking-wide">
          Authentication
        </h2>
        <p className="text-center text-gray-400 mb-8 text-sm">
          Authorized personnel only. Enter credentials to access safety systems.
        </p>

        {error && (
          <div className="bg-red-alert/10 border border-red-alert text-red-alert px-4 py-3 rounded mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Operator ID</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-dark-slate border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-amber-alert focus:ring-1 focus:ring-amber-alert transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">Access Code</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-dark-slate border border-gray-700 rounded px-4 py-3 text-white focus:outline-none focus:border-amber-alert focus:ring-1 focus:ring-amber-alert transition-colors"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-alert hover:bg-yellow-500 text-gray-900 font-bold py-3 px-4 rounded transition-colors uppercase tracking-widest text-sm"
          >
            {loading ? 'Authenticating...' : 'Initialize Access'}
          </button>
        </form>
      </div>
    </div>
  );
}
