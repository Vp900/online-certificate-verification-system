export function ContextDiagram() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="mb-3 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
        Figure 4.1: Context Diagram (Level-0 DFD)
      </p>
      <svg viewBox="0 0 720 220" className="mx-auto w-full max-w-2xl" role="img" aria-label="Context Diagram">
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#4f46e5" />
          </marker>
        </defs>
        <rect x="20" y="70" width="145" height="75" rx="12" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
        <text x="92" y="102" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e1b4b">Public Visitor</text>
        <text x="92" y="122" textAnchor="middle" fontSize="11" fill="#4338ca">(Employer / Student)</text>

        <rect x="255" y="55" width="210" height="105" rx="16" fill="#4f46e5" />
        <text x="360" y="100" textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff">CertiVerify System</text>
        <text x="360" y="122" textAnchor="middle" fontSize="11" fill="#e0e7ff">Online Verification Portal</text>

        <rect x="555" y="70" width="145" height="75" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
        <text x="627" y="102" textAnchor="middle" fontSize="13" fontWeight="700" fill="#064e3b">Administrator</text>
        <text x="627" y="122" textAnchor="middle" fontSize="11" fill="#047857">(Authorized Issuer)</text>

        <line x1="165" y1="92" x2="250" y2="92" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#arrow)" />
        <text x="208" y="84" textAnchor="middle" fontSize="10" fill="#334155">Cert ID / Contact</text>

        <line x1="255" y1="125" x2="170" y2="125" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#arrow)" />
        <text x="212" y="142" textAnchor="middle" fontSize="10" fill="#334155">Verified Result</text>

        <line x1="555" y1="92" x2="470" y2="92" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#arrow)" />
        <text x="512" y="84" textAnchor="middle" fontSize="10" fill="#334155">Issue / Revoke</text>

        <line x1="465" y1="125" x2="550" y2="125" stroke="#4f46e5" strokeWidth="2" markerEnd="url(#arrow)" />
        <text x="508" y="142" textAnchor="middle" fontSize="10" fill="#334155">Logs & Analytics</text>
      </svg>
    </div>
  );
}

export function ErDiagram() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="mb-3 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
        Figure 4.2: Entity-Relationship (ER) Schema Diagram
      </p>
      <svg viewBox="0 0 740 240" className="mx-auto w-full max-w-2xl" role="img" aria-label="ER Diagram">
        <rect x="20" y="25" width="160" height="100" rx="10" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
        <rect x="20" y="25" width="160" height="28" rx="10" fill="#1e293b" />
        <text x="100" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">admin_profiles</text>
        <text x="32" y="72" fontSize="10.5" fill="#334155">PK id (uuid → auth.users)</text>
        <text x="32" y="90" fontSize="10.5" fill="#334155">full_name (text)</text>
        <text x="32" y="108" fontSize="10.5" fill="#334155">email (text unique)</text>

        <rect x="230" y="20" width="220" height="145" rx="10" fill="#f8fafc" stroke="#4f46e5" strokeWidth="2" />
        <rect x="230" y="20" width="220" height="28" rx="10" fill="#4f46e5" />
        <text x="340" y="39" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">certificates</text>
        <text x="242" y="66" fontSize="10.5" fill="#334155">PK id (uuid)</text>
        <text x="242" y="84" fontSize="10.5" fill="#334155">UK certificate_id (CERT-YYYY-NNN)</text>
        <text x="242" y="102" fontSize="10.5" fill="#334155">student_name, certificate_title</text>
        <text x="242" y="120" fontSize="10.5" fill="#334155">course_name, issuing_organization</text>
        <text x="242" y="138" fontSize="10.5" fill="#334155">issue_date, status (active|revoked)</text>

        <rect x="500" y="25" width="220" height="100" rx="10" fill="#f8fafc" stroke="#059669" strokeWidth="1.5" />
        <rect x="500" y="25" width="220" height="28" rx="10" fill="#059669" />
        <text x="610" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">verification_logs</text>
        <text x="512" y="72" fontSize="10.5" fill="#334155">PK id (uuid)</text>
        <text x="512" y="90" fontSize="10.5" fill="#334155">certificate_id (text)</text>
        <text x="512" y="108" fontSize="10.5" fill="#334155">verification_status, created_at</text>

        <rect x="230" y="180" width="220" height="50" rx="10" fill="#f8fafc" stroke="#d97706" strokeWidth="1.5" />
        <text x="340" y="200" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400e">contact_messages</text>
        <text x="340" y="218" textAnchor="middle" fontSize="10" fill="#475569">id, name, email, subject, message, created_at</text>

        <line x1="180" y1="75" x2="230" y2="75" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="205" y="68" textAnchor="middle" fontSize="9.5" fill="#64748b">1 : N</text>

        <line x1="450" y1="75" x2="500" y2="75" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="475" y="68" textAnchor="middle" fontSize="9.5" fill="#64748b">logs</text>
      </svg>
    </div>
  );
}

