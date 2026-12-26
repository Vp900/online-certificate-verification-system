import { Link } from 'react-router-dom';
import {
  BookOpen,
  Code2,
  Database,
  FileText,
  Globe,
  Layers,
  Lock,
  Printer,
  QrCode,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import AcademicNav, { useAcademicMeta } from '../components/AcademicNav.jsx';

const techStack = [
  { name: 'React 19.1.0', role: 'Component-based UI & state management', category: 'Frontend' },
  { name: 'Vite 6.3.4', role: 'Fast dev server & optimized production bundler', category: 'Build Tool' },
  { name: 'Tailwind CSS 3.4.17', role: 'Utility-first responsive styling & animations', category: 'Styling' },
  { name: 'React Router DOM 7.5.2', role: 'Client-side SPA routing & protected admin routes', category: 'Routing' },
  { name: 'Supabase (@supabase/supabase-js)', role: 'Authentication, PostgreSQL API & RPC functions', category: 'Backend (BaaS)' },
  { name: 'PostgreSQL + RLS', role: 'Relational database with Row Level Security', category: 'Database' },
  { name: 'qrcode.react', role: 'Dynamic QR code generation for each certificate', category: 'Feature' },
  { name: 'Lucide React & React Hot Toast', role: 'Crisp vector icons & real-time notifications', category: 'UI Polish' },
  { name: 'Vercel', role: 'Global CDN hosting with SPA rewrite rules', category: 'Deployment' },
];

const tables = [
  {
    name: 'admin_profiles',
    purpose: 'Maps authorized Supabase Auth users (1:1 with auth.users) to administrator profiles.',
    columns: 'id (uuid PK), full_name (text), email (text unique), created_at (timestamptz)',
  },
  {
    name: 'certificates',
    purpose: 'Stores all issued digital credentials with enforced ID format CERT-YYYY-NNN.',
    columns:
      'id (uuid PK), certificate_id (text unique), student_name, certificate_title, course_name, issuing_organization, issue_date (date), description, status (active | revoked), created_at, updated_at',
  },
  {
    name: 'verification_logs',
    purpose: 'Records every public verification attempt including verified, revoked, and not_found IDs.',
    columns: 'id (uuid PK), certificate_id (text), verification_status (verified | not_found | revoked), created_at',
  },
  {
    name: 'contact_messages',
    purpose: 'Stores inquiries submitted via the public Contact form for admin review.',
    columns: 'id (uuid PK), name, email, subject, message, created_at',
  },
];

export default function Documents() {
  const { meta, updateField } = useAcademicMeta();

  return (
    <div className="bg-grid-pattern py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <AcademicNav meta={meta} updateField={updateField} showMetaForm={false} />
        {/* Header */}
        <Reveal>
          <div className="rounded-3xl bg-slate-950 p-8 text-white shadow-2xl sm:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-200">
                  <BookOpen className="h-3.5 w-3.5" />
                  Technical Documentation
                </span>
                <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                  CertiVerify — System Documentation
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Complete technical reference covering architecture, technology stack, database
                  schema, security model, workflows, and deployment for the Online Certificate
                  Verification System.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn bg-white text-slate-900 hover:bg-slate-100"
                >
                  <Printer className="h-4 w-4" />
                  Print / Save PDF
                </button>
                <Link
                  to="/report"
                  className="btn border border-white/25 bg-white/10 text-white hover:bg-white/20"
                >
                  <FileText className="h-4 w-4" />
                  View Project Report
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 1. Overview */}
        <Reveal delay={60}>
          <section className="card mt-8">
            <div className="flex items-center gap-2.5 text-brand-700">
              <Globe className="h-5 w-5" />
              <h2 className="text-xl font-bold text-slate-900">1. Project Overview</h2>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              <strong>CertiVerify</strong> is a full-stack, cloud-backed{' '}
              <strong>Online Certificate Verification System</strong> designed for educational
              institutions, training academies, and organizations. It eliminates manual email
              verification and paper forgery by assigning every issued credential a unique
              alphanumeric identifier (e.g.,{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-brand-700">
                CERT-2026-001
              </code>
              ) and a scannable QR code. Employers, universities, and visitors can verify any
              certificate in under a second, while authorized administrators manage issuance,
              revocation, audit logs, and support inquiries from a protected dashboard.
            </p>
          </section>
        </Reveal>

        {/* 2. Technology Stack */}
        <Reveal delay={90}>
          <section className="card mt-6">
            <div className="flex items-center gap-2.5 text-brand-700">
              <Code2 className="h-5 w-5" />
              <h2 className="text-xl font-bold text-slate-900">2. Technology Stack</h2>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Technology</th>
                    <th className="px-4 py-3">Layer</th>
                    <th className="px-4 py-3">Purpose in CertiVerify</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {techStack.map((item) => (
                    <tr key={item.name} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-semibold text-slate-900">{item.name}</td>
                      <td className="px-4 py-3">
                        <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{item.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </Reveal>

        {/* 3. System Architecture */}
        <Reveal delay={110}>
          <section className="card mt-6">
            <div className="flex items-center gap-2.5 text-brand-700">
              <Layers className="h-5 w-5" />
              <h2 className="text-xl font-bold text-slate-900">3. System Architecture & How It Works</h2>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
                  Layer 1 · Presentation
                </p>
                <h3 className="mt-1 font-bold text-slate-900">React + Vite SPA</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Responsive UI built with Tailwind CSS, scroll-triggered reveal animations, and
                  client-side routing via React Router. Public routes and protected{' '}
                  <code>/admin/*</code> routes are separated by <code>ProtectedRoute</code>.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
                  Layer 2 · Service & API
                </p>
                <h3 className="mt-1 font-bold text-slate-900">Supabase Client & RPC</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Dedicated service modules (<code>certificateService</code>,{' '}
                  <code>verificationService</code>, <code>contactService</code>,{' '}
                  <code>dashboardService</code>) communicate securely over HTTPS with Supabase
                  PostgREST, Auth, and PostgreSQL RPC functions.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
                  Layer 3 · Data & Security
                </p>
                <h3 className="mt-1 font-bold text-slate-900">PostgreSQL + RLS</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  All tables enforce Row Level Security (RLS). Public visitors cannot read raw
                  tables or modify records; they verify credentials only via the{' '}
                  <code>verify_certificate(p_id)</code> SECURITY DEFINER function.
                </p>
              </div>
            </div>
          </section>
        </Reveal>

        {/* 4. Database Schema */}
        <Reveal delay={130}>
          <section className="card mt-6">
            <div className="flex items-center gap-2.5 text-brand-700">
              <Database className="h-5 w-5" />
              <h2 className="text-xl font-bold text-slate-900">4. Database Schema (PostgreSQL)</h2>
            </div>
            <div className="mt-4 space-y-3">
              {tables.map((t) => (
                <div
                  key={t.name}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-brand-700">
                      public.{t.name}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{t.purpose}</p>
                  <p className="mt-2 font-mono text-[11px] text-slate-500">
                    <strong>Columns:</strong> {t.columns}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* 5. Key Workflows & Features */}
        <Reveal delay={150}>
          <section className="card mt-6">
            <div className="flex items-center gap-2.5 text-brand-700">
              <Workflow className="h-5 w-5" />
              <h2 className="text-xl font-bold text-slate-900">5. Core Features & Workflows</h2>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Public Certificate Verification
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Visitors enter an ID on <code>/verify</code> or open <code>/verify/:id</code>.
                  The RPC normalizes the ID, checks status (<code>verified</code>,{' '}
                  <code>revoked</code>, or <code>not_found</code>), logs the attempt in{' '}
                  <code>verification_logs</code>, and returns only approved public fields.
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <QrCode className="h-4 w-4 text-brand-600" />
                  QR Code Generation
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Every certificate generates a live QR code pointing directly to its{' '}
                  <code>/verify/CERT-YYYY-NNN</code> URL, enabling instant mobile camera scanning.
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <Lock className="h-4 w-4 text-indigo-600" />
                  Protected Admin Workspace
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Authenticated staff access <code>/admin</code> to view live KPI metrics, issue
                  certificates with auto-generated IDs, edit or revoke credentials, inspect
                  verification history, and manage contact inbox messages.
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <Globe className="h-4 w-4 text-sky-600" />
                  Cloud Deployment (Vercel + Supabase)
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Hosted on Vercel with <code>vercel.json</code> SPA rewrites and environment
                  variables (<code>VITE_SUPABASE_URL</code>, <code>VITE_SUPABASE_ANON_KEY</code>)
                  connecting to Supabase Cloud PostgreSQL.
                </p>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
