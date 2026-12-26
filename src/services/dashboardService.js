import { isSupabaseConfigured, supabase } from '../lib/supabaseClient.js';
import { localStore } from '../lib/localStore.js';

export async function getDashboardStats() {
  if (!isSupabaseConfigured) {
    const certs = localStore.getCertificates();
    const logs = localStore.getLogs();
    const messages = localStore.getMessages();
    return {
      totalCertificates: certs.length,
      activeCertificates: certs.filter((c) => c.status === 'active').length,
      revokedCertificates: certs.filter((c) => c.status === 'revoked').length,
      totalVerifications: logs.length,
      totalMessages: messages.length,
    };
  }

  const [total, active, revoked, logs, messages] = await Promise.all([
    supabase.from('certificates').select('*', { count: 'exact', head: true }),
    supabase
      .from('certificates')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'active'),
    supabase
      .from('certificates')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'revoked'),
    supabase.from('verification_logs').select('*', { count: 'exact', head: true }),
    supabase.from('contact_messages').select('*', { count: 'exact', head: true }),
  ]);

  const firstError = [total, active, revoked, logs, messages].find((r) => r.error);
  if (firstError?.error) throw new Error(firstError.error.message);

  return {
    totalCertificates: total.count ?? 0,
    activeCertificates: active.count ?? 0,
    revokedCertificates: revoked.count ?? 0,
    totalVerifications: logs.count ?? 0,
    totalMessages: messages.count ?? 0,
  };
}
