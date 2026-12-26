import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Search, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import CertificateResult from '../components/CertificateResult.jsx';
import Skeleton from '../components/Skeleton.jsx';
import Reveal from '../components/Reveal.jsx';
import { verifyCertificate } from '../services/verificationService.js';

const SAMPLES = ['CERT-2026-001', 'CERT-2026-002', 'CERT-2026-003'];

export default function Verify() {
  const { certificateId: routeId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialId = routeId || searchParams.get('id') || '';
  const [certificateId, setCertificateId] = useState(initialId);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    setCertificateId(initialId);
    if (initialId) {
      runVerify(initialId);
    } else {
      setResult(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialId]);

  async function runVerify(id) {
    setLoading(true);
    setResult(null);
    try {
      const data = await verifyCertificate(id);
      setResult(data);
    } catch (err) {
      toast.error(err.message || 'Verification failed.');
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(event) {
    event.preventDefault();
    const id = certificateId.trim();
    if (!id) {
      toast.error('Enter a Certificate ID.');
      return;
    }
    navigate(`/verify/${encodeURIComponent(id)}`);
  }

  return (
    <div className="bg-grid-pattern min-h-[calc(100vh-140px)] py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              Public Verification
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-5xl">
              Verify a certificate
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-500 sm:text-base">
              Enter the Certificate ID printed on the document, or scan its QR code to check live
              authenticity.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <form
            onSubmit={onSubmit}
            className="card mt-8 flex flex-col gap-3 p-3 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className="input pl-10 font-mono"
                value={certificateId}
                onChange={(e) => setCertificateId(e.target.value)}
                placeholder="CERT-2026-001"
                aria-label="Certificate ID"
              />
            </div>
            <button type="submit" className="btn-primary whitespace-nowrap px-6 py-2.5" disabled={loading}>
              <Search className="h-4 w-4" />
              {loading ? 'Checking…' : 'Verify'}
            </button>
          </form>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
            <span>Try sample IDs:</span>
            {SAMPLES.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => navigate(`/verify/${encodeURIComponent(id)}`)}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono font-semibold text-brand-700 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-50"
              >
                {id}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8">
          {loading && (
            <div className="card space-y-4">
              <Skeleton className="mx-auto h-14 w-14 rounded-full" />
              <Skeleton className="mx-auto h-6 w-44" />
              <Skeleton className="h-28 w-full" />
            </div>
          )}
          {!loading && result && (
            <div className="animate-fade-in-up">
              <CertificateResult result={result} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