export function VerificationSequenceDiagram() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="mb-3 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
        Figure 4.3: Public Verification Sequence Flow
      </p>
      <svg viewBox="0 0 720 190" className="mx-auto w-full max-w-2xl" role="img" aria-label="Sequence Diagram">
        <defs>
          <marker id="seqArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#0f172a" />
          </marker>
        </defs>
        {[
          { x: 90, label: 'Visitor Browser' },
          { x: 270, label: 'React Verify Page' },
          { x: 450, label: 'Supabase RPC' },
          { x: 630, label: 'PostgreSQL DB' },
        ].map((node) => (
          <g key={node.label}>
            <rect x={node.x - 65} y="12" width="130" height="32" rx="8" fill="#eef2ff" stroke="#4f46e5" strokeWidth="1.5" />
            <text x={node.x} y="32" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e1b4b">{node.label}</text>
            <line x1={node.x} y1="44" x2={node.x} y2="175" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 3" />
          </g>
        ))}

        <line x1="90" y1="72" x2="265" y2="72" stroke="#0f172a" strokeWidth="1.5" markerEnd="url(#seqArrow)" />
        <text x="180" y="65" textAnchor="middle" fontSize="10" fill="#334155">1. Enter ID / Scan QR</text>

        <line x1="270" y1="100" x2="445" y2="100" stroke="#0f172a" strokeWidth="1.5" markerEnd="url(#seqArrow)" />
        <text x="360" y="93" textAnchor="middle" fontSize="10" fill="#334155">2. verify_certificate(p_id)</text>

        <line x1="450" y1="128" x2="625" y2="128" stroke="#0f172a" strokeWidth="1.5" markerEnd="url(#seqArrow)" />
        <text x="540" y="121" textAnchor="middle" fontSize="10" fill="#334155">3. Lookup + Insert Log</text>

        <line x1="630" y1="158" x2="95" y2="158" stroke="#059669" strokeWidth="1.5" markerEnd="url(#seqArrow)" />
        <text x="360" y="151" textAnchor="middle" fontSize="10" fontWeight="600" fill="#047857">4. Return Status (VERIFIED / REVOKED / NOT FOUND) + QR</text>
      </svg>
    </div>
  );
}

export function UseCaseDiagram() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="mb-3 text-center text-xs font-bold uppercase tracking-wider text-slate-500">
        Figure 4.4: System Use Case Diagram
      </p>
      <svg viewBox="0 0 720 250" className="mx-auto w-full max-w-2xl" role="img" aria-label="Use Case Diagram">
        <rect x="190" y="14" width="340" height="222" rx="14" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
        <text x="360" y="34" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#334155">CertiVerify System Boundary</text>

        {/* Left Actor: Public Visitor */}
        <circle cx="75" cy="88" r="14" fill="#eef2ff" stroke="#4f46e5" strokeWidth="2" />
        <line x1="75" y1="102" x2="75" y2="145" stroke="#4f46e5" strokeWidth="2" />
        <line x1="55" y1="118" x2="95" y2="118" stroke="#4f46e5" strokeWidth="2" />
        <line x1="75" y1="145" x2="58" y2="175" stroke="#4f46e5" strokeWidth="2" />
        <line x1="75" y1="145" x2="92" y2="175" stroke="#4f46e5" strokeWidth="2" />
        <text x="75" y="196" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e1b4b">Public Visitor</text>

        {/* Right Actor: Administrator */}
        <circle cx="645" cy="88" r="14" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
        <line x1="645" y1="102" x2="645" y2="145" stroke="#059669" strokeWidth="2" />
        <line x1="625" y1="118" x2="665" y2="118" stroke="#059669" strokeWidth="2" />
        <line x1="645" y1="145" x2="628" y2="175" stroke="#059669" strokeWidth="2" />
        <line x1="645" y1="145" x2="662" y2="175" stroke="#059669" strokeWidth="2" />
        <text x="645" y="196" textAnchor="middle" fontSize="11" fontWeight="700" fill="#064e3b">Administrator</text>

        {[
          { y: 66, label: 'Verify Certificate by ID / QR', actor: 'left' },
          { y: 106, label: 'Submit Contact Inquiry', actor: 'left' },
          { y: 146, label: 'Issue / Edit / Revoke Certificates', actor: 'right' },
          { y: 186, label: 'View Audit Logs & Inbox', actor: 'right' },
        ].map((uc) => (
          <g key={uc.label}>
            <ellipse cx="360" cy={uc.y} rx="135" ry="16" fill="#ffffff" stroke="#4f46e5" strokeWidth="1.5" />
            <text x="360" y={uc.y + 4} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1e293b">{uc.label}</text>
            {uc.actor === 'left' ? (
              <line x1="100" y1="115" x2="225" y2={uc.y} stroke="#64748b" strokeWidth="1.3" />
            ) : (
              <line x1="620" y1="115" x2="495" y2={uc.y} stroke="#64748b" strokeWidth="1.3" />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
