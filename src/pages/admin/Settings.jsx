import { useState } from 'react';
import toast from 'react-hot-toast';
import { KeyRound, UserCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';

export default function Settings() {
  const { profile, updatePassword, updateProfile } = useAuth();
  const [fullName, setFullName] = useState(profile?.full_name ?? '');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  async function onSaveProfile(event) {
    event.preventDefault();
    if (fullName.trim().length < 2) {
      toast.error('Enter your full name.');
      return;
    }
    setSavingProfile(true);
    try {
      await updateProfile({ fullName });
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSavingProfile(false);
    }
  }

  async function onChangePassword(event) {
    event.preventDefault();
    if (password.length < 8) {
      toast.error('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirm) {
      toast.error('Passwords do not match.');
      return;
    }
    setSavingPassword(true);
    try {
      await updatePassword(password);
      setPassword('');
      setConfirm('');
      toast.success('Password updated');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSavingPassword(false);
    }
  }

  return (
    <div className="animate-fade-in-up max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your administrator profile and security credentials.
        </p>
      </div>

      <form onSubmit={onSaveProfile} className="card space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <UserCheck className="h-5 w-5 text-brand-600" />
          <h2 className="font-bold text-slate-900">Profile</h2>
        </div>
        <div>
          <label className="label">Full name</label>
          <input className="input" value={fullName} onChange={(e) => setFullName(e.target.value)} />
        </div>
        <div>
          <label className="label">Email / Account</label>
          <input className="input bg-slate-50 text-slate-500" value={profile?.email ?? ''} disabled />
        </div>
        <button type="submit" className="btn-primary" disabled={savingProfile}>
          {savingProfile ? 'Saving…' : 'Save profile'}
        </button>
      </form>

      <form onSubmit={onChangePassword} className="card space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <KeyRound className="h-5 w-5 text-brand-600" />
          <h2 className="font-bold text-slate-900">Change password</h2>
        </div>
        <div>
          <label className="label">New password</label>
          <input
            type="password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
          />
        </div>
        <div>
          <label className="label">Confirm password</label>
          <input
            type="password"
            className="input"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
          />
        </div>
        <button type="submit" className="btn-primary" disabled={savingPassword}>
          {savingPassword ? 'Updating…' : 'Update password'}
        </button>
      </form>
    </div>
  );
}
