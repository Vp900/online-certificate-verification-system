import AcademicNav, { useAcademicMeta } from '../components/AcademicNav.jsx';

export default function Synopsis() {
  const { meta, updateField } = useAcademicMeta();

  return (
    <div className="bg-grid-pattern py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <AcademicNav meta={meta} updateField={updateField} />

        {/* Annexure II / Format-2 Synopsis */}
        <article className="card space-y-6 p-8 sm:p-10 print:border-0 print:p-0 print:shadow-none">
          <div className="border-b border-slate-200 pb-4 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Manipal University Jaipur · Centre for Distance and Online Education (CDOE)
            </p>
            <h1 className="mt-2 text-2xl font-extrabold uppercase tracking-wide text-slate-900">
              Synopsis Registration (Format-2 / Annexure II)
            </h1>
            <p className="mt-1 text-xs font-semibold text-brand-700">
              Course: Project (DCA3202) · Bachelor of Computer Application (BCA)
            </p>
          </div>

          {/* I. Student Details */}
          <section>
            <h2 className="text-base font-bold uppercase tracking-wide text-slate-900">
              I. Student Details
            </h2>
            <div className="mt-3 overflow-hidden rounded-xl border border-slate-200">
              <table className="min-w-full text-sm">
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="w-56 bg-slate-50 px-4 py-2.5 font-semibold text-slate-700">
                      1. Name of the Program
                    </td>
                    <td className="px-4 py-2.5 text-slate-900">
                      Bachelor of Computer Application (BCA)
                    </td>
                  </tr>
                  <tr>
                    <td className="bg-slate-50 px-4 py-2.5 font-semibold text-slate-700">
                      2. Name of the Student
                    </td>
                    <td className="px-4 py-2.5 font-semibold text-slate-900">{meta.studentName}</td>
                  </tr>
                  <tr>
                    <td className="bg-slate-50 px-4 py-2.5 font-semibold text-slate-700">
                      3. Roll / Registration Number
                    </td>
                    <td className="px-4 py-2.5 font-mono text-slate-900">{meta.rollNo}</td>
                  </tr>
                  <tr>
                    <td className="bg-slate-50 px-4 py-2.5 font-semibold text-slate-700">
                      4. Session &amp; Year
                    </td>
                    <td className="px-4 py-2.5 text-slate-900">{meta.sessionYear}</td>
                  </tr>
                  <tr>
                    <td className="bg-slate-50 px-4 py-2.5 font-semibold text-slate-700">
                      5. Specialization / Elective
                    </td>
                    <td className="px-4 py-2.5 text-slate-900">
                      Web Application Development &amp; Cloud Databases
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* II. Project Proposal Details */}
          <section className="space-y-5">
            <h2 className="text-base font-bold uppercase tracking-wide text-slate-900">
              II. Project Proposal Details (Synopsis)
            </h2>

            <div>
              <h3 className="text-sm font-bold text-slate-900">1. Title of the Project</h3>
              <p className="mt-1 rounded-xl bg-brand-50/70 px-4 py-2.5 text-sm font-bold text-brand-800">
                Online Certificate Verification System (CertiVerify)
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900">
                2. Introduction and Review of Literature (Within 500 words)
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                Academic institutions, training academies, and professional certification bodies
                issue thousands of completion and degree certificates each year. Traditionally,
                verifying the authenticity of a candidate&apos;s certificate requires employers or
                universities to contact the issuing institution via email, postal mail, or phone,
                leading to delays of several days or weeks. Furthermore, paper certificates and
                static PDF documents are increasingly vulnerable to digital tampering and forgery.
                Existing enterprise verification systems are often expensive, require complex
                on-premise infrastructure, or lock institutions into proprietary ecosystems.
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                Review of prior web-based credential systems highlights three major gaps: (a) lack
                of instant, login-free public verification for employers, (b) weak separation
                between public read access and administrative write permissions, and (c) absence of
                built-in QR code verification and real-time revocation tracking. To address these
                gaps, <strong>CertiVerify — Online Certificate Verification System</strong> proposes
                a lightweight, cloud-native web platform built with React, Vite, Tailwind CSS, and
                Supabase (PostgreSQL with Row Level Security). Every issued certificate is assigned
                a unique formatted identifier (<code>CERT-YYYY-NNN</code>) and an embedded QR code
                that resolves directly to a public verification endpoint, delivering sub-second
                authenticity checks with complete audit logging.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900">
                3. Objectives of the Study (Within 200 words)
              </h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
                <li>
                  <strong>To design and develop</strong> a responsive web-based Online Certificate
                  Verification System accessible across desktop, tablet, and mobile devices.
                </li>
                <li>
                  <strong>To establish</strong> a secure, centralized PostgreSQL registry enforcing
                  unique Certificate IDs (<code>CERT-YYYY-NNN</code>) and status tracking (Active
                  or Revoked).
                </li>
                <li>
                  <strong>To implement</strong> instant public lookup via Certificate ID and QR
                  code scanning without exposing sensitive administrative data.
                </li>
                <li>
                  <strong>To enforce</strong> role-based access control using Supabase
                  Authentication and Row Level Security (RLS) so only authorized administrators can
                  issue, edit, revoke, or delete certificates.
                </li>
                <li>
                  <strong>To record and analyze</strong> all public verification attempts in an
                  automated audit log for institutional transparency.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900">
                4. Research Methodology and References (Within 500 words)
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                This project follows an <strong>applied, iterative Software Development Life Cycle
                (SDLC)</strong> methodology combining requirements analysis, relational database
                modeling, component-driven frontend engineering, and functional validation. Primary
                system requirements were derived from real-world credential verification workflows
                used by universities and employers. The frontend is developed as a Single Page
                Application (SPA) using <strong>React 19</strong>, <strong>Vite 6</strong>, and{' '}
                <strong>Tailwind CSS 3</strong>, while backend services, authentication, and
                PostgreSQL storage are powered by <strong>Supabase</strong>.
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                Security is implemented at the database layer using PostgreSQL{' '}
                <code>SECURITY DEFINER</code> RPC functions (<code>verify_certificate</code> and{' '}
                <code>next_certificate_id</code>) alongside strict RLS policies. Functional
                testing validates three verification states (<code>verified</code>,{' '}
                <code>revoked</code>, and <code>not_found</code>), administrator authentication,
                certificate CRUD lifecycle, QR code routing, and production deployment on Vercel.
              </p>
              <div className="mt-3 rounded-xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
                <p className="font-bold uppercase tracking-wider text-slate-700">References (APA)</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-4">
                  <li>
                    Pressman, R. S., &amp; Maxim, B. R. (2020). <em>Software engineering: A
                    practitioner&apos;s approach</em> (9th ed.). McGraw-Hill Education.
                  </li>
                  <li>
                    Meta Open Source. (2025). <em>React documentation</em>. https://react.dev
                  </li>
                  <li>
                    Supabase Inc. (2025). <em>Supabase PostgreSQL &amp; Row Level Security
                    documentation</em>. https://supabase.com/docs
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Declaration */}
          <section className="border-t border-slate-200 pt-6">
            <h2 className="text-center text-base font-bold uppercase tracking-wide text-slate-900 underline">
              Declaration
            </h2>
            <p className="mt-3 text-sm italic leading-7 text-slate-700">
              I hereby declare that this project synopsis is an original work carried out by me and
              has not been/will not be submitted to any other University for fulfilment of any
              course of study.
            </p>
            <div className="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
              <p>
                <strong>Place:</strong> {meta.cityState}
              </p>
              <p>
                <strong>Date:</strong> {meta.monthYear}
              </p>
            </div>
            <div className="mt-10 grid gap-8 text-sm font-semibold text-slate-800 sm:grid-cols-2">
              <div>
                <p className="border-t border-slate-400 pt-2">
                  Signature of the Student ({meta.studentName})
                </p>
              </div>
              <div>
                <p className="border-t border-slate-400 pt-2">
                  Signature &amp; Name of the Guide ({meta.guideName})
                </p>
              </div>
            </div>
          </section>
        </article>

        {/* Guide Acceptance Proforma (Annexure I - Section 3) */}
        <article className="card mt-8 space-y-4 p-8 sm:p-10 print:mt-10 print:break-before-page print:border-0 print:p-0 print:shadow-none">
          <h2 className="text-base font-bold uppercase tracking-wide text-slate-900 underline">
            Annexure I (Section 3) — Guide Acceptance Proforma
          </h2>
          <p className="text-sm leading-8 text-slate-700">
            I, <strong>{meta.guideName}</strong>, working as{' '}
            <strong>{meta.guideDesignation}</strong> at{' '}
            <strong>{meta.guideOrganization}</strong>, hereby confirm my willingness to guide{' '}
            <strong>{meta.studentName}</strong> bearing Reg. No.{' '}
            <strong className="font-mono">{meta.rollNo}</strong> during the academic session{' '}
            <strong>{meta.sessionYear}</strong> for the BCA Capstone Project titled{' '}
            <strong>&ldquo;Online Certificate Verification System&rdquo;</strong>.
          </p>
          <div className="mt-6 flex flex-col justify-between gap-6 pt-4 text-sm text-slate-700 sm:flex-row sm:items-end">
            <div>
              <p>
                <strong>Place:</strong> {meta.cityState}
              </p>
              <p className="mt-1">
                <strong>Date:</strong> {meta.monthYear}
              </p>
            </div>
            <p className="border-t border-slate-400 pt-2 font-semibold text-slate-900">
              (Signature of the Guide)
            </p>
          </div>
        </article>

        {/* Full Annexure I: Project Guide Registration Form */}
        <article className="card mt-8 space-y-5 p-8 sm:p-10 print:mt-10 print:break-before-page print:border-0 print:p-0 print:shadow-none">
          <div className="border-b border-slate-200 pb-3 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Annexure I</p>
            <h2 className="mt-1 text-lg font-extrabold uppercase text-slate-900">
              Project Guide Registration Form
            </h2>
            <p className="text-xs text-slate-500">(To be submitted to the Project Steering Committee)</p>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row">
            <div className="space-y-1.5 text-sm text-slate-700">
              <p><strong>1. Name of the Proposed Project Guide:</strong> {meta.guideName}</p>
              <p><strong>2. Date of Birth:</strong> ________________________</p>
              <p><strong>3. Present Employer:</strong> {meta.guideOrganization}</p>
              <p><strong>4. Designation:</strong> {meta.guideDesignation}</p>
              <p><strong>5. Contact Details:</strong></p>
              <p className="pl-4 text-xs">i) Residential Address: ________________________________________</p>
              <p className="pl-4 text-xs">ii) Office Address: ___________________________________________</p>
              <p className="pl-4 text-xs">iii) Communication Address: Residential / Official (tick any one)</p>
              <p className="pl-4 text-xs">iv) Contact No.: _____________________ v) E-mail ID: _____________________</p>
            </div>
            <div className="flex h-32 w-28 shrink-0 items-center justify-center rounded-xl border-2 border-dashed border-slate-300 p-2 text-center text-xs text-slate-400">
              Affix Guide&apos;s Latest Photo
            </div>
          </div>

          <div>
            <p className="text-sm font-bold text-slate-800">
              6. Education Qualification (start with highest qualification):
            </p>
            <div className="mt-2 overflow-x-auto rounded-lg border border-slate-200">
              <table className="min-w-full text-left text-xs">
                <thead className="bg-slate-50 font-bold text-slate-600">
                  <tr>
                    <th className="border-b px-2.5 py-2">S.No</th>
                    <th className="border-b px-2.5 py-2">Degree</th>
                    <th className="border-b px-2.5 py-2">Specialization</th>
                    <th className="border-b px-2.5 py-2">Year</th>
                    <th className="border-b px-2.5 py-2">Institution / University</th>
                    <th className="border-b px-2.5 py-2">Class</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3].map((n) => (
                    <tr key={n} className="border-b last:border-b-0">
                      <td className="px-2.5 py-3 text-slate-400">{n}</td>
                      <td className="px-2.5 py-3" />
                      <td className="px-2.5 py-3" />
                      <td className="px-2.5 py-3" />
                      <td className="px-2.5 py-3" />
                      <td className="px-2.5 py-3" />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-2 text-sm text-slate-700">
            <p><strong>7. Area of Specialization / Interest:</strong> Web Development, Cloud Computing, Databases</p>
            <p><strong>8. Total Years of Experience:</strong> ___________ Years (Attach Experience Letters)</p>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="min-w-full text-left text-xs">
              <thead className="bg-slate-50 font-bold text-slate-600">
                <tr>
                  <th className="border-b px-2.5 py-2">S.No</th>
                  <th className="border-b px-2.5 py-2">Name of Organization</th>
                  <th className="border-b px-2.5 py-2">Designation</th>
                  <th className="border-b px-2.5 py-2">From</th>
                  <th className="border-b px-2.5 py-2">To</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2].map((n) => (
                  <tr key={n} className="border-b last:border-b-0">
                    <td className="px-2.5 py-3 text-slate-400">{n}</td>
                    <td className="px-2.5 py-3" />
                    <td className="px-2.5 py-3" />
                    <td className="px-2.5 py-3" />
                    <td className="px-2.5 py-3" />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs italic text-slate-600">
            I hereby declare that the information provided by me is true. I agree with the rules
            and regulations given by the University.
          </p>
          <p className="pt-4 text-right text-sm font-semibold text-slate-800">
            Signature (Proposed Guide)
          </p>

          <div className="border-t border-slate-200 pt-4">
            <p className="text-xs font-bold uppercase text-slate-700 underline">(For Office Use)</p>
            <div className="mt-2 overflow-x-auto rounded-lg border border-slate-200">
              <table className="min-w-full text-left text-xs">
                <thead className="bg-slate-50 font-bold text-slate-600">
                  <tr>
                    <th className="border-b px-2.5 py-1.5">Sl. No</th>
                    <th className="border-b px-2.5 py-1.5">Document Verified</th>
                    <th className="border-b px-2.5 py-1.5">Yes</th>
                    <th className="border-b px-2.5 py-1.5">No</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    'Qualification',
                    'Experience',
                    'PAN Card (in case of Domestic Guide)',
                    'Passport (in case of Foreign Guide)',
                    'Approved for Department / Specialization',
                  ].map((item, idx) => (
                    <tr key={item}>
                      <td className="px-2.5 py-1.5">{idx + 1}</td>
                      <td className="px-2.5 py-1.5">{item}</td>
                      <td className="px-2.5 py-1.5" />
                      <td className="px-2.5 py-1.5" />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-8 flex justify-between text-xs font-bold text-slate-700">
              <span>Signature (Faculty in-charge)</span>
              <span>Signature (Project Steering Committee)</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
