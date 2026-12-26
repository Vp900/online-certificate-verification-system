import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  CheckCircle2,
  FileText,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import Reveal from '../components/Reveal.jsx';

export default function Report() {
  return (
    <div className="bg-grid-pattern py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Report Cover Header */}
        <Reveal>
          <div className="card border-t-4 border-t-brand-600 p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
                  <FileText className="h-3.5 w-3.5" />
                  Academic & Technical Project Report
                </span>
                <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                  CertiVerify: Online Certificate Verification System
                </h1>
                <p className="mt-2 text-sm text-slate-500">
                  A Cloud-Backed Web Application for Tamper-Proof Digital Credential Verification
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-primary"
                >
                  <Printer className="h-4 w-4" />
                  Print / Save PDF
                </button>
                <Link to="/documents" className="btn-secondary">
                  <BookOpen className="h-4 w-4" />
                  Tech Docs
                </Link>
              </div>
            </div>

            <div className="mt-6 grid gap-3 rounded-2xl bg-slate-50 p-4 text-xs sm:grid-cols-3">
              <div>
                <p className="font-bold uppercase tracking-wider text-slate-400">Frontend Stack</p>
                <p className="mt-1 font-semibold text-slate-800">React 19, Vite, Tailwind CSS</p>
              </div>
              <div>
                <p className="font-bold uppercase tracking-wider text-slate-400">Backend & DB</p>
                <p className="mt-1 font-semibold text-slate-800">Supabase Auth & PostgreSQL</p>
              </div>
              <div>
                <p className="font-bold uppercase tracking-wider text-slate-400">Hosting</p>
                <p className="mt-1 font-semibold text-slate-800">Vercel Cloud Platform</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Report Body */}
        <div className="mt-6 space-y-6">
          <ReportSection title="Abstract">
            <p>
              Digital and academic certificates are frequently subjected to manual verification
              delays and document forgery. <strong>CertiVerify</strong> is an Online Certificate
              Verification System developed using React, Vite, Tailwind CSS, and Supabase
              (PostgreSQL + Authentication) to solve this challenge. Each issued certificate is
              assigned a unique formatted identifier (<code>CERT-YYYY-NNN</code>) and a scannable QR
              code. Public users—such as employers and universities—can verify authenticity
              instantly, while authorized administrators manage issuance, revocation, audit logs,
              and contact inquiries through a secure role-protected dashboard.
            </p>
          </ReportSection>

          <ReportSection title="1. Introduction & Problem Statement">
            <p>
              Traditional certificate verification relies on physical stamps, scanned PDFs, or manual
              email confirmation from the issuing organization. This process is slow, error-prone,
              and vulnerable to tampering. CertiVerify replaces manual checks with a centralized,
              publicly queryable verification registry where every lookup is instantaneous,
              read-only for the public, and logged for auditability.
            </p>
          </ReportSection>

          <ReportSection title="2. Objectives & Scope">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Provide instant public certificate verification by unique Certificate ID or QR code.</li>
              <li>Clearly distinguish between <strong>Verified (Active)</strong>, <strong>Revoked</strong>, and <strong>Not Found</strong> credentials.</li>
              <li>Restrict certificate creation, editing, revocation, and deletion strictly to authenticated administrators.</li>
              <li>Maintain an automatic audit trail of all public verification attempts in PostgreSQL.</li>
              <li>Deliver a responsive, accessible UI across mobile, tablet, and desktop devices.</li>
            </ul>
          </ReportSection>

          <ReportSection title="3. System Requirements">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4">
                <h3 className="font-bold text-slate-900">Software Requirements</h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-600">
                  <li>Frontend: React 19.1, Vite 6.3, Tailwind CSS 3.4, React Router 7.5</li>
                  <li>Backend/DB: Supabase (PostgreSQL 15+ with Row Level Security)</li>
                  <li>Libraries: @supabase/supabase-js, qrcode.react, lucide-react</li>
                  <li>Browser: Any modern browser (Chrome, Edge, Safari, Firefox)</li>
                </ul>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <h3 className="font-bold text-slate-900">Hardware / Cloud Requirements</h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-600">
                  <li>Client: Any smartphone, tablet, or PC with internet access</li>
                  <li>Hosting: Vercel Global Edge Network (HTTPS enabled)</li>
                  <li>Database Cloud: Supabase Managed PostgreSQL Instance</li>
                </ul>
              </div>
            </div>
          </ReportSection>

          <ReportSection title="4. System Design & Security Architecture">
            <p>
              The database schema consists of four core tables: <code>admin_profiles</code>,{' '}
              <code>certificates</code>, <code>verification_logs</code>, and{' '}
              <code>contact_messages</code>. Security is enforced at the database level using
              PostgreSQL <strong>Row Level Security (RLS)</strong>. Anonymous users cannot read
              internal tables directly; instead, public verification invokes the{' '}
              <code>verify_certificate(p_id)</code> RPC function, which returns only approved
              public fields and records the lookup outcome.
            </p>
          </ReportSection>

          <ReportSection title="5. Functional Testing Summary">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 font-bold uppercase text-slate-500">
                  <tr>
                    <th className="px-3 py-2.5">Test Case</th>
                    <th className="px-3 py-2.5">Module</th>
                    <th className="px-3 py-2.5">Expected Outcome</th>
                    <th className="px-3 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    ['Valid Certificate ID lookup', 'Public Verify', 'Displays VERIFIED status & QR code', 'Passed'],
                    ['Revoked Certificate ID lookup', 'Public Verify', 'Displays CERTIFICATE REVOKED warning', 'Passed'],
                    ['Invalid / Unknown ID lookup', 'Public Verify', 'Displays NOT FOUND & logs attempt', 'Passed'],
                    ['Admin Authentication', 'Admin Login', 'Validates Auth + admin_profiles row', 'Passed'],
                    ['Certificate CRUD & Revocation', 'Admin Registry', 'Creates, edits, revokes & deletes records', 'Passed'],
                    ['Public Contact Submission', 'Contact Form', 'Saves inquiry to contact_messages table', 'Passed'],
                    ['Production Vite Build', 'Build Pipeline', 'Compiles cleanly with zero errors', 'Passed'],
                  ].map(([tc, mod, exp, st]) => (
                    <tr key={tc}>
                      <td className="px-3 py-2.5 font-semibold text-slate-800">{tc}</td>
                      <td className="px-3 py-2.5 text-slate-600">{mod}</td>
                      <td className="px-3 py-2.5 text-slate-600">{exp}</td>
                      <td className="px-3 py-2.5">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" />
                          {st}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ReportSection>

          <ReportSection title="6. Future Enhancements">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Downloadable, digitally signed PDF certificate generation for students.</li>
              <li>Bulk CSV/Excel import for issuing hundreds of certificates in one batch.</li>
              <li>Automated email notifications to recipients upon certificate issuance.</li>
              <li>Optional blockchain hash anchoring for decentralized immutable proof.</li>
            </ul>
          </ReportSection>

          <ReportSection title="7. Conclusion">
            <p>
              CertiVerify successfully demonstrates how modern web technologies and serverless
              PostgreSQL (Supabase) can replace slow, forgeable paper verification with a fast,
              secure, and globally accessible digital credential registry.
            </p>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-brand-50 p-3 text-xs font-semibold text-brand-700">
              <Award className="h-4 w-4 shrink-0" />
              Live System Ready: Verified Public Lookup, QR Code Integration & Role-Protected Admin Portal.
            </div>
          </ReportSection>
        </div>
      </div>
    </div>
  );
}

function ReportSection({ title, children }) {
  return (
    <Reveal>
      <section className="card">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <ShieldCheck className="h-5 w-5 text-brand-600" />
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        </div>
        <div className="mt-3 space-y-3 text-sm leading-7 text-slate-600">{children}</div>
      </section>
    </Reveal>
  );
}
