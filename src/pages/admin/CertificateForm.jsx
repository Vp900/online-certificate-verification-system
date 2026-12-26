import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { RefreshCw } from 'lucide-react';
import { nextCertificateId } from '../../services/certificateService.js';
import QRCodeCard from '../../components/QRCodeCard.jsx';

const empty = {
  certificate_id: '',
  student_name: '',
  certificate_title: '',
  course_name: '',
  issuing_organization: '',
  issue_date: '',
  description: '',
  status: 'active',
};

export default function CertificateForm({ initial, onSubmit, submitting, submitLabel }) {
  const [form, setForm] = useState({ ...empty, ...initial });
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (initial) setForm({ ...empty, ...initial });
  }, [initial]);

  function update(field) {
    return (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));
  }

  async function generateId() {
    setGenerating(true);
    try {
      const id = await nextCertificateId();
      setForm((prev) => ({ ...prev, certificate_id: id }));
    } catch (err) {
      toast.error(err.message);
    } finally {
      setGenerating(false);
    }
  }

  function validate() {
    if (!/^CERT-\d{4}-\d{3,}$/.test(form.certificate_id.trim().toUpperCase())) {
      return 'Certificate ID must look like CERT-2026-001.';
    }
    if (!form.student_name.trim()) return 'Student name is required.';
    if (!form.certificate_title.trim()) return 'Certificate title is required.';
    if (!form.course_name.trim()) return 'Course name is required.';
    if (!form.issuing_organization.trim()) return 'Issuing organization is required.';
    if (!form.issue_date) return 'Issue date is required.';
    return null;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const error = validate();
    if (error) {
      toast.error(error);
      return;
    }
    await onSubmit({
      certificate_id: form.certificate_id.trim().toUpperCase(),
      student_name: form.student_name.trim(),
      certificate_title: form.certificate_title.trim(),
      course_name: form.course_name.trim(),
      issuing_organization: form.issuing_organization.trim(),
      issue_date: form.issue_date,
      description: form.description.trim() || null,
      status: form.status,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1fr_200px]">
      <div className="card space-y-4">
        <div>
          <label className="label" htmlFor="certificate_id">
            Certificate ID
          </label>
          <div className="flex gap-2">
            <input
              id="certificate_id"
              className="input"
              value={form.certificate_id}
              onChange={update('certificate_id')}
              placeholder="CERT-2026-001"
              required
            />
            <button type="button" className="btn-secondary shrink-0" onClick={generateId} disabled={generating}>
              <RefreshCw className={`h-4 w-4 ${generating ? 'animate-spin' : ''}`} />
              Generate
            </button>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="student_name" label="Student name" value={form.student_name} onChange={update('student_name')} />
          <Field
            id="certificate_title"
            label="Certificate title"
            value={form.certificate_title}
            onChange={update('certificate_title')}
          />
          <Field id="course_name" label="Course name" value={form.course_name} onChange={update('course_name')} />
          <Field
            id="issuing_organization"
            label="Issuing organization"
            value={form.issuing_organization}
            onChange={update('issuing_organization')}
          />
          <div>
            <label className="label" htmlFor="issue_date">
              Issue date
            </label>
            <input
              id="issue_date"
              type="date"
              className="input"
              value={form.issue_date}
              onChange={update('issue_date')}
              required
            />
          </div>
          <div>
            <label className="label" htmlFor="status">
              Status
            </label>
            <select id="status" className="input" value={form.status} onChange={update('status')}>
              <option value="active">Active</option>
              <option value="revoked">Revoked</option>
            </select>
          </div>
        </div>
        <div>
          <label className="label" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            className="input min-h-28"
            value={form.description || ''}
            onChange={update('description')}
          />
        </div>
        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? 'Saving…' : submitLabel}
        </button>
      </div>
      <div className="space-y-4">
        {form.certificate_id ? (
          <QRCodeCard certificateId={form.certificate_id.trim().toUpperCase()} />
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-sm text-slate-400">
            Generate an ID to preview the verification QR code.
          </div>
        )}
      </div>
    </form>
  );
}

function Field({ id, label, value, onChange }) {
  return (
    <div>
      <label className="label" htmlFor={id}>
        {label}
      </label>
      <input id={id} className="input" value={value} onChange={onChange} required />
    </div>
  );
}
