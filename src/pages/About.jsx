import { Link } from 'react-router-dom';
import { Award, Lock, ShieldCheck, Users } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';

export default function About() {
  return (
    <div className="bg-grid-pattern py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
              About CertiVerify
            </span>
            <h1 className="mt-3 text-4xl font-extrabold text-slate-900 sm:text-5xl">
              Built for trusted digital credentials
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              CertiVerify is a modern Online Certificate Verification System. Organizations issue
              digital certificates with unique IDs such as{' '}
              <span className="font-mono font-semibold text-brand-700">CERT-2026-001</span>.
              Employers, universities, and visitors can confirm authenticity instantly — without
              waiting on email replies or risking forged paper copies.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Users,
              title: 'For Public Visitors',
              text: 'Enter a Certificate ID or scan a QR code. Receive verified, revoked, or not found along with approved holder and course details.',
            },
            {
              icon: Award,
              title: 'For Administrators',
              text: 'Sign in securely to issue new certificates, generate QR codes, update or revoke credentials, and monitor verification history.',
            },
            {
              icon: Lock,
              title: 'Security Model',
              text: 'Public visitors never gain write access or see unpublished internal fields. Admin actions are strictly restricted to authenticated staff.',
            },
          ].map((item, idx) => (
            <Reveal key={item.title} delay={idx * 100}>
              <section className="card-hover h-full">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <item.icon className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-lg font-bold text-slate-900">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.text}</p>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-slate-900 p-8 text-white shadow-xl sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Want to test a verification right now?</h3>
                <p className="mt-1 text-sm text-slate-300">
                  Try checking a live sample certificate on our public verification portal.
                </p>
              </div>
            </div>
            <Link to="/verify/CERT-2026-001" className="btn-primary shrink-0">
              Try Sample Lookup
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
