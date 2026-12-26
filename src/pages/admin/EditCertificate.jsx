import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import CertificateForm from './CertificateForm.jsx';
import { getCertificateById, updateCertificate } from '../../services/certificateService.js';
import { TableSkeleton } from '../../components/Skeleton.jsx';

export default function EditCertificate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getCertificateById(id)
      .then(setRecord)
      .catch((err) => {
        toast.error(err.message);
        navigate('/admin/certificates');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  async function onSubmit(payload) {
    setSubmitting(true);
    try {
      await updateCertificate(id, payload);
      toast.success('Certificate updated');
      navigate('/admin/certificates');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <TableSkeleton />;
  if (!record) return null;

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Edit certificate</h1>
      <CertificateForm
        initial={record}
        onSubmit={onSubmit}
        submitting={submitting}
        submitLabel="Save changes"
      />
    </div>
  );
}
