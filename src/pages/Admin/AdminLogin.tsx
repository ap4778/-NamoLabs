import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from '../../lib/supabaseClient';
import { Button } from '../../components/ui/Button';
import { SectionLabel } from '../../components/ui/SectionLabel';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async () => {
    if (!email || !password) {
      setErrorMsg('Operator email and access token required.');
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password,
      });

      if (error) {
        throw error;
      }

      navigate('/admin');
    } catch (err: unknown) {
      console.error('Login error:', err);
      const message = err instanceof Error ? err.message : 'Invalid access credentials.';
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen bg-surface-ground text-canvas flex flex-col items-center justify-center p-6 font-body">
      <div className="w-full max-w-md border-2 border-ink p-10 bg-surface-card relative shadow-[8px_8px_0_0_#1A1A1A]">
        {/* Removed corner tag */}

        <div className="mb-10 border-b-2 border-neutral-300/30 pb-6">
          <SectionLabel className="mb-3 text-neutral-500">Internal Access Only</SectionLabel>
          <h1 className="font-heading font-extrabold text-3xl tracking-tight text-ink uppercase">
            Admin Console
          </h1>
          <p className="font-mono text-[11px] tracking-wider text-neutral-500 uppercase mt-2">
            Namo Labs Deep-Tech Infrastructure
          </p>
        </div>

        <AnimatePresence mode="wait">
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="mb-8 p-4 border-l-4 border-red-500 bg-red-500/10 text-red-600 font-mono text-[11px] uppercase tracking-wider leading-relaxed"
            >
              <span className="font-bold text-red-600 block mb-1 tracking-widest">⚠ Auth Failure</span>
              {errorMsg}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-6">
          <div className="group">
            <label className="font-mono text-[11px] tracking-widest uppercase text-neutral-500 block mb-2 font-bold group-focus-within:text-ink transition-colors">
              Operator Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full bg-surface-ground border-2 border-ink px-4 py-3.5 font-mono text-ink text-sm focus:outline-none focus:ring-2 focus:ring-lime focus:border-ink transition-all placeholder:text-neutral-400 placeholder:opacity-50"
              placeholder="operator@namolabs.com"
              disabled={loading}
            />
          </div>

          <div className="group">
            <label className="font-mono text-[11px] tracking-widest uppercase text-neutral-500 block mb-2 font-bold group-focus-within:text-ink transition-colors">
              Access Token / Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full bg-surface-ground border-2 border-ink px-4 py-3.5 font-mono text-ink text-sm focus:outline-none focus:ring-2 focus:ring-lime focus:border-ink transition-all placeholder:text-neutral-400 placeholder:opacity-50"
              placeholder="••••••••••••"
              disabled={loading}
            />
          </div>

          <div className="pt-4">
            <Button
              onClick={handleLogin}
              variant="lime"
              size="lg"
              className="w-full justify-center shadow-[4px_4px_0_0_#1A1A1A] hover:shadow-[2px_2px_0_0_#1A1A1A] hover:translate-x-[2px] hover:translate-y-[2px] transition-all font-bold tracking-widest"
              disabled={loading}
            >
              {loading ? 'Initializing Session...' : 'Authenticate'}
            </Button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t-2 border-neutral-300/30 flex justify-between items-center text-[10px] font-mono text-neutral-400 uppercase tracking-widest">
          <span>Node: APAC-SOUTH</span>
          <span className="text-lime flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse"></span>
            System Online
          </span>
        </div>
      </div>
    </div>
  );
}
