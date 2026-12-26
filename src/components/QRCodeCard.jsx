import { QRCodeSVG } from 'qrcode.react';

export default function QRCodeCard({ certificateId }) {
  const url = `${window.location.origin}/verify/${encodeURIComponent(certificateId)}`;

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 text-center shadow-sm">
      <div className="inline-block rounded-xl bg-slate-50 p-2">
        <QRCodeSVG value={url} size={140} level="M" includeMargin />
      </div>
      <p className="mt-2.5 text-xs font-medium text-slate-500">
        Scan to verify{' '}
        <span className="font-mono font-semibold text-slate-700">{certificateId}</span>
      </p>
    </div>
  );
}
