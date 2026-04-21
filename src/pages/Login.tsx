import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Database, ShieldAlert } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');

      localStorage.setItem('token', data.token);
      localStorage.setItem('userName', data.user.username);
      localStorage.setItem('role', data.user.role);
      navigate('/');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center relative overflow-hidden font-sans">
      <div className="w-full max-w-md relative z-10 px-6">
        <div className="bg-[#101214] border border-[#00f2ff]/15 p-8 rounded-[4px] relative">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-[#00f2ff] opacity-50"></div>
          
          <div className="flex flex-col items-center mb-8">
            <div className="w-[12px] h-[12px] bg-[#00f2ff] [clip-path:polygon(50%_0%,100%_50%,50%_100%,0%_50%)] mb-4"></div>
            <h1 className="text-[14px] font-bold text-[#00f2ff] tracking-[3px] uppercase">HERBAL ERP v.1</h1>
            <p className="text-[#718096] text-[10px] mt-1 uppercase tracking-[2px] font-mono">AUTH_REQUIRED</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="bg-[#ff4e00]/10 border border-[#ff4e00] text-[#ff4e00] px-4 py-3 rounded-[2px] flex items-center text-[11px] font-mono uppercase tracking-[1px]">
                <ShieldAlert className="w-4 h-4 mr-2" />
                {error}
              </div>
            )}
            <div>
              <label className="block text-[10px] font-bold text-[#718096] uppercase tracking-[1px] mb-2 font-mono">SYS_OP_ID</label>
              <input 
                type="text" 
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#00f2ff] rounded-[2px] px-4 py-3 focus:outline-none focus:border-[#00f2ff] focus:ring-1 focus:ring-[#00f2ff] transition-colors font-mono text-[12px] placeholder:text-[#718096]"
                placeholder="Enter ID"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-[#718096] uppercase tracking-[1px] mb-2 font-mono">ACCESS_KEY</label>
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-[#050505] border border-[#00f2ff]/30 text-[#00f2ff] rounded-[2px] px-4 py-3 focus:outline-none focus:border-[#00f2ff] focus:ring-1 focus:ring-[#00f2ff] transition-colors font-mono text-[12px] placeholder:text-[#718096]"
                placeholder="••••••••"
                required
              />
            </div>
            <button 
              type="submit"
              className="w-full mt-4 bg-[#00f2ff]/10 text-[#00f2ff] border border-[#00f2ff] font-bold uppercase tracking-[2px] py-3 text-[11px] rounded-[2px] hover:bg-[#00f2ff] hover:text-[#050505] transition-all"
            >
              INITIALIZE TERMINAL
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
