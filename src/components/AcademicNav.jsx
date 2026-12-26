import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, FileCheck, FileText, Mic, Printer } from 'lucide-react';

const STORAGE_KEY = 'certiverify_academic_meta_v1';

const DEFAULT_META = {
  studentName: 'Vikas Pal',
  rollNo: '231450XXXX',
  guideName: 'Dr. / Prof. [Guide Name]',
  guideDesignation: 'Assistant Professor / Senior Engineer',
  guideOrganization: 'Department of Computer Applications',
  sessionYear: '2025-2026',
  monthYear: 'December 2026',
  cityState: 'Jaipur, Rajasthan',
};

export function useAcademicMeta() {
  const [meta, setMeta] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...DEFAULT_META, ...JSON.parse(saved) } : DEFAULT_META;
    } catch {
      return DEFAULT_META;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(meta));
    } catch {
      // ignore storage errors
    }
  }, [meta]);

  function updateField(field) {
    return (e) => setMeta((prev) => ({ ...prev, [field]: e.target.value }));
  }

  return { meta, updateField };
}

const tabs = [
  { to: '/documents', label: 'Tech Docs', icon: BookOpen },
  { to: '/synopsis', label: 'Phase I: Synopsis', icon: FileCheck },
  { to: '/report', label: 'Phase II: Full Report', icon: FileText },
  { to: '/viva', label: 'PPT & Viva Script', icon: Mic },
];

export default function AcademicNav({ meta, updateField, showMetaForm = true }) {
  const { pathname } = useLocation();

  return (
    <div className="mb-8 space-y-4 print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-2.5 shadow-sm">
        <div className="flex flex-wrap items-center gap-1.5">
          {tabs.map((tab) => {
            const active = pathname === tab.to;
            return (
              <Link
                key={tab.to}
                to={tab.to}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </Link>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="btn-primary px-4 py-2 text-xs sm:text-sm"
        >
          <Printer className="h-4 w-4" />
          Print / Save PDF
        </button>
      </div>

      {showMetaForm && meta && updateField && (
        <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/50 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Customize Student & Guide Details (Auto-fills Cover Page, Bonafide, Declaration & Synopsis)
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <input
              className="input bg-white text-xs"
              placeholder="Student Full Name"
              value={meta.studentName}
              onChange={updateField('studentName')}
              aria-label="Student Full Name"
            />
            <input
              className="input bg-white text-xs"
              placeholder="Registration / Roll No."
              value={meta.rollNo}
              onChange={updateField('rollNo')}
              aria-label="Registration Number"
            />
            <input
              className="input bg-white text-xs"
              placeholder="Project Guide Name"
              value={meta.guideName}
              onChange={updateField('guideName')}
              aria-label="Project Guide Name"
            />
            <input
              className="input bg-white text-xs"
              placeholder="Month & Year (e.g. December 2026)"
              value={meta.monthYear}
              onChange={updateField('monthYear')}
              aria-label="Month and Year"
            />
            <input
              className="input bg-white text-xs"
              placeholder="Guide Designation"
              value={meta.guideDesignation}
              onChange={updateField('guideDesignation')}
              aria-label="Guide Designation"
            />
            <input
              className="input bg-white text-xs"
              placeholder="Guide Department / Organization"
              value={meta.guideOrganization}
              onChange={updateField('guideOrganization')}
              aria-label="Guide Organization"
            />
            <input
              className="input bg-white text-xs"
              placeholder="Academic Session (e.g. 2025-2026)"
              value={meta.sessionYear}
              onChange={updateField('sessionYear')}
              aria-label="Academic Session"
            />
            <input
              className="input bg-white text-xs"
              placeholder="City, State"
              value={meta.cityState}
              onChange={updateField('cityState')}
              aria-label="City and State"
            />
          </div>
        </div>
      )}
    </div>
  );
}
