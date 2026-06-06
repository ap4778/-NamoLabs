import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from '../../lib/supabaseClient';
import { Button } from '../../components/ui/Button';
import { SectionLabel } from '../../components/ui/SectionLabel';

export default function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleChangePassword = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setErrorMsg('All password fields are required.');
      return;
    }

    if (newPassword.length < 6) {
      setErrorMsg('New password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMsg('New password and password confirmation do not match.');
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (error) throw error;

      setSuccessMsg('Operator credentials updated successfully.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: unknown) {
      console.error('Password change error:', err);
      const message = err instanceof Error ? err.message : 'Failed to update system access token.';
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleChangePassword();
    }
  };

  return (
    <div className="w-full max-w-xl border-2 border-ink p-10 bg-surface-card relative shadow-[8px_8px_0_0_#1A1A1A] font-body">
      {/* Removed corner tag */}

      <div className="mb-10 border-b-2 border-neutral-300/30 pb-6">
        <SectionLabel className="mb-3 text-neutral-500">Security Operations</SectionLabel>
        <h2 className="font-heading font-extrabold text-3xl tracking-tight text-ink uppercase">
          Change Credentials
        </h2>
        <p className="font-mono text-[11px] tracking-wider text-neutral-500 uppercase mt-2">
          Update admin access tokens for this workstation.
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
            <span className="font-bold text-red-600 block mb-1 tracking-widest">⚠ Security Warning</span>
            {errorMsg}
          </motion.div>
        )}

        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="mb-8 p-4 border-l-4 border-lime bg-lime/10 text-lime font-mono text-[11px] uppercase tracking-wider leading-relaxed"
          >
            <span className="font-bold text-lime block mb-1 tracking-widest">✓ Update Confirmed</span>
            {successMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-6">
        <div className="group">
          <label className="font-mono text-[11px] tracking-widest uppercase text-neutral-500 block mb-2 font-bold group-focus-within:text-ink transition-colors">
            Current Password
          </label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full bg-surface-ground border-2 border-ink px-4 py-3.5 font-mono text-ink text-sm focus:outline-none focus:ring-2 focus:ring-lime focus:border-ink transition-all placeholder:text-neutral-400 placeholder:opacity-50"
            placeholder="••••••••••••"
            disabled={loading}
          />
        </div>

        <div className="group">
          <label className="font-mono text-[11px] tracking-widest uppercase text-neutral-500 block mb-2 font-bold group-focus-within:text-ink transition-colors">
            New Password
          </label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full bg-surface-ground border-2 border-ink px-4 py-3.5 font-mono text-ink text-sm focus:outline-none focus:ring-2 focus:ring-lime focus:border-ink transition-all placeholder:text-neutral-400 placeholder:opacity-50"
            placeholder="••••••••••••"
            disabled={loading}
          />
        </div>

        <div className="group">
          <label className="font-mono text-[11px] tracking-widest uppercase text-neutral-500 block mb-2 font-bold group-focus-within:text-ink transition-colors">
            Confirm New Password
          </label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full bg-surface-ground border-2 border-ink px-4 py-3.5 font-mono text-ink text-sm focus:outline-none focus:ring-2 focus:ring-lime focus:border-ink transition-all placeholder:text-neutral-400 placeholder:opacity-50"
            placeholder="••••••••••••"
            disabled={loading}
          />
        </div>

        <div className="pt-4">
          <Button
            onClick={handleChangePassword}
            variant="lime"
            size="lg"
            className="w-full justify-center shadow-[4px_4px_0_0_#1A1A1A] hover:shadow-[2px_2px_0_0_#1A1A1A] hover:translate-x-[2px] hover:translate-y-[2px] transition-all font-bold tracking-widest"
            disabled={loading}
          >
            {loading ? 'Updating Credentials...' : 'Confirm Token Reset'}
          </Button>
        </div>
      </div>
    </div>
  );
}
