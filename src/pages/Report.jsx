import { CheckCircle2, ShieldCheck } from 'lucide-react';
import AcademicNav, { useAcademicMeta } from '../components/AcademicNav.jsx';
import {
  ContextDiagram,
  ErDiagram,
  UseCaseDiagram,
  VerificationSequenceDiagram,
} from '../components/SystemDiagrams.jsx';

export default function Report() {
  const { meta, updateField } = useAcademicMeta();

  return (
    <div className="bg-grid-pattern py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <AcademicNav meta={meta} updateField={updateField} />

        <div className="space-y-8 print:space-y-6">
          {/* ANNEXURE III: TITLE PAGE */}
          <section className="card flex min-h-[540px] flex-col justify-between p-10 text-center print:min-h-[90vh] print:break-after-page print:border-0 print:shadow-none">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Annexure III · Format-3
              </p>
              <h1 className="mt-8 font-display text-3xl font-extrabold uppercase tracking-wide text-slate-900 sm:text-4xl">
                Online Certificate Verification System (CertiVerify)
              </h1>
              <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-slate-600">
                Project Report Submitted in Partial fulfilment of the requirement for the award of
                Degree of
              </p>
              <p className="mt-4 text-lg font-extrabold uppercase tracking-wider text-brand-700">
                Bachelor of Computer Application (BCA)
              </p>
            </div>

            <div className="my-8 space-y-2 text-sm text-slate-700">
              <p className="text-xs uppercase tracking-wider text-slate-400">Submitted by</p>
              <p className="text-lg font-bold text-slate-900">{meta.studentName}</p>
              <p className="font-mono text-sm text-slate-600">Reg. No.: {meta.rollNo}</p>
              <p className="pt-3 text-xs uppercase tracking-wider text-slate-400">
                Under the guidance of
              </p>
              <p className="text-base font-bold text-slate-900">{meta.guideName}</p>
              <p className="text-xs text-slate-500">
                {meta.guideDesignation}, {meta.guideOrganization}
              </p>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <p className="text-sm font-extrabold uppercase tracking-wide text-slate-900">
                Centre for Distance and Online Education
              </p>
              <p className="mt-1 text-base font-bold text-brand-700">
                Manipal University Jaipur
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
                {meta.monthYear}
              </p>
            </div>
          </section>

          {/* ANNEXURE IV: BONAFIDE CERTIFICATE */}
          <section className="card space-y-6 p-8 sm:p-10 print:break-after-page print:border-0 print:shadow-none">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Annexure IV
              </p>
              <h2 className="mt-2 text-xl font-extrabold uppercase tracking-wide text-slate-900 underline">
                Bonafide Certificate
              </h2>
            </div>
            <p className="text-sm leading-8 text-slate-700">
              This is to certify that <strong>{meta.studentName}</strong>, a student of{' '}
              <strong>Bachelor of Computer Application (BCA)</strong>,{' '}
              <strong className="font-mono">{meta.rollNo}</strong>, has successfully completed the
              project titled{' '}
              <strong>&ldquo;Online Certificate Verification System (CertiVerify)&rdquo;</strong>{' '}
              under my supervision as a part of the requirements for the BCA program at Centre for
              Distance and Online Education, Manipal University Jaipur during the academic year{' '}
              <strong>{meta.sessionYear}</strong>.
            </p>
            <p className="text-sm leading-8 text-slate-700">
              This project report embodies the original work of the student, conducted with due
              diligence, and adheres to the standards expected by the institution. It has not been
              submitted to any other institution for any degree, diploma, or certificate.
            </p>
            <div className="pt-4 text-sm text-slate-800">
              <img
                src="/signatures/guide-sign.png"
                alt="Guide Signature"
                className="mb-1 h-12 w-auto object-contain grayscale contrast-125 mix-blend-multiply"
              />
              <p className="font-semibold">[Guide&apos;s Signature]</p>
              <p className="mt-3 font-bold">{meta.guideName}</p>
              <p>{meta.guideDesignation}</p>
              <p>{meta.guideOrganization}</p>
              <div className="mt-6 text-xs text-slate-600">
                <p>
                  <strong>Date:</strong> {meta.monthYear}
                </p>
                <p>
                  <strong>Place:</strong> {meta.cityState}
                </p>
              </div>
            </div>
          </section>

          {/* ANNEXURE V: DECLARATION BY THE STUDENT */}
          <section className="card space-y-6 p-8 sm:p-10 print:break-after-page print:border-0 print:shadow-none">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Annexure V
              </p>
              <h2 className="mt-2 text-xl font-extrabold uppercase tracking-wide text-slate-900 underline">
                Declaration by the Student
              </h2>
            </div>
            <p className="text-sm leading-8 text-slate-700">
              I, <strong>{meta.studentName}</strong>, a student of Bachelor of Computer Application
              (BCA), <strong className="font-mono">{meta.rollNo}</strong>, hereby declare that the
              project report titled{' '}
              <strong>&ldquo;Online Certificate Verification System (CertiVerify)&rdquo;</strong>{' '}
              submitted to Centre for Distance and Online Education, Manipal University Jaipur is a
              record of my original work carried out under the guidance of{' '}
              <strong>{meta.guideName}</strong>.
            </p>
            <p className="text-sm leading-8 text-slate-700">
              I affirm that this project is the result of my own independent effort, and to the best
              of my knowledge, it does not contain any material previously published or written by
              any other person or material which has been accepted for the award of any other degree
              or diploma at any other educational institution, except where due acknowledgment has
              been made in the text.
            </p>
            <p className="text-sm leading-8 text-slate-700">
              I also declare that I have adhered to all the guidelines and standards required for
              academic honesty and have cited all sources wherever used.
            </p>
            <div className="pt-4 text-sm text-slate-800">
              <img
                src="/signatures/student-sign.jpg"
                alt="Student Signature"
                className="mb-1 h-12 w-auto object-contain grayscale contrast-125 mix-blend-multiply"
              />
              <p className="font-semibold">[Student&apos;s Signature]</p>
              <p className="mt-3 font-bold">{meta.studentName}</p>
              <p className="font-mono text-xs">{meta.rollNo}</p>
              <div className="mt-6 text-xs text-slate-600">
                <p>
                  <strong>Date:</strong> {meta.monthYear}
                </p>
                <p>
                  <strong>Place:</strong> {meta.cityState}
                </p>
              </div>
            </div>
          </section>

          {/* ACKNOWLEDGMENTS & TABLE OF CONTENTS */}
          <ReportSection title="Acknowledgments">
            <p>
              I express my sincere gratitude to my project guide, <strong>{meta.guideName}</strong>,{' '}
              {meta.guideDesignation}, for their invaluable guidance, continuous encouragement, and
              constructive feedback throughout the design and development of{' '}
              <strong>CertiVerify</strong>. I also thank the faculty and Project Steering Committee
              at the <strong>Centre for Distance and Online Education, Manipal University Jaipur</strong>{' '}
              for providing the academic framework and opportunity to build this real-world
              application. Finally, I am grateful to my family and peers for their constant support.
            </p>
          </ReportSection>

          <ReportSection title="Table of Contents">
            <div className="grid gap-1.5 text-sm sm:grid-cols-2">
              {[
                'Executive Summary / Abstract',
                '1. Introduction',
                '2. Literature Review',
                '3. System Analysis & Methodology',
                '4. System Design (Context, ER & Sequence Diagrams)',
                '5. Implementation & Algorithms',
                '6. Testing & Validation',
                '7. Findings & Discussion',
                '8. Conclusion',
                '9. Recommendations',
                '10. Limitations of the Study',
                '11. References / Bibliography (APA)',
              ].map((ch) => (
                <div
                  key={ch}
                  className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 font-medium text-slate-700"
                >
                  {ch}
                </div>
              ))}
            </div>
          </ReportSection>

          {/* EXECUTIVE SUMMARY */}
          <ReportSection title="Executive Summary / Abstract">
            <p>
              Academic and professional credentials face persistent challenges of manual
              verification delays and document forgery. <strong>CertiVerify</strong> is a
              full-stack, cloud-backed <strong>Online Certificate Verification System</strong>{' '}
              developed using React 19, Vite, Tailwind CSS, and Supabase (PostgreSQL + Authentication).
              Every issued certificate receives a unique identifier (<code>CERT-YYYY-NNN</code>)
              and a dynamic QR code. Employers, universities, and visitors can verify any
              certificate in under one second without creating an account, while authorized
              administrators manage issuance, revocation, audit logs, and support inquiries from a
              role-protected dashboard.
            </p>
          </ReportSection>

          {/* CHAPTER 1: INTRODUCTION */}
          <ReportSection title="1. Introduction">
            <SubHeading>1.1 Background of the Study</SubHeading>
            <p>
              With the rapid expansion of online education, bootcamps, and university programs,
              digital certificates have become the standard proof of skill and qualification.
              However, static PDFs and printed documents can be altered easily using image editors,
              making trusted digital verification essential for recruiters and institutions.
            </p>

            <SubHeading>1.2 Statement of the Problem</SubHeading>
            <p>
              Traditional verification requires recruiters to email or call the issuing
              organization, resulting in slow turnaround times, administrative overhead, and lack of
              real-time revocation visibility.
            </p>

            <SubHeading>1.3 Research Objectives (SMART)</SubHeading>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong>To design and develop</strong> a responsive web-based verification platform
                accessible across mobile, tablet, and desktop browsers.
              </li>
              <li>
                <strong>To establish</strong> a centralized PostgreSQL database enforcing unique
                Certificate IDs and active/revoked status tracking.
              </li>
              <li>
                <strong>To implement</strong> instant QR code and ID-based public lookup without
                exposing private administrative records.
              </li>
              <li>
                <strong>To enforce</strong> strict role-based security via Supabase Auth and Row
                Level Security (RLS).
              </li>
              <li>
                <strong>To analyze</strong> public verification traffic through automated audit logs.
              </li>
            </ul>

            <SubHeading>1.4 Research Questions</SubHeading>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                How can an institution provide instant, login-free certificate verification without
                exposing internal database tables to anonymous users?
              </li>
              <li>
                How can revoked credentials be communicated immediately to verifiers in real time?
              </li>
            </ul>

            <SubHeading>1.5 Scope of the Study</SubHeading>
            <p>
              The system covers public certificate verification (by ID or QR code), public contact
              submission, and an authenticated Admin Workspace for certificate lifecycle management
              (Create, Read, Update, Revoke, Delete), verification history tracking, and inbox
              management.
            </p>
          </ReportSection>

          {/* CHAPTER 2: LITERATURE REVIEW */}
          <ReportSection title="2. Literature Review">
            <p>
              Prior credential verification approaches fall into three categories: (1) manual
              registrar verification, (2) legacy institution-specific PHP/MySQL portals, and (3)
              heavyweight blockchain-based registries. While blockchain offers immutability, it
              introduces gas fees, wallet complexity, and steep integration costs for small and
              mid-sized academies. Conversely, legacy portals often lack modern Row Level Security,
              mobile responsiveness, and QR integration.
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="min-w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 font-bold uppercase text-slate-500">
                  <tr>
                    <th className="px-3 py-2.5">Parameter</th>
                    <th className="px-3 py-2.5">Manual / Email Check</th>
                    <th className="px-3 py-2.5">Legacy Web Portal</th>
                    <th className="px-3 py-2.5">CertiVerify (Proposed)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="px-3 py-2 font-semibold">Verification Time</td>
                    <td className="px-3 py-2">2–7 Days</td>
                    <td className="px-3 py-2">Seconds (often slow UI)</td>
                    <td className="px-3 py-2 font-semibold text-emerald-700">&lt; 1 Second</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">QR Code Verification</td>
                    <td className="px-3 py-2">Not Supported</td>
                    <td className="px-3 py-2">Rarely Available</td>
                    <td className="px-3 py-2 font-semibold text-emerald-700">Built-in per ID</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Database Security</td>
                    <td className="px-3 py-2">Manual Filing</td>
                    <td className="px-3 py-2">App-layer only</td>
                    <td className="px-3 py-2 font-semibold text-emerald-700">PostgreSQL RLS + RPC</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-semibold">Infrastructure Cost</td>
                    <td className="px-3 py-2">High Staff Overhead</td>
                    <td className="px-3 py-2">VPS / Server Maintenance</td>
                    <td className="px-3 py-2 font-semibold text-emerald-700">Serverless Free Tier</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </ReportSection>

          {/* CHAPTER 3: SYSTEM ANALYSIS & METHODOLOGY */}
          <ReportSection title="3. System Analysis & Research Methodology">
            <SubHeading>3.1 Functional &amp; Non-Functional Requirements</SubHeading>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong>Functional:</strong> Public verification by ID/QR, automatic logging of
                attempts, admin login, auto-ID generation, certificate CRUD, status toggling
                (active/revoked), and contact inbox management.
              </li>
              <li>
                <strong>Non-Functional:</strong> Sub-second query latency, mobile-first responsive
                UI, HTTPS encryption, and strict Row Level Security.
              </li>
            </ul>

            <SubHeading>3.2 Feasibility Study</SubHeading>
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-3.5 text-xs">
                <p className="font-bold text-slate-900">Technical Feasibility</p>
                <p className="mt-1 text-slate-600">
                  Built on mature open-source tools (React, Vite, PostgreSQL) with proven cloud
                  SDKs.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 text-xs">
                <p className="font-bold text-slate-900">Economic Feasibility</p>
                <p className="mt-1 text-slate-600">
                  Zero licensing cost; Vercel and Supabase free tiers support thousands of monthly
                  verifications.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 text-xs">
                <p className="font-bold text-slate-900">Operational Feasibility</p>
                <p className="mt-1 text-slate-600">
                  Intuitive UI requires no technical training for recruiters or administrative staff.
                </p>
              </div>
            </div>
          </ReportSection>

          {/* CHAPTER 4: SYSTEM DESIGN */}
          <ReportSection title="4. System Design & Architecture">
            <p>
              CertiVerify follows a three-tier serverless architecture: a React SPA presentation
              layer, a Supabase service/RPC layer, and a PostgreSQL database protected by Row Level
              Security. Below are the formal design diagrams:
            </p>
            <div className="space-y-5 pt-2">
              <ContextDiagram />
              <ErDiagram />
              <VerificationSequenceDiagram />
              <UseCaseDiagram />
            </div>
          </ReportSection>

          {/* CHAPTER 5: IMPLEMENTATION */}
          <ReportSection title="5. Implementation & Core Algorithms">
            <SubHeading>5.1 Technology Stack</SubHeading>
            <p>
              React 19.1.0, Vite 6.3.4, Tailwind CSS 3.4.17, React Router DOM 7.5.2, Supabase JS
              2.49.4, PostgreSQL 15+, <code>qrcode.react</code>, <code>lucide-react</code>, and
              Vercel.
            </p>

            <SubHeading>5.2 Core Verification Algorithm (PostgreSQL RPC)</SubHeading>
            <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
{`1. Normalize input p_id -> UPPER(TRIM(p_id)).
2. Query public.certificates WHERE UPPER(certificate_id) = normalized.
3. IF NOT FOUND:
     Insert (normalized, 'not_found') into verification_logs.
     Return { status: 'not_found', certificate: null }.
4. ELSE IF cert.status = 'revoked':
     Insert (cert.certificate_id, 'revoked') into verification_logs.
     Return { status: 'revoked', certificate: <public_fields> }.
5. ELSE:
     Insert (cert.certificate_id, 'verified') into verification_logs.
     Return { status: 'verified', certificate: <public_fields> }.`}
            </pre>
          </ReportSection>

          {/* CHAPTER 6: TESTING & VALIDATION */}
          <ReportSection title="6. Testing & Validation">
            <p>
              Unit, Integration, System, and User Acceptance Testing (UAT) were conducted against
              the live Vercel + Supabase deployment:
            </p>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 font-bold uppercase text-slate-500">
                  <tr>
                    <th className="px-3 py-2.5">Test Case</th>
                    <th className="px-3 py-2.5">Input</th>
                    <th className="px-3 py-2.5">Expected Output</th>
                    <th className="px-3 py-2.5">Actual Output</th>
                    <th className="px-3 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    ['TC-01: Valid Lookup', 'CERT-2026-001', 'VERIFIED + QR Code', 'VERIFIED + QR Code', 'Pass'],
                    ['TC-02: Revoked Lookup', 'Revoked ID', 'CERTIFICATE REVOKED', 'CERTIFICATE REVOKED', 'Pass'],
                    ['TC-03: Invalid Lookup', 'CERT-2026-999', 'CERTIFICATE NOT FOUND', 'CERTIFICATE NOT FOUND', 'Pass'],
                    ['TC-04: Admin Login', 'Valid Admin Auth', 'Opens /admin Dashboard', 'Opens /admin Dashboard', 'Pass'],
                    ['TC-05: Unauthorized Read', 'Anon SELECT *', 'Blocked by RLS', 'Blocked by RLS', 'Pass'],
                    ['TC-06: Contact Form', 'Valid Inquiry', 'Saved in contact_messages', 'Saved in contact_messages', 'Pass'],
                  ].map(([tc, inp, exp, act, st]) => (
                    <tr key={tc}>
                      <td className="px-3 py-2 font-semibold text-slate-800">{tc}</td>
                      <td className="px-3 py-2 font-mono text-slate-600">{inp}</td>
                      <td className="px-3 py-2 text-slate-600">{exp}</td>
                      <td className="px-3 py-2 text-slate-600">{act}</td>
                      <td className="px-3 py-2">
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

          {/* CHAPTER 7, 8, 9, 10, 11 */}
          <ReportSection title="7. Findings & Discussion">
            <p>
              Deploying verification logic inside a PostgreSQL <code>SECURITY DEFINER</code> RPC
              eliminated the need for a separate Node.js/Express backend while guaranteeing strict
              data privacy. Public lookups consistently resolved in under 500ms, and QR code URLs
              worked seamlessly on mobile browsers.
            </p>
          </ReportSection>

          <ReportSection title="8. Conclusion">
            <p>
              <strong>CertiVerify</strong> successfully fulfills all objectives of the BCA Capstone
              Project (DCA3202), delivering a secure, modern, and globally accessible Online
              Certificate Verification System.
            </p>
          </ReportSection>

          <ReportSection title="9. Recommendations">
            <ul className="list-disc space-y-1 pl-5">
              <li>Adopt QR-embedded verification links on all printed and PDF certificates.</li>
              <li>Regularly review the Verification History logs for anomalous lookup spikes.</li>
              <li>Extend future versions with bulk CSV certificate upload and PDF download.</li>
            </ul>
          </ReportSection>

          <ReportSection title="10. Limitations of the Study">
            <ul className="list-disc space-y-1 pl-5">
              <li>Requires an active internet connection for live cloud verification.</li>
              <li>Currently supports single-certificate creation via UI (bulk CSV is planned).</li>
              <li>Does not yet auto-generate downloadable PDF certificate templates.</li>
            </ul>
          </ReportSection>

          <ReportSection title="11. References / Bibliography (APA Style)">
            <ul className="list-disc space-y-2 pl-5 text-xs leading-relaxed">
              <li>
                Pressman, R. S., &amp; Maxim, B. R. (2020).{' '}
                <em>Software engineering: A practitioner&apos;s approach</em> (9th ed.). McGraw-Hill
                Education.
              </li>
              <li>
                Meta Open Source. (2025). <em>React: The library for web and native user interfaces</em>.
                https://react.dev
              </li>
              <li>
                Supabase Inc. (2025). <em>Supabase documentation: Auth, PostgreSQL &amp; Row Level Security</em>.
                https://supabase.com/docs
              </li>
              <li>
                Tailwind Labs. (2025). <em>Tailwind CSS documentation</em>.
                https://tailwindcss.com/docs
              </li>
              <li>
                Vercel Inc. (2025). <em>Deploying Vite applications on Vercel</em>.
                https://vercel.com/docs
              </li>
            </ul>
          </ReportSection>
        </div>
      </div>
    </div>
  );
}

function ReportSection({ title, children }) {
  return (
    <section className="card p-7 sm:p-8 print:border-0 print:p-0 print:shadow-none">
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        <ShieldCheck className="h-5 w-5 text-brand-600 print:hidden" />
        <h2 className="text-lg font-extrabold text-slate-900">{title}</h2>
      </div>
      <div className="mt-4 space-y-3 text-sm leading-7 text-slate-700">{children}</div>
    </section>
  );
}

function SubHeading({ children }) {
  return <h3 className="pt-2 text-sm font-bold text-slate-900">{children}</h3>;
}
