import React, { useState } from 'react';
import { X, Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import { authService, AuthUser } from '../lib/auth';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: AuthUser) => void;
  initialMode?: 'signin' | 'signup';
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess, initialMode = 'signin' }) => {
  const [isSignUp, setIsSignUp] = useState(initialMode === 'signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let loggedInUser: AuthUser;

      if (isSignUp) {
        // Register then immediately log in to get tokens
        await authService.register(email, password);
        loggedInUser = await authService.login(email, password);
      } else {
        loggedInUser = await authService.login(email, password);
      }
      
      onSuccess(loggedInUser);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred during authentication.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-sm bg-[#0a0a0f] border border-white/10 rounded-[2.5rem] shadow-[0_0_80px_rgba(0,0,0,0.8)] overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        
        {/* Subtle Inner Glow */}
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 via-transparent to-amber-500/5 pointer-events-none" />
        
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-colors z-20"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="px-8 pt-12 pb-10 relative z-10 flex flex-col items-center">
          
          {/* Logo / Brand Header */}
          <div className="mb-8 flex flex-col items-center">
            <div className="relative mb-5">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-600 rounded-2xl blur-md opacity-40 animate-pulse" />
              <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg border border-white/20">
                <Lock className="w-7 h-7 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-black text-white tracking-tight leading-none mb-1">EventPoa</h2>
            <span className="text-[8px] font-black uppercase tracking-[0.4em] text-amber-500">Digital Artisan</span>
          </div>

          <div className="w-full text-center mb-8">
            <h3 className="text-lg font-bold text-white/90">
              {isSignUp ? 'Request Access' : 'Secure Sign In'}
            </h3>
            <p className="text-[11px] text-white/40 font-medium tracking-wide mt-2 leading-relaxed px-4">
              {isSignUp 
                ? 'Join an exclusive circle to curate and share your legendary events.' 
                : 'Authenticate your identity to manage your event masterpieces.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="w-full space-y-4">
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/30 ml-2">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Mail className="w-[14px] h-[14px] text-white/20 group-focus-within:text-amber-400 transition-colors" />
                </div>
                <input 
                  type="email" 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  className="w-full pl-12 pr-5 py-4 bg-black/40 border border-white/5 rounded-2xl text-sm text-white placeholder-white/10 focus:outline-none focus:border-amber-500/50 focus:bg-white/5 transition-all font-medium"
                  placeholder="artisan@example.com"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/30 ml-2">Passkey</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Lock className="w-[14px] h-[14px] text-white/20 group-focus-within:text-amber-400 transition-colors" />
                </div>
                <input 
                  type="password" 
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="w-full pl-12 pr-5 py-4 bg-black/40 border border-white/5 rounded-2xl text-sm text-white placeholder-white/10 focus:outline-none focus:border-amber-500/50 focus:bg-white/5 transition-all font-medium"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/20 text-red-400 text-[11px] font-bold uppercase tracking-wider text-center">
                {error}
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full relative mt-4 py-4 rounded-2xl overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 transition-transform duration-500 group-hover:scale-105" />
              <div className="relative flex items-center justify-center gap-2 text-white font-black uppercase tracking-widest text-[11px]">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                  <>
                    {isSignUp ? 'Initialize Profile' : 'Gain Entry'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </div>
            </button>
          </form>

          <div className="w-full mt-8 pt-6 border-t border-white/5 text-center">
            <button 
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError('');
              }}
              className="group flex flex-col items-center justify-center w-full gap-1"
            >
              <span className="text-[10px] uppercase font-bold tracking-widest text-white/30 transition-colors group-hover:text-white/50">
                {isSignUp ? 'Existing Artisan?' : 'New to EventPoa?'}
              </span>
              <span className="text-xs font-black text-amber-500 tracking-wide transition-colors group-hover:text-amber-400">
                {isSignUp ? 'Sign In Here' : 'Create an Account'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
