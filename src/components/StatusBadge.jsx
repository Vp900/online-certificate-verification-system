const styles = {
  active: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
  verified: 'bg-emerald-50 text-emerald-700 ring-emerald-200/80',
  revoked: 'bg-rose-50 text-rose-700 ring-rose-200/80',
  not_found: 'bg-slate-100 text-slate-600 ring-slate-200',
};

const dotStyles = {
  active: 'bg-emerald-500',
  verified: 'bg-emerald-500',
  revoked: 'bg-rose-500',
  not_found: 'bg-slate-400',
};

const labels = {
  active: 'Active',
  verified: 'Verified',
  revoked: 'Revoked',
  not_found: 'Not found',
};

export default function StatusBadge({ status }) {
  const key = status || 'not_found';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
        styles[key] ?? styles.not_found
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotStyles[key] ?? dotStyles.not_found}`} />
      {labels[key] ?? status}
    </span>
  );
}
