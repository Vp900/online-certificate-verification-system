import { Link } from 'react-router-dom';

export default function Logo({ to = '/', compact = false, className = '', light = false }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-xl shadow-md transition-transform duration-300 group-hover:scale-105 ${
          light
            ? 'bg-white/15 ring-1 ring-white/25 backdrop-blur-md'
            : 'bg-gradient-to-br from-brand-600 to-indigo-600 shadow-brand-600/25'
        }`}
      >
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M16 5.5l9 3.3v8.1c0 5.2-3.5 9.9-9 11.4-5.5-1.5-9-6.2-9-11.4V8.8l9-3.3z"
            fill="white"
          />
          <path
            d="M12.1 16.2l2.6 2.6 5.4-5.4"
            stroke="#4f46e5"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {!compact && (
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            light ? 'text-white' : 'text-slate-900'
          }`}
        >
          Certi
          <span
            className={
              light
                ? 'text-indigo-200'
                : 'bg-gradient-to-r from-brand-600 to-indigo-500 bg-clip-text text-transparent'
            }
          >
            Verify
          </span>
        </span>
      )}
    </Link>
  );
}
