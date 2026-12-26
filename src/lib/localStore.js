const KEYS = {
  CERTIFICATES: 'certiverify_local_certificates_v1',
  LOGS: 'certiverify_local_logs_v1',
  MESSAGES: 'certiverify_local_messages_v1',
  ADMIN_SESSION: 'certiverify_local_admin_session_v1',
  ADMIN_PROFILE: 'certiverify_local_admin_profile_v1',
  ADMIN_CRED: 'certiverify_local_admin_cred_v1',
};

const SEED_CERTIFICATES = [
  {
    id: '11111111-1111-4111-8111-111111111101',
    certificate_id: 'CERT-2026-001',
    student_name: 'Aarav Sharma',
    certificate_title: 'Certified Full-Stack Web Developer',
    course_name: 'Full-Stack React & Cloud Engineering',
    issuing_organization: 'CertiVerify Academy',
    issue_date: '2026-03-15',
    description: 'Awarded for completing 240 hours of hands-on full-stack development and capstone deployment.',
    status: 'active',
    created_at: '2026-03-15T10:30:00.000Z',
    updated_at: '2026-03-15T10:30:00.000Z',
  },
  {
    id: '11111111-1111-4111-8111-111111111102',
    certificate_id: 'CERT-2026-002',
    student_name: 'Priya Verma',
    certificate_title: 'Cloud Security & DevOps Specialist',
    course_name: 'Enterprise Cloud Architecture',
    issuing_organization: 'National Institute of Digital Skills',
    issue_date: '2026-05-20',
    description: 'Demonstrated mastery in cloud IAM, container security, and CI/CD automation.',
    status: 'active',
    created_at: '2026-05-20T14:15:00.000Z',
    updated_at: '2026-05-20T14:15:00.000Z',
  },
  {
    id: '11111111-1111-4111-8111-111111111103',
    certificate_id: 'CERT-2026-003',
    student_name: 'Rohan Mehta',
    certificate_title: 'Data Analytics Professional',
    course_name: 'Applied Data Science & SQL',
    issuing_organization: 'CertiVerify Academy',
    issue_date: '2026-02-10',
    description: 'Credential revoked due to administrative re-issuance.',
    status: 'revoked',
    created_at: '2026-02-10T09:00:00.000Z',
    updated_at: '2026-04-01T12:00:00.000Z',
  },
];

const SEED_LOGS = [
  {
    id: '22222222-2222-4222-8222-222222222201',
    certificate_id: 'CERT-2026-001',
    verification_status: 'verified',
    created_at: '2026-06-10T09:45:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222222202',
    certificate_id: 'CERT-2026-003',
    verification_status: 'revoked',
    created_at: '2026-06-11T16:20:00.000Z',
  },
  {
    id: '22222222-2222-4222-8222-222222222203',
    certificate_id: 'CERT-2026-999',
    verification_status: 'not_found',
    created_at: '2026-06-12T11:05:00.000Z',
  },
];

const SEED_MESSAGES = [
  {
    id: '33333333-3333-4333-8333-333333333301',
    name: 'Neha Kapoor',
    email: 'neha.kapoor@example.com',
    subject: 'University Integration Inquiry',
    message: 'Hello, we would like to verify 500+ graduate certificates through CertiVerify.',
    created_at: '2026-06-14T08:30:00.000Z',
  },
];

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function uid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export const localStore = {
  KEYS,
  getCertificates: () => readJson(KEYS.CERTIFICATES, SEED_CERTIFICATES),
  setCertificates: (rows) => writeJson(KEYS.CERTIFICATES, rows),
  getLogs: () => readJson(KEYS.LOGS, SEED_LOGS),
  setLogs: (rows) => writeJson(KEYS.LOGS, rows),
  getMessages: () => readJson(KEYS.MESSAGES, SEED_MESSAGES),
  setMessages: (rows) => writeJson(KEYS.MESSAGES, rows),
  getAdminProfile: () =>
    readJson(KEYS.ADMIN_PROFILE, {
      id: 'local-admin-001',
      full_name: 'System Administrator',
      email: 'admin@certiverify.local',
      username: 'admin',
      created_at: '2026-01-01T00:00:00.000Z',
    }),
  setAdminProfile: (profile) => writeJson(KEYS.ADMIN_PROFILE, profile),
  getAdminCred: () =>
    readJson(KEYS.ADMIN_CRED, {
      username: 'admin',
      email: 'admin@certiverify.local',
      password: 'Admin@1234',
    }),
  setAdminCred: (cred) => writeJson(KEYS.ADMIN_CRED, cred),
  isSignedIn: () => localStorage.getItem(KEYS.ADMIN_SESSION) === 'true',
  setSignedIn: (signedIn) => {
    if (signedIn) {
      localStorage.setItem(KEYS.ADMIN_SESSION, 'true');
    } else {
      localStorage.removeItem(KEYS.ADMIN_SESSION);
    }
  },
};
