import { Ban, CircleX, ShieldCheck } from 'lucide-react';
import StatusBadge from './StatusBadge.jsx';
import QRCodeCard from './QRCodeCard.jsx';

function formatDate(value) {
  if (!value) return '—';
  return new Date(`${value}T00:00:00`).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function CertificateResult({ result }) {
  if (!result) return null;

  if (result.status === 'not_found') {
    return (
      <div className="card border-slate-200 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
          <CircleX className="h-8 w-8" />
        </div>
        <h3 className="mt-4 text-xl font-extrabold tracking-wide text-slate-800">
          CERTIFICATE NOT FOUND
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
          No certificate matches that ID in our registry. Double-check the ID and try again.
        </p>
      </div>
    );
  }

  const cert = result.certificate;
  const revoked = result.status === 'revoked';

  return (
    <div
      className={`card overflow-hidden p-0 ${
        revoked ? 'border-rose-200' : 'border-emerald-200'
      }`}
    >
      <div
        className={`px-6 py-6 text-center ${
          revoked
            ? 'bg-gradient-to-r from-rose-600 to-red-600 text-white'
            : 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white'
        }`}
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
          {revoked ? <Ban className="h-8 w-8" /> : <ShieldCheck className="h-8 w-8" />}
        </div>
        <h3 className="mt-3 text-xl font-extrabold tracking-wider">
          {revoked ? 'CERTIFICATE REVOKED' : 'CERTIFICATE VERIFIED'}
        </h3>
        <p className="mt-1 text-sm text-white/90">
          {revoked
            ? 'This certificate was issued but is no longer valid.'
            : 'This credential is authentic and currently active.'}
        </p>
      </div>

      <div className="grid gap-6 p-6 md:grid-cols-[1fr_auto] md:items-start">
        <dl className="grid gap-3.5 sm:grid-cols-2">
          <Item label="Certificate ID" value={cert.certificate_id} mono />
          <Item
            label="Status"
            value={<StatusBadge status={revoked ? 'revoked' : 'verified'} />}
          />
          <Item label="Certificate holder" value={cert.student_name} />
          <Item label="Certificate title" value={cert.certificate_title} />
          <Item label="Course name" value={cert.course_name} />
          <Item label="Issuing organization" value={cert.issuing_organization} />
          <Item label="Issue date" value={formatDate(cert.issue_date)} />
        </dl>

        <div className="flex justify-center">
          <QRCodeCard certificateId={cert.certificate_id} />
        </div>
      </div>
    </div>
  );
}

function Item({ label, value, mono = false }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3 text-left transition hover:border-slate-200 hover:bg-slate-50">
      <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{label}</dt>
      <dd
        className={`mt-1 text-sm font-semibold text-slate-800 ${
          mono ? 'font-mono text-brand-700' : ''
        }`}
      >
        {value}
      </dd>
    </div>
  );
}
