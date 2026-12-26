import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Mail, Trash2 } from 'lucide-react';
import { TableSkeleton } from '../../components/Skeleton.jsx';
import { deleteContactMessage, listContactMessages } from '../../services/contactService.js';

export default function ContactMessages() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      setRows(await listContactMessages());
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function remove(id) {
    try {
      await deleteContactMessage(id);
      toast.success('Message deleted');
      load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  return (
    <div className="animate-fade-in-up">
      <h1 className="text-2xl font-extrabold text-slate-900">Contact messages</h1>
      <p className="mt-1 text-sm text-slate-500">Inbox from the public contact form.</p>
      <div className="mt-6 space-y-4">
        {loading ? (
          <TableSkeleton />
        ) : rows.length === 0 ? (
          <div className="card py-12 text-center text-sm text-slate-500">
            <Mail className="mx-auto mb-2 h-8 w-8 text-slate-300" />
            No messages yet.
          </div>
        ) : (
          rows.map((row) => (
            <article key={row.id} className="card-hover">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-bold text-slate-900">{row.subject}</h2>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                    {row.name} · {row.email} · {new Date(row.created_at).toLocaleString()}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-danger px-2.5 py-1.5 text-xs"
                  onClick={() => remove(row.id)}
                  aria-label="Delete message"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-3 whitespace-pre-wrap rounded-xl bg-slate-50 p-3.5 text-sm text-slate-700">
                {row.message}
              </p>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
