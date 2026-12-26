import { isSupabaseConfigured, supabase } from '../lib/supabaseClient.js';
import { localStore, uid } from '../lib/localStore.js';

export async function submitContactMessage(payload) {
  if (!isSupabaseConfigured) {
    const messages = localStore.getMessages();
    localStore.setMessages([
      {
        id: uid(),
        name: payload.name.trim(),
        email: payload.email.trim(),
        subject: payload.subject.trim(),
        message: payload.message.trim(),
        created_at: new Date().toISOString(),
      },
      ...messages,
    ]);
    return;
  }

  const { error } = await supabase.from('contact_messages').insert({
    name: payload.name.trim(),
    email: payload.email.trim(),
    subject: payload.subject.trim(),
    message: payload.message.trim(),
  });
  if (error) throw new Error(error.message);
}

export async function listContactMessages() {
  if (!isSupabaseConfigured) {
    return [...localStore.getMessages()].sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );
  }

  const { data, error } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function deleteContactMessage(id) {
  if (!isSupabaseConfigured) {
    localStore.setMessages(localStore.getMessages().filter((m) => m.id !== id));
    return;
  }

  const { error } = await supabase.from('contact_messages').delete().eq('id', id);
  if (error) throw new Error(error.message);
}
