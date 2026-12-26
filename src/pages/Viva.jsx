import { Mic, Presentation, Video } from 'lucide-react';
import AcademicNav, { useAcademicMeta } from '../components/AcademicNav.jsx';
import Reveal from '../components/Reveal.jsx';

const slides = [
  {
    no: 'Slide 1',
    title: 'Title Slide',
    points: [
      'Project Title: Online Certificate Verification System (CertiVerify)',
      'Program: Bachelor of Computer Application (BCA) — DCA3202',
      'Manipal University Jaipur (CDOE) · Student Name, Reg. No. & Guide Name',
    ],
  },
  {
    no: 'Slide 2',
    title: 'Introduction & Problem Statement',
    points: [
      'Traditional paper & PDF certificates are easy to forge and slow to verify manually.',
      'Employers and universities face delays waiting for email/phone confirmation.',
      'Need for an instant, tamper-proof, 24/7 online credential registry.',
    ],
  },
  {
    no: 'Slide 3',
    title: 'Objectives',
    points: [
      'Instant public verification via Certificate ID (CERT-YYYY-NNN) or QR Code.',
      'Role-protected Admin Workspace for issuing, editing, and revoking credentials.',
      'Automated audit logging of all verification attempts in PostgreSQL.',
    ],
  },
  {
    no: 'Slide 4',
    title: 'Technology Stack',
    points: [
      'Frontend: React 19, Vite 6, Tailwind CSS 3, React Router 7',
      'Backend & DB: Supabase (Managed PostgreSQL, Auth, Row Level Security, RPC)',
      'Libraries & Hosting: qrcode.react, Lucide Icons, Vercel Global Edge CDN',
    ],
  },
  {
    no: 'Slide 5',
    title: 'System Design & Database Schema',
    points: [
      '4 PostgreSQL tables: admin_profiles, certificates, verification_logs, contact_messages.',
      'SECURITY DEFINER RPC verify_certificate(p_id) returns only approved public fields.',
      'Row Level Security (RLS) prevents anonymous table reads or unauthorized writes.',
    ],
  },
  {
    no: 'Slide 6',
    title: 'Implementation & Live Demo Flow',
    points: [
      'Public Portal: Home, Verify (/verify/:id), About, Contact, Docs & Report.',
      'Admin Portal: Dashboard KPIs, Add/Manage Certificates, QR Preview, Logs & Inbox.',
      'Live URL: https://online-certificate-verification-sys.vercel.app/',
    ],
  },
  {
    no: 'Slide 7',
    title: 'Testing & Results',
    points: [
      'Verified (Active), Revoked, and Not Found test cases validated end-to-end.',
      'Admin authentication and RLS authorization verified.',
      'Responsive UI tested across mobile, tablet, and desktop screens.',
    ],
  },
  {
    no: 'Slide 8',
    title: 'Conclusion & Future Scope',
    points: [
      'Delivers sub-second, zero-cost-infrastructure verification for institutions.',
      'Future scope: Bulk CSV import, PDF certificate export, and email notifications.',
    ],
  },
];

const reflectionQA = [
  {
    q: '1. Can you explain how your project solves a real-world problem in a simple way?',
    a: `My project, CertiVerify (Online Certificate Verification System), solves the problem of fake certificates and slow manual verification. Normally, when a student applies for a job or higher studies, the employer has to email or call the university to check if the certificate is genuine, which takes days. With CertiVerify, every certificate gets a unique ID like CERT-2026-001 and a QR code. Anyone can scan the QR code or enter the ID on our website and immediately see whether the certificate is Verified, Revoked, or Not Found — in less than one second.`,
  },
  {
    q: '2. What were your main objectives while developing this project?',
    a: `My main objectives were: first, to build a fast, mobile-friendly public portal where employers can verify certificates without needing an account; second, to build a secure admin dashboard where only authorized staff can issue, edit, or revoke certificates; third, to generate dynamic QR codes for every certificate; and fourth, to maintain an automatic audit log of every verification attempt in a PostgreSQL database.`,
  },
  {
    q: '3. Which software tools or platforms did you use and why?',
    a: `For the frontend, I used React 19 with Vite and Tailwind CSS because they allow fast development, clean component architecture, and responsive design across all devices. For the backend and database, I used Supabase with PostgreSQL, Authentication, and Row Level Security (RLS) so that public users can never alter database records. I used qrcode.react for generating QR codes, GitHub for version control, and Vercel for live cloud hosting.`,
  },
  {
    q: '4. What difficulties did you face during the project and how did you overcome them?',
    a: `One key challenge was securing the database so public visitors can verify a certificate without exposing private admin tables or internal data. I solved this by implementing PostgreSQL Row Level Security and creating a SECURITY DEFINER RPC function (verify_certificate) that only returns approved public fields while logging each attempt. Another challenge was configuring client-side SPA routing on Vercel and linking Supabase Auth users with admin_profiles, which I resolved using vercel.json rewrite rules and a profile verification check in AuthContext.`,
  },
];

export default function Viva() {
  const { meta, updateField } = useAcademicMeta();

  return (
    <div className="bg-grid-pattern py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <AcademicNav meta={meta} updateField={updateField} showMetaForm={false} />

        {/* Header */}
        <Reveal>
          <div className="rounded-3xl bg-slate-950 p-8 text-white shadow-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-200">
              <Mic className="h-3.5 w-3.5" />
              Presentation &amp; Viva-Voce Guide
            </span>
            <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              PPT Outline &amp; Reflection Video Script
            </h1>
            <p className="mt-2 text-sm text-slate-300">
              Ready-to-use slide structure (MUJ Section 2.2.1.15) and spoken answers for the
              mandatory LMS Project Reflection Video (Annexure-4, max 10 minutes).
            </p>
          </div>
        </Reveal>

        {/* PPT Slide Outline */}
        <Reveal delay={60}>
          <section className="card mt-8">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
              <Presentation className="h-5 w-5 text-brand-600" />
              <h2 className="text-xl font-bold text-slate-900">
                1. PowerPoint Presentation Slide Outline (8 Slides)
              </h2>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {slides.map((s) => (
                <div
                  key={s.no}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4"
                >
                  <span className="font-mono text-xs font-bold text-brand-600">{s.no}</span>
                  <h3 className="mt-0.5 font-bold text-slate-900">{s.title}</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-600">
                    {s.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Annexure-4 Reflection Video Script */}
        <Reveal delay={100}>
          <section className="card mt-8">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
              <Video className="h-5 w-5 text-emerald-600" />
              <h2 className="text-xl font-bold text-slate-900">
                2. Annexure-4: Project Reflection Video Script (&lt; 10 Minutes)
              </h2>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Record this directly inside the MUJ LMS video reflection tool. Speak naturally using
              these answers for the 4 official questions:
            </p>
            <div className="mt-5 space-y-4">
              {reflectionQA.map((item) => (
                <div
                  key={item.q}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5"
                >
                  <h3 className="text-sm font-bold text-slate-900">{item.q}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-700">{item.a}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
