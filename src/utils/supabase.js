// Lazy-loaded Supabase client: keeps @supabase/supabase-js OUT of the public landing-page bundle!
const SUPABASE_URL = import.meta.env?.PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = import.meta.env?.PUBLIC_SUPABASE_ANON_KEY || '';

export const authEnabled = Boolean(SUPABASE_URL && SUPABASE_KEY);

let clientPromise = null;

export async function getSupabase() {
  if (!authEnabled) return null;
  if (!clientPromise) {
    clientPromise = import('@supabase/supabase-js').then(({ createClient }) =>
      createClient(SUPABASE_URL, SUPABASE_KEY)
    );
  }
  return clientPromise;
}

export async function currentUser() {
  const supabase = await getSupabase();
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session?.user ?? null;
}

export async function saveEnquiry(payload) {
  const supabase = await getSupabase();
  if (!supabase) return null;
  try {
    const { data, error } = await supabase.rpc('submit_enquiry', { p: payload });
    return error ? null : data;
  } catch {
    return null;
  }
}

export const enquiryStatuses = {
  new: 'Received',
  quoted: 'Quote sent',
  confirmed: 'Order confirmed',
  making: 'In production',
  ready: 'Ready to deliver',
  done: 'Completed',
  closed: 'Closed',
};
