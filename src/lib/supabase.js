import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false },
    })
  : null;

const LOCAL_STORAGE_KEY = 'hitanjali_rsvps_v1';

function saveToLocalStorage(payload) {
  try {
    const existingRaw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    const existing = existingRaw ? JSON.parse(existingRaw) : [];
    const entry = {
      id: `local-${Date.now()}`,
      created_at: new Date().toISOString(),
      ...payload,
    };
    existing.push(entry);
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(existing));
    return { ok: true, mode: 'localStorage', entry };
  } catch {
    // Even if storage is disabled in private mode, confirm graciously in session
    return { ok: true, mode: 'session-only', entry: payload };
  }
}

export async function submitRsvp(formData) {
  const payload = {
    guest_name: formData.guestName.trim(),
    guests_count: Number(formData.guestsCount),
    attending: formData.attending,
    attending_day: formData.attending === 'no' ? null : formData.attendingDay,
    message: formData.message?.trim() || null,
  };

  if (supabase) {
    const { error } = await supabase.from('rsvps').insert([payload]);
    if (error) {
      throw new Error(error.message || 'Could not save your RSVP right now.');
    }
    return { ok: true, mode: 'supabase' };
  }

  // Graceful offline/demo fallback when Supabase env vars are not set
  await new Promise((resolve) => setTimeout(resolve, 450));
  return saveToLocalStorage(payload);
}
