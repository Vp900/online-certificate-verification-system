import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusCircle,
  Files,
  History,
  Mail,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Logo from '../components/Logo.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { isSupabaseConfigured } from '../lib/supabaseClient.js';

const nav = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/certificates/new', label: 'Add Certificate', icon: PlusCircle },
  { to: '/admin/certificates', label: 'Manage Certificates', icon: Files },
  { to: '/admin/history', label: 'Verification History', icon: History },
  { to: '/admin/messages', label: 'Contact Messages', icon: Mail },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const { profile, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  async function handleLogout() {
    await logout();
    toast.success('Signed out');
    navigate('/admin/login');
  }

  const sidebar = (
    <div className="flex h-full flex-col bg-slate-950 text-slate-200">
      <div className="border-b border-slate-800/90 px-5 py-5">
        <Logo to="/admin" light />
        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/70 p-3">
          <p className="truncate text-xs font-semibold text-white">
            {profile?.full_name || 'Administrator'}
          </p>
          <p className="mt-0.5 truncate text-[11px] text-slate-400">{profile?.email}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1.5 p-3.5">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white shadow-md shadow-brand-600/25'
                  : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`
            }
          >
            <item.icon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-1.5 border-t border-slate-800/90 p-3.5">
        <Link
          to="/"
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-400 transition hover:bg-slate-900 hover:text-white"
        >
          <ExternalLink className="h-4 w-4" />
          View Public Site
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-rose-300 transition hover:bg-rose-500/10 hover:text-rose-200"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 md:grid md:grid-cols-[270px_1fr]">
      <aside className="hidden border-r border-slate-800 md:sticky md:top-0 md:block md:h-screen">
        {sidebar}
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-label="Close sidebar"
          />
          <aside className="relative z-10 h-full w-72 shadow-2xl">{sidebar}</aside>
        </div>
      )}

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/80 bg-white/85 px-4 py-3.5 backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 md:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <p className="text-sm font-semibold text-slate-800">Administrator Workspace</p>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                isSupabaseConfigured
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                  : 'bg-brand-50 text-brand-700 ring-1 ring-brand-200'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isSupabaseConfigured ? 'bg-emerald-500' : 'bg-brand-500'
                }`}
              />
              {isSupabaseConfigured ? 'Supabase Live' : 'Local Mode'}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
