import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import CertificateForm from './CertificateForm.jsx';
import { createCertificate } from '../../services/certificateService.js';

export default function AddCertificate() {
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  async function onSubmit(payload) {
    setSubmitting(true);
    try {
      await createCertificate(payload);
      toast.success('Certificate created');
      navigate('/admin/certificates');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Add certificate</h1>
      <CertificateForm onSubmit={onSubmit} submitting={submitting} submitLabel="Create certificate" />
    </div>
  );
}
