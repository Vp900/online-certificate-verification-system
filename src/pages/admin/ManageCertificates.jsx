import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Pencil, PlusCircle, Search, Trash2 } from 'lucide-react';
import StatusBadge from '../../components/StatusBadge.jsx';
import Modal from '../../components/Modal.jsx';
import QRCodeCard from '../../components/QRCodeCard.jsx';
import { TableSkeleton } from '../../components/Skeleton.jsx';
import {
  deleteCertificate,
  listCertificates,
  setCertificateStatus,
} from '../../services/certificateService.js';

export default function ManageCertificates() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  async function load() {
    setLoading(true);
    try {
      const data = await listCertificates({ query, status });
      setRows(data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function toggleStatus(row) {
    const next = row.status === 'active' ? 'revoked' : 'active';
    try {
      await setCertificateStatus(row.id, next);
      toast.success(next === 'revoked' ? 'Certificate revoked' : 'Certificate activated');
      load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function confirmDelete() {
    try {
      await deleteCertificate(pendingDelete.id);
      toast.success('Certificate deleted');
      setPendingDelete(null);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  return (
    <div className="animate-fade-in-up">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Manage certificates</h1>
          <p className="mt-1 text-sm text-slate-500">
            Search by Certificate ID, student name, or course.
          </p>
        </div>
        <Link to="/admin/certificates/new" className="btn-primary">
          <PlusCircle className="h-4 w-4" />
          Add certificate
        </Link>
      </div>

      <form
        className="card mt-6 flex flex-col gap-3 p-3 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          load();
        }}
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            className="input pl-10"
            placeholder="Search ID, student name, or course..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="input sm:w-44"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="revoked">Revoked</option>
        </select>
        <button type="submit" className="btn-primary">
          Search
        </button>
      </form>

      <div className="card mt-6 overflow-hidden p-0">
        {loading ? (
          <div className="p-6">
            <TableSkeleton />
          </div>
        ) : rows.length === 0 ? (
          <p className="p-10 text-center text-sm text-slate-500">No certificates found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-slate-200/80 bg-slate-50/90 text-xs font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Certificate ID</th>
                  <th className="px-5 py-3.5">Student</th>
                  <th className="px-5 py-3.5">Title</th>
                  <th className="px-5 py-3.5">Issue date</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr key={row.id} className="transition hover:bg-slate-50/80">
                    <td className="px-5 py-3.5 font-mono font-semibold text-brand-700">
                      <button
                        type="button"
                        onClick={() => setSelected(row)}
                        className="hover:underline"
                      >
                        {row.certificate_id}
                      </button>
                    </td>
                    <td className="px-5 py-3.5 font-medium text-slate-800">{row.student_name}</td>
                    <td className="px-5 py-3.5 text-slate-600">{row.certificate_title}</td>
                    <td className="px-5 py-3.5 text-slate-500">{row.issue_date}</td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          className="btn-secondary px-2.5 py-1.5 text-xs"
                          onClick={() => toggleStatus(row)}
                        >
                          {row.status === 'active' ? 'Revoke' : 'Activate'}
                        </button>
                        <Link
                          to={`/admin/certificates/${row.id}/edit`}
                          className="btn-secondary px-2.5 py-1.5 text-xs"
                          aria-label="Edit"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          className="btn-danger px-2.5 py-1.5 text-xs"
                          onClick={() => setPendingDelete(row)}
                          aria-label="Delete"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal open={Boolean(selected)} title="Certificate details" onClose={() => setSelected(null)}>
        {selected && (
          <div className="grid gap-5 sm:grid-cols-[1fr_auto]">
            <dl className="space-y-2.5 text-sm">
              <Row label="ID" value={selected.certificate_id} mono />
              <Row label="Student" value={selected.student_name} />
              <Row label="Title" value={selected.certificate_title} />
              <Row label="Course" value={selected.course_name} />
              <Row label="Organization" value={selected.issuing_organization} />
              <Row label="Issue date" value={selected.issue_date} />
              <Row label="Status" value={<StatusBadge status={selected.status} />} />
              <Row label="Description" value={selected.description || '—'} />
            </dl>
            <QRCodeCard certificateId={selected.certificate_id} />
          </div>
        )}
      </Modal>

      <Modal
        open={Boolean(pendingDelete)}
        title="Delete certificate?"
        onClose={() => setPendingDelete(null)}
      >
        <p className="text-sm text-slate-600">
          This permanently removes{' '}
          <span className="font-mono font-semibold text-slate-900">
            {pendingDelete?.certificate_id}
          </span>
          . This action cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" className="btn-secondary" onClick={() => setPendingDelete(null)}>
            Cancel
          </button>
          <button type="button" className="btn-danger" onClick={confirmDelete}>
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
}

function Row({ label, value, mono = false }) {
  return (
    <div>
      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{label}</dt>
      <dd className={`font-medium text-slate-800 ${mono ? 'font-mono text-brand-700' : ''}`}>
        {value}
      </dd>
    </div>
  );
}
