import { Link } from 'react-router-dom';
import { ArrowLeft, SearchX } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="bg-grid-pattern flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="card max-w-md text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
          <SearchX className="h-7 w-7" />
        </div>
        <p className="mt-4 font-mono text-sm font-bold text-brand-600">ERROR 404</p>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">Page not found</h1>
        <p className="mt-2 text-sm text-slate-500">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn-primary mt-6 w-full">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
