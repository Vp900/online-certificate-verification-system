import { isSupabaseConfigured, supabase } from '../lib/supabaseClient.js';
import { localStore, uid } from '../lib/localStore.js';

export async function verifyCertificate(certificateId) {
  const cleanId = certificateId.trim().toUpperCase();

  if (!isSupabaseConfigured) {
    const cert = localStore
      .getCertificates()
      .find((c) => c.certificate_id.toUpperCase() === cleanId);

    const status = !cert ? 'not_found' : cert.status === 'revoked' ? 'revoked' : 'verified';

    const logs = localStore.getLogs();
    localStore.setLogs([
      {
        id: uid(),
        certificate_id: cleanId,
        verification_status: status,
        created_at: new Date().toISOString(),
      },
      ...logs,
    ]);

    return {
      status,
      certificate: cert
        ? {
            certificate_id: cert.certificate_id,
            student_name: cert.student_name,
            certificate_title: cert.certificate_title,
            course_name: cert.course_name,
            issuing_organization: cert.issuing_organization,
            issue_date: cert.issue_date,
          }
        : null,
    };
  }

  const { data, error } = await supabase.rpc('verify_certificate', {
    p_id: certificateId.trim(),
  });

  if (error) throw new Error(error.message);
  return data;
}

export async function listVerificationLogs() {
  if (!isSupabaseConfigured) {
    return [...localStore.getLogs()]
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 200);
  }

  const { data, error } = await supabase
    .from('verification_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);

  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function countVerificationLogs() {
  if (!isSupabaseConfigured) {
    return localStore.getLogs().length;
  }

  const { count, error } = await supabase
    .from('verification_logs')
    .select('*', { count: 'exact', head: true });
  if (error) throw new Error(error.message);
  return count ?? 0;
}
