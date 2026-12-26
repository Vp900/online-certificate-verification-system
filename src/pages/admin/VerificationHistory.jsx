import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import StatusBadge from '../../components/StatusBadge.jsx';
import { TableSkeleton } from '../../components/Skeleton.jsx';
import { listVerificationLogs } from '../../services/verificationService.js';

export default function VerificationHistory() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listVerificationLogs()
      .then(setRows)
      .catch((err) => toast.error(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="animate-fade-in-up">
      <h1 className="text-2xl font-extrabold text-slate-900">Verification history</h1>
      <p className="mt-1 text-sm text-slate-500">
        Latest public lookup attempts, including invalid or revoked IDs.
      </p>
      <div className="card mt-6 overflow-hidden p-0">
        {loading ? (
          <div className="p-6">
            <TableSkeleton />
          </div>
        ) : rows.length === 0 ? (
          <p className="p-10 text-center text-sm text-slate-500">No verification attempts yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-slate-200/80 bg-slate-50/90 text-xs font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Certificate ID</th>
                  <th className="px-5 py-3.5">Result</th>
                  <th className="px-5 py-3.5">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr key={row.id} className="transition hover:bg-slate-50/80">
                    <td className="px-5 py-3.5 font-mono font-semibold text-slate-800">
                      {row.certificate_id}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={row.verification_status} />
                    </td>
                    <td className="px-5 py-3.5 text-slate-500">
                      {new Date(row.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
