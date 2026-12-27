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

        {/* PAGE 1: Header, Student Details, Title & Introduction */}
        <article
          style={timesStyle}
          className="space-y-5 border border-black bg-white p-8 text-[12px] leading-6 text-black sm:p-10 print:border-0 print:p-0"
        >
          <div className="border-b border-black pb-3 text-center">
            <p className="text-[12px] font-bold uppercase tracking-wide text-black">
              Manipal University Jaipur · Centre for Distance and Online Education (CDOE)
            </p>
            <h1 className="mt-1.5 text-[14px] font-bold uppercase tracking-wide text-black">
              Project Synopsis (Format-2 / Annexure II)
            </h1>
            <p className="mt-1 text-[12px] font-bold text-black">
              Course: Project (DCA3202) · Bachelor of Computer Application (BCA)
            </p>
          </div>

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

          <section className="space-y-3">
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
                2. Introduction &amp; Background of the Study
              </h3>
              <p className="mt-1.5 text-justify text-[12px] leading-6 text-black">
                Almost every college, training center, and skill institute hands out certificates
                when a student finishes a course, internship, or workshop. For years, these
                certificates were printed on paper with a stamp and a signature. Today, most
                organizations email them as PDF files. While sharing a PDF is convenient for
                students, it has created a serious trust problem for employers and universities.
                Anyone with basic knowledge of image or PDF editing tools can alter a name, change
                a grade, or adjust an issue date in a matter of minutes.
              </p>
              <p className="mt-2 text-justify text-[12px] leading-6 text-black">
                When a company HR team or a university admission office receives a certificate, they
                often have no simple way to check whether it is genuine. They either accept the
                document on faith or send an email to the issuing institute and wait days—sometimes
                weeks—for someone in the admin office to look up an old register or spreadsheet and
                reply. During peak hiring or admission seasons, this manual back-and-forth slows
                down decisions for both the student and the verifier.
              </p>
              <p className="mt-2 text-justify text-[12px] leading-6 text-black">
                This project, <strong>Online Certificate Verification System (CertiVerify)</strong>,
                was planned to solve that exact everyday bottleneck. Instead of relying on static
                files alone, every certificate is stored in a central cloud database under a unique
                serial number such as <strong>CERT-2026-001</strong>. Each record also generates a
                scannable QR code linked to a public verification page. Any employer, recruiter, or
                college official can open the link or type the ID and confirm within seconds whether
                the credential is valid, revoked, or missing from the registry.
              </p>
            </div>
          </section>

          {/* PAGE 2: Problem Statement & Literature Review */}
          <section className="space-y-3 pt-4 print:break-before-page">
            <div>
              <h3 className="text-[12px] font-bold text-black">3. Statement of the Problem</h3>
              <p className="mt-1.5 text-justify text-[12px] leading-6 text-black">
                Small and mid-sized educational institutes rarely have the budget or technical staff
                to run custom verification servers. Because of this, four practical problems keep
                coming up:
              </p>
              <ul className="mt-1.5 list-disc space-y-1.5 pl-5 text-justify text-[12px] leading-6 text-black">
                <li>
                  <strong>Slow Manual Confirmation:</strong> Verifiers have to write emails or make
                  phone calls to the registrar&apos;s office, which wastes staff hours on repetitive
                  lookups.
                </li>
                <li>
                  <strong>Easy Document Tampering:</strong> A forged PDF looks almost identical to
                  an original copy unless it is checked against a live source of truth.
                </li>
                <li>
                  <strong>No Revocation Visibility:</strong> If a certificate is cancelled later due
                  to a clerical error or academic misconduct, a printed or PDF copy still looks
                  valid on paper.
                </li>
                <li>
                  <strong>Data Privacy Risks:</strong> Putting raw student spreadsheets online is
                  unsafe because private contact details or internal records should never be exposed
                  to the public.
                </li>
              </ul>
            </div>

            <div className="pt-2">
              <h3 className="text-[12px] font-bold text-black">
                4. Review of Literature &amp; Existing Systems
              </h3>
              <p className="mt-1.5 text-justify text-[12px] leading-6 text-black">
                Before designing CertiVerify, I reviewed how different organizations currently
                verify academic records. Broadly, existing approaches fall into three groups:
                manual office verification, traditional PHP/MySQL web portals, and blockchain-based
                credential platforms.
              </p>
              <p className="mt-2 text-justify text-[12px] leading-6 text-black">
                Manual office verification is still the most common practice in smaller colleges.
                While it requires no software setup, it does not scale when hundreds of alumni
                apply for jobs at the same time. Traditional PHP/MySQL portals solve the lookup
                speed issue, yet many older student projects built with basic server scripts lack
                proper row-level database protection, mobile-friendly layouts, or QR scanning.
              </p>
              <p className="mt-2 text-justify text-[12px] leading-6 text-black">
                On the other end, blockchain-based certificate systems (such as Ethereum or
                Hyperledger prototypes) offer strong immutability, but they bring transaction fees,
                cryptographic wallet management, and high setup complexity that most colleges do
                not want to maintain. A practical middle ground is a serverless relational database
                (PostgreSQL via Supabase) paired with strict Row Level Security (RLS) and a clean
                React web interface. That gives institutes database-level safety and instant QR
                verification at near-zero hosting cost.
              </p>

              <div className="mt-3 overflow-x-auto border border-black">
                <table className="min-w-full border-collapse text-left text-[12px] text-black">
                  <thead>
                    <tr className="border-b border-black font-bold">
                      <th className="border-r border-black px-2.5 py-2">Feature / Aspect</th>
                      <th className="border-r border-black px-2.5 py-2">Manual Verification</th>
                      <th className="border-r border-black px-2.5 py-2">Legacy Web Portal</th>
                      <th className="px-2.5 py-2">CertiVerify (Proposed)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-black">
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">Lookup Time</td>
                      <td className="border-r border-black px-2.5 py-1.5">2 to 7 working days</td>
                      <td className="border-r border-black px-2.5 py-1.5">Few seconds</td>
                      <td className="px-2.5 py-1.5 font-bold">Under 1 second</td>
                    </tr>
                    <tr className="border-b border-black">
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">QR Code Support</td>
                      <td className="border-r border-black px-2.5 py-1.5">No</td>
                      <td className="border-r border-black px-2.5 py-1.5">Usually absent</td>
                      <td className="px-2.5 py-1.5 font-bold">Automatic per ID</td>
                    </tr>
                    <tr className="border-b border-black">
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">Revocation Control</td>
                      <td className="border-r border-black px-2.5 py-1.5">Manual notice only</td>
                      <td className="border-r border-black px-2.5 py-1.5">Limited</td>
                      <td className="px-2.5 py-1.5 font-bold">Real-time toggle</td>
                    </tr>
                    <tr className="border-b border-black">
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">Audit Logging</td>
                      <td className="border-r border-black px-2.5 py-1.5">Paper register</td>
                      <td className="border-r border-black px-2.5 py-1.5">Optional</td>
                      <td className="px-2.5 py-1.5 font-bold">Automatic DB log</td>
                    </tr>
                    <tr>
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">Access Security</td>
                      <td className="border-r border-black px-2.5 py-1.5">Physical lock</td>
                      <td className="border-r border-black px-2.5 py-1.5">App-level checks</td>
                      <td className="px-2.5 py-1.5 font-bold">PostgreSQL RLS + RPC</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* PAGE 3: Objectives, Scope & Beneficiaries */}
          <section className="space-y-4 pt-4 print:break-before-page">
            <div>
              <h3 className="text-[12px] font-bold text-black">5. Objectives of the Study</h3>
              <p className="mt-1.5 text-justify text-[12px] leading-6 text-black">
                The main goal of this project is to build a dependable, easy-to-use verification
                portal that works smoothly on phones as well as desktop computers. Specifically,
                the system aims:
              </p>
              <ul className="mt-1.5 list-disc space-y-1.5 pl-5 text-justify text-[12px] leading-6 text-black">
                <li>
                  <strong>To design and build</strong> a responsive web application where any
                  visitor can check a certificate&apos;s authenticity without creating an account.
                </li>
                <li>
                  <strong>To maintain</strong> a structured PostgreSQL registry with enforced
                  certificate ID formatting (CERT-YYYY-NNN) so duplicate or malformed IDs are
                  rejected at the database level.
                </li>
                <li>
                  <strong>To generate</strong> a unique QR code for every certificate so recruiters
                  can scan directly from a printed copy or PDF.
                </li>
                <li>
                  <strong>To protect</strong> administrative operations (creating, editing, revoking,
                  and deleting certificates) behind authenticated sessions and Row Level Security
                  (RLS).
                </li>
                <li>
                  <strong>To record</strong> every public verification attempt—including valid,
                  revoked, and invalid IDs—in a verification log for administrative review.
                </li>
                <li>
                  <strong>To provide</strong> a built-in contact form so institutions or students
                  can raise verification queries directly to the admin inbox.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-bold text-black">
                6. Scope &amp; Target Beneficiaries
              </h3>
              <p className="mt-1.5 text-justify text-[12px] leading-6 text-black">
                CertiVerify is scoped around two distinct user roles: <strong>Public Visitors</strong>{' '}
                and <strong>Authorized Administrators</strong>. Public visitors do not register or
                log in; they can browse informational pages, enter a Certificate ID, scan a QR link,
                and submit a support message. Administrators sign in through a protected login route
                and gain access to a workspace showing summary statistics, certificate management
                tools, verification history, contact messages, and profile settings.
              </p>
              <p className="mt-2 text-justify text-[12px] leading-6 text-black">
                Three groups directly benefit from this system:
              </p>
              <ul className="mt-1 list-disc space-y-1 pl-5 text-[12px] leading-6 text-black">
                <li>
                  <strong>Students &amp; Graduates:</strong> Can share a clean verification link or
                  QR code on their resume and LinkedIn profile to prove their credentials.
                </li>
                <li>
                  <strong>Employers &amp; Universities:</strong> Can confirm applicant certificates
                  immediately at any hour without waiting on office working hours.
                </li>
                <li>
                  <strong>Issuing Organizations:</strong> Save staff time, prevent reputation loss
                  from fake certificates, and keep a clean digital record of all issued awards.
                </li>
              </ul>
            </div>
          </section>

          {/* PAGE 4: Research & Development Methodology */}
          <section className="space-y-4 pt-4 print:break-before-page">
            <div>
              <h3 className="text-[12px] font-bold text-black">
                7. Research &amp; Software Development Methodology
              </h3>
              <p className="mt-1.5 text-justify text-[12px] leading-6 text-black">
                For building CertiVerify, I followed an iterative Software Development Life Cycle
                (SDLC) model. Rather than writing the entire application in one long stretch, the
                work was divided into clear stages so each layer could be tested before moving to
                the next:
              </p>
              <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-justify text-[12px] leading-6 text-black">
                <li>
                  <strong>Requirement Gathering:</strong> Listed all essential fields found on real
                  academic certificates (Certificate ID, Holder Name, Title, Course Name, Issuing
                  Body, Issue Date, and Status) and identified admin workflows.
                </li>
                <li>
                  <strong>Database &amp; Security Design:</strong> Created the PostgreSQL schema
                  with four tables (<code>admin_profiles</code>, <code>certificates</code>,{' '}
                  <code>verification_logs</code>, and <code>contact_messages</code>) and wrote
                  database-level RLS policies.
                </li>
                <li>
                  <strong>Frontend Component Engineering:</strong> Built reusable React components
                  for public lookup, QR rendering, modals, status badges, and admin tables using
                  Tailwind CSS.
                </li>
                <li>
                  <strong>Service Integration:</strong> Connected the React frontend to Supabase
                  APIs and stored procedures (<code>verify_certificate</code> and{' '}
                  <code>next_certificate_id</code>).
                </li>
                <li>
                  <strong>Testing &amp; Cloud Deployment:</strong> Tested valid, revoked, and
                  missing ID cases, verified admin authorization, and deployed the production build
                  to Vercel.
                </li>
              </ol>
            </div>

            <div>
              <h3 className="text-[12px] font-bold text-black">
                8. Feasibility Study (Technical, Economic &amp; Operational)
              </h3>
              <p className="mt-1.5 text-justify text-[12px] leading-6 text-black">
                <strong>Technical Feasibility:</strong> The application uses widely adopted open
                standards—JavaScript (React 19), Vite 6, Tailwind CSS, and PostgreSQL. All tools
                have stable documentation and run in any modern web browser without plugins.
              </p>
              <p className="mt-1.5 text-justify text-[12px] leading-6 text-black">
                <strong>Economic Feasibility:</strong> No paid software licenses or dedicated
                physical servers are needed. Both Vercel (for frontend hosting) and Supabase (for
                managed PostgreSQL and authentication) provide generous free tiers suitable for
                academic and small-institute workloads.
              </p>
              <p className="mt-1.5 text-justify text-[12px] leading-6 text-black">
                <strong>Operational Feasibility:</strong> Verifiers only need to type an ID or scan
                a QR code, and admins use simple forms with automatic ID generation. No special
                technical training is required to operate the portal.
              </p>
            </div>
          </section>

          {/* PAGE 5: System Architecture, Modules & Database Design */}
          <section className="space-y-4 pt-4 print:break-before-page">
            <div>
              <h3 className="text-[12px] font-bold text-black">
                9. System Architecture &amp; Module Description
              </h3>
              <p className="mt-1.5 text-justify text-[12px] leading-6 text-black">
                CertiVerify uses a three-tier serverless architecture:
              </p>
              <ul className="mt-1.5 list-disc space-y-1.5 pl-5 text-justify text-[12px] leading-6 text-black">
                <li>
                  <strong>Presentation Layer (React SPA):</strong> Handles routing across public
                  pages (Home, Verify, About, Contact) and protected admin pages (Dashboard, Add
                  Certificate, Manage Certificates, Edit Certificate, Verification History, Contact
                  Messages, and Settings).
                </li>
                <li>
                  <strong>Application &amp; Auth Layer (Supabase Client):</strong> Manages session
                  tokens, login verification against <code>admin_profiles</code>, and calls to
                  PostgreSQL RPC endpoints.
                </li>
                <li>
                  <strong>Data &amp; Security Layer (PostgreSQL + RLS):</strong> Stores records
                  persistently and enforces strict access rules so anonymous users can only invoke{' '}
                  <code>verify_certificate(p_id)</code> and insert into <code>contact_messages</code>.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12px] font-bold text-black">
                10. Database Tables &amp; Security Model
              </h3>
              <div className="mt-2 overflow-x-auto border border-black">
                <table className="min-w-full border-collapse text-left text-[12px] text-black">
                  <thead>
                    <tr className="border-b border-black font-bold">
                      <th className="border-r border-black px-2.5 py-2">Table Name</th>
                      <th className="border-r border-black px-2.5 py-2">Key Columns</th>
                      <th className="px-2.5 py-2">Access Policy (RLS)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-black">
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">
                        admin_profiles
                      </td>
                      <td className="border-r border-black px-2.5 py-1.5">
                        id (FK auth.users), full_name, email, created_at
                      </td>
                      <td className="px-2.5 py-1.5">Admin read/update only; no public access</td>
                    </tr>
                    <tr className="border-b border-black">
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">
                        certificates
                      </td>
                      <td className="border-r border-black px-2.5 py-1.5">
                        id, certificate_id, student_name, certificate_title, course_name,
                        issuing_organization, issue_date, status
                      </td>
                      <td className="px-2.5 py-1.5">
                        Admin full CRUD; public reads only via RPC
                      </td>
                    </tr>
                    <tr className="border-b border-black">
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">
                        verification_logs
                      </td>
                      <td className="border-r border-black px-2.5 py-1.5">
                        id, certificate_id, verification_status, created_at
                      </td>
                      <td className="px-2.5 py-1.5">
                        Inserted by RPC; read by admins only
                      </td>
                    </tr>
                    <tr>
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">
                        contact_messages
                      </td>
                      <td className="border-r border-black px-2.5 py-1.5">
                        id, name, email, subject, message, created_at
                      </td>
                      <td className="px-2.5 py-1.5">
                        Public insert allowed; admin read/delete
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* PAGE 6: Hardware/Software Requirements & Testing Plan */}
          <section className="space-y-4 pt-4 print:break-before-page">
            <div>
              <h3 className="text-[12px] font-bold text-black">
                11. Hardware &amp; Software Requirements
              </h3>
              <div className="mt-2 grid gap-4 sm:grid-cols-2">
                <div className="border border-black p-3">
                  <p className="font-bold text-black">Software Stack</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[12px] leading-6">
                    <li>Frontend: React 19.1.0, Vite 6.3.4, Tailwind CSS 3.4.17</li>
                    <li>Routing: React Router DOM 7.5.2</li>
                    <li>Backend &amp; DB: Supabase (PostgreSQL 15+, Auth, RLS)</li>
                    <li>QR &amp; Icons: qrcode.react, lucide-react, react-hot-toast</li>
                    <li>Hosting &amp; VCS: Vercel &amp; GitHub</li>
                  </ul>
                </div>
                <div className="border border-black p-3">
                  <p className="font-bold text-black">Hardware &amp; Client Requirements</p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[12px] leading-6">
                    <li>Developer Machine: Dual-core CPU, 4 GB+ RAM, Windows/macOS/Linux</li>
                    <li>End-User Device: Any smartphone, tablet, or desktop PC</li>
                    <li>Browser: Chrome, Edge, Firefox, or Safari (latest versions)</li>
                    <li>Network: Standard internet connection for live cloud queries</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-[12px] font-bold text-black">12. Testing &amp; Validation Plan</h3>
              <p className="mt-1.5 text-justify text-[12px] leading-6 text-black">
                The system is validated across four levels—unit checks on input validation,
                integration checks between React services and Supabase RPCs, security checks on RLS
                policies, and end-to-end user testing:
              </p>
              <div className="mt-2 overflow-x-auto border border-black">
                <table className="min-w-full border-collapse text-left text-[12px] text-black">
                  <thead>
                    <tr className="border-b border-black font-bold">
                      <th className="border-r border-black px-2.5 py-1.5">Test Scenario</th>
                      <th className="border-r border-black px-2.5 py-1.5">Input</th>
                      <th className="px-2.5 py-1.5">Expected Behavior</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-black">
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">
                        Active Certificate Check
                      </td>
                      <td className="border-r border-black px-2.5 py-1.5">CERT-2026-001</td>
                      <td className="px-2.5 py-1.5">
                        Shows VERIFIED status, student details, and QR code
                      </td>
                    </tr>
                    <tr className="border-b border-black">
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">
                        Revoked Certificate Check
                      </td>
                      <td className="border-r border-black px-2.5 py-1.5">Revoked ID</td>
                      <td className="px-2.5 py-1.5">
                        Shows CERTIFICATE REVOKED warning and logs attempt
                      </td>
                    </tr>
                    <tr className="border-b border-black">
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">
                        Unknown Certificate Check
                      </td>
                      <td className="border-r border-black px-2.5 py-1.5">CERT-2026-999</td>
                      <td className="px-2.5 py-1.5">
                        Displays CERTIFICATE NOT FOUND and logs attempt
                      </td>
                    </tr>
                    <tr>
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">
                        Admin Route Protection
                      </td>
                      <td className="border-r border-black px-2.5 py-1.5">Unauthenticated /admin</td>
                      <td className="px-2.5 py-1.5">Redirects to /admin/login</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* PAGE 7: Project Schedule, Expected Outcomes & Limitations */}
          <section className="space-y-4 pt-4 print:break-before-page">
            <div>
              <h3 className="text-[12px] font-bold text-black">
                13. Project Timeline &amp; Work Breakdown
              </h3>
              <div className="mt-2 overflow-x-auto border border-black">
                <table className="min-w-full border-collapse text-left text-[12px] text-black">
                  <thead>
                    <tr className="border-b border-black font-bold">
                      <th className="border-r border-black px-2.5 py-1.5">Phase</th>
                      <th className="border-r border-black px-2.5 py-1.5">Activity</th>
                      <th className="px-2.5 py-1.5">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-black">
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">Phase 1</td>
                      <td className="border-r border-black px-2.5 py-1.5">
                        Requirement analysis, topic finalization, and synopsis preparation
                      </td>
                      <td className="px-2.5 py-1.5">Weeks 1 – 2</td>
                    </tr>
                    <tr className="border-b border-black">
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">Phase 2</td>
                      <td className="border-r border-black px-2.5 py-1.5">
                        PostgreSQL schema, RLS policies, and RPC function design
                      </td>
                      <td className="px-2.5 py-1.5">Weeks 3 – 4</td>
                    </tr>
                    <tr className="border-b border-black">
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">Phase 3</td>
                      <td className="border-r border-black px-2.5 py-1.5">
                        React UI development, QR integration, and Admin Workspace
                      </td>
                      <td className="px-2.5 py-1.5">Weeks 5 – 8</td>
                    </tr>
                    <tr className="border-b border-black">
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">Phase 4</td>
                      <td className="border-r border-black px-2.5 py-1.5">
                        End-to-end testing, Vercel deployment, and bug fixes
                      </td>
                      <td className="px-2.5 py-1.5">Weeks 9 – 10</td>
                    </tr>
                    <tr>
                      <td className="border-r border-black px-2.5 py-1.5 font-bold">Phase 5</td>
                      <td className="border-r border-black px-2.5 py-1.5">
                        Final report preparation, presentation, and Viva-Voce
                      </td>
                      <td className="px-2.5 py-1.5">Weeks 11 – 12</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-[12px] font-bold text-black">
                14. Expected Outcomes &amp; Future Enhancements
              </h3>
              <p className="mt-1.5 text-justify text-[12px] leading-6 text-black">
                Upon completion, CertiVerify delivers a live, production-ready credential
                verification website where institutes can issue certificates in seconds and
                employers can verify them reliably from any device. In future versions, the
                platform can be extended with bulk CSV imports for graduating batches, downloadable
                signed PDF certificates, and automated email alerts to students when a new
                certificate is published.
              </p>
            </div>
          </section>

          {/* PAGE 8: References & Declaration */}
          <section className="space-y-4 pt-4 print:break-before-page">
            <div>
              <h3 className="text-[12px] font-bold text-black">
                15. References / Bibliography (APA Style)
              </h3>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-justify text-[12px] leading-6 text-black">
                <li>
                  Pressman, R. S., &amp; Maxim, B. R. (2020). <em>Software engineering: A
                  practitioner&apos;s approach</em> (9th ed.). McGraw-Hill Education.
                </li>
                <li>
                  Sommerville, I. (2016). <em>Software engineering</em> (10th ed.). Pearson
                  Education.
                </li>
                <li>
                  Meta Open Source. (2025). <em>React: The library for web and native user
                  interfaces</em>. https://react.dev
                </li>
                <li>
                  Supabase Inc. (2025). <em>Supabase PostgreSQL, Auth, and Row Level Security
                  documentation</em>. https://supabase.com/docs
                </li>
                <li>
                  Tailwind Labs. (2025). <em>Tailwind CSS framework documentation</em>.
                  https://tailwindcss.com/docs
                </li>
                <li>
                  Vercel Inc. (2025). <em>Deploying Vite single-page applications on Vercel</em>.
                  https://vercel.com/docs
                </li>
              </ul>
            </div>

            <div className="border-t border-black pt-5">
              <h2 className="text-center text-[12px] font-bold uppercase tracking-wide text-black underline">
                Declaration
              </h2>
              <p className="mt-2 text-justify text-[12px] italic leading-6 text-black">
                I hereby declare that this project synopsis is an original work carried out by me
                and has not been/will not be submitted to any other University for fulfilment of
                any course of study.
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
                    src="/signatures/guide-sign.png"
                    alt="Signature of the Student"
                    className="mb-1 h-12 w-auto object-contain grayscale contrast-125 mix-blend-multiply"
                  />
                  <p className="border-t border-black pt-1.5">
                    Signature of the Student ({meta.studentName})
                  </p>
                </div>
                <div>
                  <img
                    src="/signatures/student-sign.jpg"
                    alt="Signature of the Guide"
                    className="mb-1 h-12 w-auto object-contain grayscale contrast-125 mix-blend-multiply"
                  />
                  <p className="border-t border-black pt-1.5">
                    Signature &amp; Name of the Guide ({meta.guideName})
                  </p>
                </div>
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
