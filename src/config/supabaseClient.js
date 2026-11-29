import { createClient } from '@supabase/supabase-js';

const env = (typeof import.meta !== 'undefined' && import.meta.env) ? import.meta.env : (typeof process !== 'undefined' && process.env ? process.env : {});

const directSupabaseUrl = env.VITE_SUPABASE_URL || 'https://tnhwrgrmfkdulbkzvhdn.supabase.co';
// In browser, route requests through Vite dev server proxy to avoid ISP/IPv6 net::ERR_CONNECTION_TIMED_OUT
const isBrowser = typeof window !== 'undefined';
const supabaseUrl = isBrowser ? (window.location.origin + '/supabase-api') : directSupabaseUrl;

// Default fallback public Anon Key for client connections when environment variables are not injected in CI/Vercel
const DEFAULT_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRuaHdyZ3JtZmtkdWxia3p2aGRuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4ODM5MTAsImV4cCI6MjExMTQ1OTkxMH0.NdVpmUL48w7bjSFON1SYhfXhKHD1oUpVuL31frbBbnU';

// Use Service Role Key in Admin Panel if available, fallback to Anon Key
const supabaseKey =
  env.VITE_SUPABASE_SERVICE_ROLE_KEY || env.VITE_SUPABASE_ANON_KEY || DEFAULT_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
      realtime: {
        params: {
          eventsPerSecond: 10,
        },
      },
      global: {
        fetch: async (url, options = {}) => {
          // Add 12s timeout controller
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 12000);
          try {
            const res = await fetch(url, {
              ...options,
              signal: options.signal || controller.signal,
            });
            clearTimeout(timer);

            // If proxy returns 404 (e.g. on Vercel without proxy rewrite), transparently fallback directly to Supabase Cloud
            if (!res.ok && res.status === 404 && typeof url === 'string' && url.includes('/supabase-api')) {
              console.warn('[SupabaseClient] /supabase-api returned 404, falling back to direct Supabase endpoint.');
              const fallbackUrl = url.replace(window.location.origin + '/supabase-api', directSupabaseUrl);
              return fetch(fallbackUrl, options);
            }

            return res;
          } catch (err) {
            clearTimeout(timer);
            // If proxy fails or times out, fallback directly to direct Supabase URL
            if (typeof url === 'string' && url.includes('/supabase-api')) {
              console.warn('[SupabaseClient] Proxy error, falling back to direct Supabase endpoint:', err.message);
              const fallbackUrl = url.replace(window.location.origin + '/supabase-api', directSupabaseUrl);
              return fetch(fallbackUrl, options);
            }
            throw err;
          }
        },
      },
    })
  : null;

/**
 * Checks if required database tables exist in the current Supabase project
 */
export async function checkSupabaseTables() {
  if (!supabase) return { connected: false, tablesExist: false, error: 'Supabase client not configured' };

  try {
    const { error } = await supabase.from('roles').select('id').limit(1);
    if (error) {
      // 404 or table not found (relation "public.roles" does not exist)
      if (error.code === '42P01' || error.message?.includes('does not exist') || error.code === 'PGRST204' || error.code === 'PGRST202') {
        return { connected: true, tablesExist: false, error: 'Database tables not yet created in Supabase.' };
      }
      return { connected: true, tablesExist: false, error: error.message };
    }
    return { connected: true, tablesExist: true, error: null };
  } catch (err) {
    return { connected: false, tablesExist: false, error: err.message };
  }
}
