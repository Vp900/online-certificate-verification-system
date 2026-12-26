import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  FileCheck2,
  Globe,
  Lock,
  QrCode,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import Reveal from '../components/Reveal.jsx';

const SAMPLE_IDS = ['CERT-2026-001', 'CERT-2026-002', 'CERT-2026-003'];

export default function Home() {
  const [certificateId, setCertificateId] = useState('');
  const navigate = useNavigate();

  function onVerify(event) {
    event.preventDefault();
    const id = certificateId.trim();
    if (!id) return;
    navigate(`/verify/${encodeURIComponent(id)}`);
  }

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-indigo-500/25 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-indigo-300" />
              Trusted Digital Credential Registry
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Verify certificates in{' '}
              <span className="bg-gradient-to-r from-indigo-300 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
                seconds
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Enter a unique Certificate ID or scan a QR code to confirm authenticity, holder
              details, and live status — verified, revoked, or not found.
            </p>

            <form
              onSubmit={onVerify}
              className="mt-8 flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-xl sm:flex-row"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  className="w-full rounded-xl bg-white px-4 py-3 pl-10 font-mono text-sm text-slate-900 outline-none placeholder:font-sans placeholder:text-slate-400 focus:ring-2 focus:ring-brand-400"
                  placeholder="Enter Certificate ID (e.g. CERT-2026-001)"
                  value={certificateId}
                  onChange={(e) => setCertificateId(e.target.value)}
                  aria-label="Certificate ID"
                />
              </div>
              <button
                type="submit"
                className="btn bg-gradient-to-r from-brand-500 to-indigo-500 px-6 py-3 text-white shadow-glow hover:from-brand-400 hover:to-indigo-400"
              >
                Verify Now
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>Quick try:</span>
              {SAMPLE_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => navigate(`/verify/${encodeURIComponent(id)}`)}
                  className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-indigo-200 transition hover:border-indigo-400/50 hover:bg-white/15 hover:text-white"
                >
                  {id}
                </button>
              ))}
            </div>
          </div>

          {/* Floating Credential Preview */}
          <div className="md:col-span-5">
            <div className="animate-float-slow relative rounded-3xl border border-white/15 bg-gradient-to-br from-white/15 to-white/5 p-6 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-300">Live Verification</p>
                    <p className="font-mono text-sm font-bold text-white">CERT-2026-001</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300 ring-1 ring-emerald-400/30">
                  VERIFIED
                </span>
              </div>

              <div className="mt-5 space-y-3 text-sm">
                <div className="rounded-xl bg-white/5 p-3">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">Holder</p>
                  <p className="mt-0.5 font-semibold text-white">Aarav Sharma</p>
                </div>
                <div className="rounded-xl bg-white/5 p-3">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">Credential</p>
                  <p className="mt-0.5 font-semibold text-white">
                    Certified Full-Stack Web Developer
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2.5 text-center text-[11px] font-bold">
                <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/15 py-2.5 text-emerald-300">
                  VERIFIED
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 py-2.5 text-slate-300">
                  NOT FOUND
                </div>
                <div className="rounded-xl border border-rose-400/25 bg-rose-500/15 py-2.5 text-rose-300">
                  REVOKED
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4">
          {[
            { icon: Clock, label: 'Instant Lookup', value: '< 1 Second' },
            { icon: QrCode, label: 'QR Verification', value: 'Built-in' },
            { icon: Lock, label: 'Admin Security', value: 'Role Protected' },
            { icon: Globe, label: 'Availability', value: '24/7 Online' },
          ].map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 70}>
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <stat.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{stat.value}</p>
                  <p className="text-xs text-slate-500">{stat.label}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-grid-pattern py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
                Simple Process
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                How verification works
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-slate-500">
                Three effortless steps to confirm any credential without emailing or calling the
                issuing organization.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                icon: Search,
                title: 'Enter Certificate ID',
                text: 'Type the unique ID printed on the certificate or scan its embedded QR code.',
                tone: 'from-brand-500 to-indigo-600',
              },
              {
                step: '02',
                icon: ShieldCheck,
                title: 'Instant Registry Check',
                text: 'CertiVerify validates the record in real time and logs the verification attempt.',
                tone: 'from-sky-500 to-blue-600',
              },
              {
                step: '03',
                icon: BadgeCheck,
                title: 'View Official Result',
                text: 'Inspect holder name, course, issuer, issue date, and active or revoked status.',
                tone: 'from-emerald-500 to-teal-600',
              },
            ].map((item, idx) => (
              <Reveal key={item.step} delay={idx * 110}>
                <div className="card-hover relative h-full overflow-hidden">
                  <span className="absolute right-5 top-4 font-display text-4xl font-extrabold text-slate-100">
                    {item.step}
                  </span>
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.tone} text-white shadow-md`}
                  >
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="text-center">
              <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
                Capabilities
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Built for institutions & employers
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Lock,
                title: 'Admin-Only Issuance',
                text: 'Only authorized administrators can create, edit, revoke, or delete certificates.',
              },
              {
                icon: QrCode,
                title: 'QR Code Ready',
                text: 'Every issued certificate generates a scannable QR code linked to its live verify URL.',
              },
              {
                icon: FileCheck2,
                title: 'Revocation Control',
                text: 'Instantly revoke or reactivate credentials if a certificate is reissued or compromised.',
              },
              {
                icon: CheckCircle2,
                title: 'Audit Trail',
                text: 'Every public verification attempt is recorded with timestamp and lookup outcome.',
              },
              {
                icon: ShieldCheck,
                title: 'Clean Public Output',
                text: 'Public visitors see only verified credential details — never internal admin data.',
              },
              {
                icon: Sparkles,
                title: 'Responsive Everywhere',
                text: 'Designed for mobile, tablet, and desktop so recruiters can verify on the go.',
              },
            ].map((feat, idx) => (
              <Reveal key={feat.title} delay={idx * 70}>
                <div className="card-hover h-full">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <feat.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900">{feat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{feat.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal direction="scale">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-indigo-700 to-slate-900 p-8 text-white shadow-2xl sm:p-12">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="relative grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-8">
                <h2 className="text-2xl font-extrabold sm:text-3xl">
                  Ready to verify a credential or manage your registry?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-indigo-100 sm:text-base">
                  Check any certificate publicly in seconds, or sign in to the administrator portal
                  to issue and manage official certificates.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
                <Link
                  to="/verify"
                  className="btn bg-white text-brand-700 shadow-lg hover:bg-indigo-50"
                >
                  Verify Certificate
                </Link>
                <Link
                  to="/contact"
                  className="btn border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
