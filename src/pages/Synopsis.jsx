import AcademicNav, { useAcademicMeta } from '../components/AcademicNav.jsx';

const timesStyle = {
  fontFamily: "'Times New Roman', Times, serif",
  fontSize: '12px',
};

export default function Synopsis() {
  const { meta, updateField } = useAcademicMeta();

  return (
    <div className="bg-white py-10 sm:py-14 print:py-0">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <AcademicNav meta={meta} updateField={updateField} />

        {/* Annexure II / Format-2 Synopsis */}
        <article
          style={timesStyle}
          className="space-y-5 border border-black bg-white p-8 text-[12px] leading-relaxed text-black sm:p-10 print:border-0 print:p-0"
        >
          <div className="border-b border-black pb-3 text-center">
            <p className="text-[12px] font-bold uppercase tracking-wide text-black">
              Manipal University Jaipur · Centre for Distance and Online Education (CDOE)
            </p>
            <h1 className="mt-1.5 text-[14px] font-bold uppercase tracking-wide text-black">
              Synopsis Registration (Format-2 / Annexure II)
            </h1>
            <p className="mt-1 text-[12px] font-bold text-black">
              Course: Project (DCA3202) · Bachelor of Computer Application (BCA)
            </p>
          </div>

          {/* I. Student Details */}
          <section>
            <h2 className="text-[12px] font-bold uppercase tracking-wide text-black">
              I. Student Details
            </h2>
            <div className="mt-2 border border-black">
              <table className="min-w-full border-collapse text-[12px] text-black">
                <tbody>
                  <tr className="border-b border-black">
                    <td className="w-60 border-r border-black px-3 py-2 font-bold">
                      1. Name of the Program
                    </td>
                    <td className="px-3 py-2">Bachelor of Computer Application (BCA)</td>
                  </tr>
                  <tr className="border-b border-black">
                    <td className="border-r border-black px-3 py-2 font-bold">
                      2. Name of the Student
                    </td>
                    <td className="px-3 py-2 font-bold">{meta.studentName}</td>
                  </tr>
                  <tr>
                    <td className="border-r border-black px-3 py-2 font-bold">
                      3. Roll / Registration Number
                    </td>
                    <td className="px-3 py-2">{meta.rollNo}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* II. Project Proposal Details */}
          <section className="space-y-4">
            <h2 className="text-[12px] font-bold uppercase tracking-wide text-black">
              II. Project Proposal Details (Synopsis)
            </h2>

            <div>
              <h3 className="text-[12px] font-bold text-black">1. Title of the Project</h3>
              <p className="mt-1 border border-black px-3 py-2 text-[12px] font-bold text-black">
                Online Certificate Verification System (CertiVerify)
              </p>
            </div>

            <div>
              <h3 className="text-[12px] font-bold text-black">
                2. Introduction and Review of Literature (Within 500 words)
              </h3>
              <p className="mt-1.5 text-justify text-[12px] leading-6 text-black">
                Academic institutions, training academies, and professional certification bodies
                issue thousands of completion and degree certificates each year. Traditionally,
                verifying the authenticity of a candidate&apos;s certificate requires employers or
                universities to contact the issuing institution via email, postal mail, or phone,
                leading to delays of several days or weeks. Furthermore, paper certificates and
                static PDF documents are increasingly vulnerable to digital tampering and forgery.
                Existing enterprise verification systems are often expensive, require complex
                on-premise infrastructure, or lock institutions into proprietary ecosystems.
              </p>
              <p className="mt-2 text-justify text-[12px] leading-6 text-black">
                Review of prior web-based credential systems highlights three major gaps: (a) lack
                of instant, login-free public verification for employers, (b) weak separation
                between public read access and administrative write permissions, and (c) absence of
                built-in QR code verification and real-time revocation tracking. To address these
                gaps, <strong>CertiVerify — Online Certificate Verification System</strong> proposes
                a lightweight, cloud-native web platform built with React, Vite, Tailwind CSS, and
                Supabase (PostgreSQL with Row Level Security). Every issued certificate is assigned
                a unique formatted identifier (CERT-YYYY-NNN) and an embedded QR code that resolves
                directly to a public verification endpoint, delivering sub-second authenticity
                checks with complete audit logging.
              </p>
            </div>

            <div>
              <h3 className="text-[12px] font-bold text-black">
                3. Objectives of the Study (Within 200 words)
              </h3>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[12px] leading-6 text-black">
                <li>
                  <strong>To design and develop</strong> a responsive web-based Online Certificate
                  Verification System accessible across desktop, tablet, and mobile devices.
                </li>
                <li>
                  <strong>To establish</strong> a secure, centralized PostgreSQL registry enforcing
                  unique Certificate IDs (CERT-YYYY-NNN) and status tracking (Active or Revoked).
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
              <h3 className="text-[12px] font-bold text-black">
                4. Research Methodology and References (Within 500 words)
              </h3>
              <p className="mt-1.5 text-justify text-[12px] leading-6 text-black">
                This project follows an <strong>applied, iterative Software Development Life Cycle
                (SDLC)</strong> methodology combining requirements analysis, relational database
                modeling, component-driven frontend engineering, and functional validation. Primary
                system requirements were derived from real-world credential verification workflows
                used by universities and employers. The frontend is developed as a Single Page
                Application (SPA) using <strong>React 19</strong>, <strong>Vite 6</strong>, and{' '}
                <strong>Tailwind CSS 3</strong>, while backend services, authentication, and
                PostgreSQL storage are powered by <strong>Supabase</strong>.
              </p>
              <p className="mt-2 text-justify text-[12px] leading-6 text-black">
                Security is implemented at the database layer using PostgreSQL SECURITY DEFINER
                RPC functions (verify_certificate and next_certificate_id) alongside strict RLS
                policies. Functional testing validates three verification states (verified, revoked,
                and not_found), administrator authentication, certificate CRUD lifecycle, QR code
                routing, and production deployment on Vercel.
              </p>
              <div className="mt-3 border border-black p-3 text-[12px] leading-6 text-black">
                <p className="font-bold uppercase">References (APA)</p>
                <ul className="mt-1 list-disc space-y-1 pl-4">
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
          <section className="border-t border-black pt-5">
            <h2 className="text-center text-[12px] font-bold uppercase tracking-wide text-black underline">
              Declaration
            </h2>
            <p className="mt-2 text-justify text-[12px] italic leading-6 text-black">
              I hereby declare that this project synopsis is an original work carried out by me and
              has not been/will not be submitted to any other University for fulfilment of any
              course of study.
            </p>
            <div className="mt-3 grid gap-2 text-[12px] text-black sm:grid-cols-2">
              <p>
                <strong>Place:</strong> {meta.cityState}
              </p>
              <p>
                <strong>Date:</strong> {meta.monthYear}
              </p>
            </div>
            <div className="mt-6 grid gap-8 text-[12px] font-bold text-black sm:grid-cols-2">
              <div>
                <img
                  src="/signatures/student-sign.jpg"
                  alt="Signature of the Student"
                  className="mb-1 h-12 w-auto object-contain grayscale contrast-125 mix-blend-multiply"
                />
                <p className="border-t border-black pt-1.5">
                  Signature of the Student ({meta.studentName})
                </p>
              </div>
              <div>
                <img
                  src="/signatures/guide-sign.png"
                  alt="Signature of the Guide"
                  className="mb-1 h-12 w-auto object-contain grayscale contrast-125 mix-blend-multiply"
                />
                <p className="border-t border-black pt-1.5">
                  Signature &amp; Name of the Guide ({meta.guideName})
                </p>
              </div>
            </div>
          </section>
        </article>

        {/* Guide Acceptance Proforma (Annexure I - Section 3) */}
        <article
          style={timesStyle}
          className="mt-8 space-y-4 border border-black bg-white p-8 text-[12px] leading-relaxed text-black sm:p-10 print:mt-10 print:break-before-page print:border-0 print:p-0"
        >
          <h2 className="text-[12px] font-bold uppercase tracking-wide text-black underline">
            Annexure I (Section 3) — Guide Acceptance Proforma
          </h2>
          <p className="text-justify text-[12px] leading-7 text-black">
            I, <strong>{meta.guideName}</strong>, working as{' '}
            <strong>{meta.guideDesignation}</strong> at{' '}
            <strong>{meta.guideOrganization}</strong>, hereby confirm my willingness to guide{' '}
            <strong>{meta.studentName}</strong> bearing Reg. No. <strong>{meta.rollNo}</strong>{' '}
            during the academic session <strong>{meta.sessionYear}</strong> for the BCA Capstone
            Project titled <strong>&ldquo;Online Certificate Verification System&rdquo;</strong>.
          </p>
          <div className="mt-6 flex flex-col justify-between gap-6 pt-2 text-[12px] text-black sm:flex-row sm:items-end">
            <div>
              <p>
                <strong>Place:</strong> {meta.cityState}
              </p>
              <p className="mt-1">
                <strong>Date:</strong> {meta.monthYear}
              </p>
            </div>
            <div>
              <img
                src="/signatures/guide-sign.png"
                alt="Signature of the Guide"
                className="mb-1 h-12 w-auto object-contain grayscale contrast-125 mix-blend-multiply"
              />
              <p className="border-t border-black pt-1.5 font-bold text-black">
                (Signature of the Guide)
              </p>
            </div>
          </div>
        </article>

        {/* Full Annexure I: Project Guide Registration Form */}
        <article
          style={timesStyle}
          className="mt-8 space-y-4 border border-black bg-white p-8 text-[12px] leading-relaxed text-black sm:p-10 print:mt-10 print:break-before-page print:border-0 print:p-0"
        >
          <div className="border-b border-black pb-3 text-center">
            <p className="text-[12px] font-bold uppercase tracking-widest text-black">Annexure I</p>
            <h2 className="mt-1 text-[14px] font-bold uppercase text-black">
              Project Guide Registration Form
            </h2>
            <p className="text-[12px] text-black">(To be submitted to the Project Steering Committee)</p>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row">
            <div className="space-y-1.5 text-[12px] text-black">
              <p><strong>1. Name of the Proposed Project Guide:</strong> {meta.guideName}</p>
              <p><strong>2. Date of Birth:</strong> ________________________</p>
              <p><strong>3. Present Employer:</strong> {meta.guideOrganization}</p>
              <p><strong>4. Designation:</strong> {meta.guideDesignation}</p>
              <p><strong>5. Contact Details:</strong></p>
              <p className="pl-4">i) Residential Address: ________________________________________</p>
              <p className="pl-4">ii) Office Address: ___________________________________________</p>
              <p className="pl-4">iii) Communication Address: Residential / Official (tick any one)</p>
              <p className="pl-4">iv) Contact No.: _____________________ v) E-mail ID: _____________________</p>
            </div>
            <div className="flex h-32 w-28 shrink-0 items-center justify-center border border-black p-2 text-center text-[12px] text-black">
              Affix Guide&apos;s Latest Photo
            </div>
          </div>

          <div>
            <p className="text-[12px] font-bold text-black">
              6. Education Qualification (start with highest qualification):
            </p>
            <div className="mt-2 overflow-x-auto border border-black">
              <table className="min-w-full border-collapse text-left text-[12px] text-black">
                <thead>
                  <tr className="border-b border-black font-bold">
                    <th className="border-r border-black px-2 py-1.5">S.No</th>
                    <th className="border-r border-black px-2 py-1.5">Degree</th>
                    <th className="border-r border-black px-2 py-1.5">Specialization</th>
                    <th className="border-r border-black px-2 py-1.5">Year</th>
                    <th className="border-r border-black px-2 py-1.5">Institution / University</th>
                    <th className="px-2 py-1.5">Class</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3].map((n) => (
                    <tr key={n} className="border-b border-black last:border-b-0">
                      <td className="border-r border-black px-2 py-2.5">{n}</td>
                      <td className="border-r border-black px-2 py-2.5" />
                      <td className="border-r border-black px-2 py-2.5" />
                      <td className="border-r border-black px-2 py-2.5" />
                      <td className="border-r border-black px-2 py-2.5" />
                      <td className="px-2 py-2.5" />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-1.5 text-[12px] text-black">
            <p><strong>7. Area of Specialization / Interest:</strong> Web Development, Cloud Computing, Databases</p>
            <p><strong>8. Total Years of Experience:</strong> ___________ Years (Attach Experience Letters)</p>
          </div>

          <div className="overflow-x-auto border border-black">
            <table className="min-w-full border-collapse text-left text-[12px] text-black">
              <thead>
                <tr className="border-b border-black font-bold">
                  <th className="border-r border-black px-2 py-1.5">S.No</th>
                  <th className="border-r border-black px-2 py-1.5">Name of Organization</th>
                  <th className="border-r border-black px-2 py-1.5">Designation</th>
                  <th className="border-r border-black px-2 py-1.5">From</th>
                  <th className="px-2 py-1.5">To</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2].map((n) => (
                  <tr key={n} className="border-b border-black last:border-b-0">
                    <td className="border-r border-black px-2 py-2.5">{n}</td>
                    <td className="border-r border-black px-2 py-2.5" />
                    <td className="border-r border-black px-2 py-2.5" />
                    <td className="border-r border-black px-2 py-2.5" />
                    <td className="px-2 py-2.5" />
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[12px] italic text-black">
            I hereby declare that the information provided by me is true. I agree with the rules
            and regulations given by the University.
          </p>
          <div className="flex flex-col items-end pt-2">
            <img
              src="/signatures/guide-sign.png"
              alt="Signature of Proposed Guide"
              className="mb-1 h-12 w-auto object-contain grayscale contrast-125 mix-blend-multiply"
            />
            <p className="border-t border-black pt-1 text-[12px] font-bold text-black">
              Signature (Proposed Guide)
            </p>
          </div>

          <div className="border-t border-black pt-4">
            <p className="text-[12px] font-bold uppercase text-black underline">(For Office Use)</p>
            <div className="mt-2 overflow-x-auto border border-black">
              <table className="min-w-full border-collapse text-left text-[12px] text-black">
                <thead>
                  <tr className="border-b border-black font-bold">
                    <th className="border-r border-black px-2 py-1.5">Sl. No</th>
                    <th className="border-r border-black px-2 py-1.5">Document Verified</th>
                    <th className="border-r border-black px-2 py-1.5">Yes</th>
                    <th className="px-2 py-1.5">No</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    'Qualification',
                    'Experience',
                    'PAN Card (in case of Domestic Guide)',
                    'Passport (in case of Foreign Guide)',
                    'Approved for Department / Specialization',
                  ].map((item, idx) => (
                    <tr key={item} className="border-b border-black last:border-b-0">
                      <td className="border-r border-black px-2 py-1.5">{idx + 1}</td>
                      <td className="border-r border-black px-2 py-1.5">{item}</td>
                      <td className="border-r border-black px-2 py-1.5" />
                      <td className="px-2 py-1.5" />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-8 flex justify-between text-[12px] font-bold text-black">
              <span>Signature (Faculty in-charge)</span>
              <span>Signature (Project Steering Committee)</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
