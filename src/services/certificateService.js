import { isSupabaseConfigured, supabase } from '../lib/supabaseClient.js';
import { localStore, uid } from '../lib/localStore.js';

export async function listCertificates({ query = '', status = 'all' } = {}) {
  if (!isSupabaseConfigured) {
    let rows = [...localStore.getCertificates()].sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );
    if (status !== 'all') {
      rows = rows.filter((r) => r.status === status);
    }
    const term = query.trim().toLowerCase();
    if (term) {
      rows = rows.filter(
        (r) =>
          r.certificate_id.toLowerCase().includes(term) ||
          r.student_name.toLowerCase().includes(term) ||
          r.course_name.toLowerCase().includes(term)
      );
    }
    return rows;
  }

  let request = supabase
    .from('certificates')
    .select('*')
    .order('created_at', { ascending: false });

  if (status !== 'all') {
    request = request.eq('status', status);
  }

  const term = query.trim();
  if (term) {
    request = request.or(
      `certificate_id.ilike.%${term}%,student_name.ilike.%${term}%,course_name.ilike.%${term}%`
    );
  }

  const { data, error } = await request;
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getCertificateById(id) {
  if (!isSupabaseConfigured) {
    const found = localStore.getCertificates().find((r) => r.id === id);
    if (!found) throw new Error('Certificate not found.');
    return found;
  }

  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function nextCertificateId() {
  if (!isSupabaseConfigured) {
    const year = new Date().getFullYear();
    const prefix = `CERT-${year}-`;
    const nums = localStore
      .getCertificates()
      .map((c) => c.certificate_id)
      .filter((id) => id.startsWith(prefix))
      .map((id) => parseInt(id.slice(prefix.length), 10))
      .filter((n) => !Number.isNaN(n));
    const next = (nums.length ? Math.max(...nums) : 0) + 1;
    return `${prefix}${String(next).padStart(3, '0')}`;
  }

  const { data, error } = await supabase.rpc('next_certificate_id');
  if (error) throw new Error(error.message);
  return data;
}

export async function createCertificate(payload) {
  if (!isSupabaseConfigured) {
    const rows = localStore.getCertificates();
    if (rows.some((r) => r.certificate_id.toUpperCase() === payload.certificate_id.toUpperCase())) {
      throw new Error('That Certificate ID already exists. Generate a new ID and try again.');
    }
    const now = new Date().toISOString();
    const created = { id: uid(), ...payload, created_at: now, updated_at: now };
    localStore.setCertificates([created, ...rows]);
    return created;
  }

  const { data, error } = await supabase
    .from('certificates')
    .insert(payload)
    .select()
    .single();
  if (error) {
    if (error.code === '23505') {
      throw new Error('That Certificate ID already exists. Generate a new ID and try again.');
    }
    throw new Error(error.message);
  }
  return data;
}

export async function updateCertificate(id, payload) {
  if (!isSupabaseConfigured) {
    const rows = localStore.getCertificates();
    const index = rows.findIndex((r) => r.id === id);
    if (index === -1) throw new Error('Certificate not found.');
    const updated = { ...rows[index], ...payload, updated_at: new Date().toISOString() };
    rows[index] = updated;
    localStore.setCertificates(rows);
    return updated;
  }

  const { data, error } = await supabase
    .from('certificates')
    .update(payload)
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

export async function deleteCertificate(id) {
  if (!isSupabaseConfigured) {
    const rows = localStore.getCertificates().filter((r) => r.id !== id);
    localStore.setCertificates(rows);
    return;
  }

  const { error } = await supabase.from('certificates').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function setCertificateStatus(id, status) {
  return updateCertificate(id, { status });
}
