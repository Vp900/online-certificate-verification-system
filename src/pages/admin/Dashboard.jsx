import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Ban, Files, History, Mail, PlusCircle, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { CardSkeleton } from '../../components/Skeleton.jsx';
import { getDashboardStats } from '../../services/dashboardService.js';

const cards = [
  {
    key: 'totalCertificates',
    label: 'Total Certificates',
    icon: Files,
    tone: 'from-brand-500 to-indigo-600',
  },
  {
    key: 'activeCertificates',
    label: 'Active Certificates',
    icon: Award,
    tone: 'from-emerald-500 to-teal-600',
  },
  {
    key: 'revokedCertificates',
    label: 'Revoked Certificates',
    icon: Ban,
    tone: 'from-rose-500 to-red-600',
  },
  {
    key: 'totalVerifications',
    label: 'Verification Attempts',
    icon: ShieldCheck,
    tone: 'from-sky-500 to-blue-600',
  },
  {
    key: 'totalMessages',
    label: 'Contact Messages',
    icon: Mail,
    tone: 'from-amber-500 to-orange-600',
  },
];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats()
      .then(setStats)
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="animate-fade-in-up space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">
            Overview of issued certificates, public verifications, and inbox messages.
          </p>
        </div>
        <Link to="/admin/certificates/new" className="btn-primary">
          <PlusCircle className="h-4 w-4" />
          Issue Certificate
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {loading
          ? cards.map((card) => <CardSkeleton key={card.key} />)
          : cards.map((card) => (
              <div key={card.key} className="card-hover">
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${card.tone} text-white shadow-md`}
                >
                  <card.icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-3xl font-extrabold text-slate-900">
                  {stats?.[card.key] ?? 0}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-500">{card.label}</p>
              </div>
            ))}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Link to="/admin/certificates/new" className="card-hover flex items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <PlusCircle className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">Add New Certificate</h2>
            <p className="text-xs text-slate-500">Generate ID & QR code</p>
          </div>
        </Link>

        <Link to="/admin/certificates" className="card-hover flex items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Files className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">Manage Registry</h2>
            <p className="text-xs text-slate-500">Edit, revoke, or view QR</p>
          </div>
        </Link>

        <Link to="/admin/history" className="card-hover flex items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
            <History className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">Verification Logs</h2>
            <p className="text-xs text-slate-500">Track public lookups</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
