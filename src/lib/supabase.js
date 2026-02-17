import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

if (!supabaseConfigured) {
  console.warn(
    '⚠️ Missing Supabase environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY).',
    'Auth features will not work. Create a .env file — see .env.example.'
  );
}

// Create a single supabase client for interacting with your database
export const supabase = supabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
      storage: window.localStorage,
      storageKey: 'agriance-auth-token',
    },
    db: {
      schema: 'public',
    },
    global: {
      headers: {
        'X-Client-Info': 'agriance-farm-app',
      },
    },
  })
  : null;

// Helper function to handle Supabase errors
export const handleSupabaseError = (error) => {
  if (!error) return null;

  console.error('Supabase error:', error);

  // User-friendly error messages
  const errorMessages = {
    'Invalid login credentials': 'Invalid email or password',
    'User already registered': 'An account with this email already exists',
    'Email not confirmed': 'Please verify your email before logging in',
    'Invalid token': 'Your session has expired. Please log in again',
  };

  return errorMessages[error.message] || error.message || 'An unexpected error occurred';
};

export default supabase;
