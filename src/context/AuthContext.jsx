import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient.js';
import { localStore } from '../lib/localStore.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadProfile(userId) {
    if (!userId) {
      setProfile(null);
      return null;
    }

    const { data, error } = await supabase
      .from('admin_profiles')
      .select('id, full_name, email, created_at')
      .eq('id', userId)
      .maybeSingle();

    if (error) {
      console.error(error);
      setProfile(null);
      return null;
    }

    setProfile(data);
    return data;
  }

  useEffect(() => {
    let mounted = true;

    if (!isSupabaseConfigured) {
      if (localStore.isSignedIn()) {
        const localProfile = localStore.getAdminProfile();
        setSession({ user: { id: localProfile.id, email: localProfile.email } });
        setProfile(localProfile);
      }
      setLoading(false);
      return () => {
        mounted = false;
      };
    }

    supabase.auth.getSession().then(async ({ data }) => {
      if (!mounted) return;
      setSession(data.session ?? null);
      await loadProfile(data.session?.user?.id);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      loadProfile(nextSession?.user?.id);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function login(identifier, password) {
    const cleanId = identifier.trim();

    if (!isSupabaseConfigured) {
      const cred = localStore.getAdminCred();
      const matchesUser =
        cleanId.toLowerCase() === cred.username.toLowerCase() ||
        cleanId.toLowerCase() === cred.email.toLowerCase();

      if (!matchesUser || password !== cred.password) {
        throw new Error('Invalid username or password.');
      }

      const localProfile = localStore.getAdminProfile();
      localStore.setSignedIn(true);
      setSession({ user: { id: localProfile.id, email: localProfile.email } });
      setProfile(localProfile);
      return localProfile;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanId,
      password,
    });

    if (error) {
      throw new Error(error.message);
    }

    const adminProfile = await loadProfile(data.user.id);
    if (!adminProfile) {
      await supabase.auth.signOut();
      setSession(null);
      setProfile(null);
      throw new Error('This account is not authorized as a CertiVerify administrator.');
    }

    return adminProfile;
  }

  async function logout() {
    if (!isSupabaseConfigured) {
      localStore.setSignedIn(false);
      setSession(null);
      setProfile(null);
      return;
    }
    await supabase.auth.signOut();
    setSession(null);
    setProfile(null);
  }

  async function updatePassword(newPassword) {
    if (!isSupabaseConfigured) {
      const cred = localStore.getAdminCred();
      localStore.setAdminCred({ ...cred, password: newPassword });
      return;
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw new Error(error.message);
  }

  async function updateProfile({ fullName }) {
    if (!isSupabaseConfigured) {
      const next = { ...localStore.getAdminProfile(), full_name: fullName.trim() };
      localStore.setAdminProfile(next);
      setProfile(next);
      return next;
    }

    if (!session?.user?.id) throw new Error('Not signed in');
    const { data, error } = await supabase
      .from('admin_profiles')
      .update({ full_name: fullName.trim() })
      .eq('id', session.user.id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    setProfile(data);
    return data;
  }

  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      profile,
      isAdmin: Boolean(profile),
      loading,
      login,
      logout,
      updatePassword,
      updateProfile,
    }),
    [session, profile, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
