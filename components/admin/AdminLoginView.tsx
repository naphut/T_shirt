
import React, { useState } from 'react';

interface Props {
  onLogin: (credentials: { email: string; password: string }) => void;
  onCancel: () => void;
}

const AdminLoginView: React.FC<Props> = ({ onLogin, onCancel }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({ email, password });
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative AI Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/5 rounded-full blur-[120px]"></div>
        {/* Animated grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 p-10 md:p-14 rounded-[4rem] shadow-2xl relative z-10 animate-in zoom-in duration-700 ring-1 ring-white/5">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="w-24 h-24 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center text-white text-4xl shadow-[0_20px_50px_rgba(79,70,229,0.3)] mb-10 rotate-3 transition-transform hover:rotate-0 duration-500">
             <i className="fa-solid fa-terminal"></i>
          </div>
          <h1 className="text-4xl font-black italic tracking-tighter uppercase text-white mb-3">Master OS Admin</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.6em] text-slate-500">Security Clearance Required</p>
        </div>

        <form 
          className="space-y-8"
          onSubmit={handleSubmit}
        >
          <div className="space-y-6">
             <div className="space-y-3">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Terminal Identifier (Email)</label>
                <div className="relative group">
                   <i className="fa-solid fa-user absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-indigo-400 transition-colors"></i>
                   <input 
                     type="email" 
                     autoFocus
                     required
                     className="w-full bg-slate-950 border-2 border-slate-800 rounded-3xl px-14 py-5 text-white font-bold outline-none focus:border-indigo-600 focus:shadow-[0_0_30px_rgba(79,70,229,0.1)] transition-all placeholder:text-slate-700" 
                     placeholder="admin@master.com"
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                   />
                </div>
             </div>

             <div className="space-y-3">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 ml-4">Access Credentials (Password)</label>
                <div className="relative group">
                   <i className="fa-solid fa-lock absolute left-6 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-indigo-400 transition-colors"></i>
                   <input 
                     type="password" 
                     required
                     className="w-full bg-slate-950 border-2 border-slate-800 rounded-3xl px-14 py-5 text-white font-bold outline-none focus:border-indigo-600 focus:shadow-[0_0_30px_rgba(79,70,229,0.1)] transition-all placeholder:text-slate-700" 
                     placeholder="••••••••"
                     value={password}
                     onChange={(e) => setPassword(e.target.value)}
                   />
                </div>
             </div>
          </div>

          <div className="flex flex-col gap-5 pt-4">
            <button 
              type="submit"
              className="w-full bg-indigo-600 text-white py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.4em] shadow-xl shadow-indigo-600/20 hover:bg-indigo-500 hover:scale-[1.02] active:scale-95 transition-all group"
            >
              Authorize Session
              <i className="fa-solid fa-arrow-right ml-4 group-hover:translate-x-2 transition-transform"></i>
            </button>
            <button 
              type="button"
              onClick={onCancel}
              className="w-full py-2 text-[10px] font-black uppercase tracking-widest text-slate-600 hover:text-white transition-colors"
            >
              Abort & Return to Storefront
            </button>
          </div>
        </form>

        <div className="mt-16 text-center">
           <div className="inline-flex items-center gap-3 px-6 py-2 bg-slate-950 border border-slate-800 rounded-full text-[9px] font-black uppercase tracking-widest text-slate-500 italic">
             <i className="fa-solid fa-shield-halved text-indigo-500"></i>
             Neural Encryption Active
           </div>
        </div>
      </div>
      
      <div className="mt-12 flex flex-col items-center gap-2 opacity-30 group cursor-default">
        <div className="text-[10px] font-black uppercase tracking-widest text-slate-700 italic">
          Debug Access Protocol: admin@master.com // admin123
        </div>
        <div className="w-1 h-1 bg-slate-700 rounded-full animate-ping"></div>
      </div>
    </div>
  );
};

export default AdminLoginView;
