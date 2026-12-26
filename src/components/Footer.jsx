import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-800 bg-slate-950 text-slate-300 print:hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500 to-transparent opacity-70" />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-4">
          <Logo light />
          <p className="mt-3.5 max-w-xs text-sm leading-relaxed text-slate-400">
            Instant, tamper-proof online verification for digital certificates issued by
            universities, academies, and enterprises worldwide.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            24/7 Instant Credential Verification
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">Platform</h3>
          <div className="mt-3.5 flex flex-col gap-2.5 text-sm">
            <Link to="/" className="text-slate-400 transition hover:text-white">
              Home
            </Link>
            <Link to="/verify" className="text-slate-400 transition hover:text-white">
              Verify Certificate
            </Link>
            <Link to="/about" className="text-slate-400 transition hover:text-white">
              About
            </Link>
            <Link to="/contact" className="text-slate-400 transition hover:text-white">
              Contact Support
            </Link>
          </div>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">
            Docs &amp; Academic
          </h3>
          <div className="mt-3.5 flex flex-col gap-2.5 text-sm">
            <Link to="/documents" className="text-slate-400 transition hover:text-white">
              Technical Docs
            </Link>
            <Link to="/synopsis" className="text-slate-400 transition hover:text-white">
              Phase I: Synopsis
            </Link>
            <Link to="/report" className="text-slate-400 transition hover:text-white">
              Phase II: Project Report
            </Link>
            <Link to="/viva" className="text-slate-400 transition hover:text-white">
              PPT &amp; Viva Script
            </Link>
          </div>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">Administration</h3>
          <div className="mt-3.5 flex flex-col gap-2.5 text-sm">
            <Link
              to="/admin/login"
              className="group inline-flex w-fit items-center gap-1.5 font-medium text-indigo-300 transition hover:text-indigo-200"
            >
              Open Admin Portal
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              Try sample ID:{' '}
              <Link to="/verify/CERT-2026-001" className="font-mono text-indigo-300 hover:underline">
                CERT-2026-001
              </Link>
            </p>
            <p className="text-xs leading-relaxed text-slate-500">
              Protected by Supabase Auth &amp; PostgreSQL Row Level Security.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} CertiVerify. Online Certificate Verification System.
      </div>
    </footer>
  );
}
