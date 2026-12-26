import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-800 bg-slate-950 text-slate-300 print:hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500 to-transparent opacity-70" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            Instant, tamper-proof online verification for digital certificates issued by
            universities, academies, and enterprises worldwide.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            24/7 Instant Credential Verification
          </div>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">Platform</h3>
          <div className="mt-4 flex flex-col gap-2.5 text-sm">
            <Link to="/" className="text-slate-400 transition hover:text-white">
              Home
            </Link>
            <Link to="/verify" className="text-slate-400 transition hover:text-white">
              Verify a certificate
            </Link>
            <Link to="/about" className="text-slate-400 transition hover:text-white">
              About CertiVerify
            </Link>
            <Link to="/contact" className="text-slate-400 transition hover:text-white">
              Contact support
            </Link>
            <Link to="/documents" className="text-slate-400 transition hover:text-white">
              Documentation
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

        <div className="md:col-span-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">Administration</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm">
            <Link
              to="/admin/login"
              className="group inline-flex w-fit items-center gap-1.5 font-medium text-indigo-300 transition hover:text-indigo-200"
            >
              Open Admin Portal
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              Try verifying a sample ID like{' '}
              <Link to="/verify/CERT-2026-001" className="font-mono text-indigo-300 hover:underline">
                CERT-2026-001
              </Link>{' '}
              on the public verification page.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} CertiVerify. Online Certificate Verification System.
      </div>
    </footer>
  );
}
