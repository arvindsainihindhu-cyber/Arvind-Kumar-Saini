
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Lock, User, ArrowRight, AlertCircle, Terminal } from 'lucide-react';
import { useAuth } from '../App';

const AdminLogin: React.FC = () => {
  const { adminLogin } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const success = await adminLogin(username, password);
    if (success) {
      navigate('/admin');
    } else {
      setError('Access Denied. Invalid administrative credentials.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-slate-800 rounded-[3rem] p-12 border border-slate-700 shadow-2xl">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-orange-600 text-white rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-orange-900/20">
            <ShieldCheck size={40} />
          </div>
          <h1 className="text-3xl font-black text-white mb-2">CSC OS Login</h1>
          <p className="text-slate-400 font-medium">Restricted Administrative Gateway</p>
        </div>

        {error && (
          <div className="bg-red-900/20 text-red-400 p-4 rounded-2xl mb-8 flex items-start gap-3 border border-red-900/50">
            <AlertCircle size={20} className="shrink-0" />
            <p className="text-xs font-bold leading-relaxed">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-2">Master Username</label>
            <div className="relative">
              <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <input 
                required
                className="w-full pl-14 pr-6 py-5 rounded-2xl bg-slate-900 border-none outline-none font-bold text-white focus:ring-2 focus:ring-orange-600 transition-all"
                placeholder="Staff ID"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-2">Access Key</label>
            <div className="relative">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <input 
                required
                type="password"
                className="w-full pl-14 pr-6 py-5 rounded-2xl bg-slate-900 border-none outline-none font-bold text-white focus:ring-2 focus:ring-orange-600 transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button 
            disabled={loading}
            type="submit" 
            className="w-full bg-orange-600 text-white py-6 rounded-2xl font-black shadow-xl hover:bg-orange-500 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {loading ? 'Validating...' : 'Unlock Console'}
            {!loading && <Terminal size={20} />}
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-slate-700 text-center">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Secured by Vthori eMitra OS v5.2</p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
