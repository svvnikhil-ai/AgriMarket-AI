import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Use placeholder values if keys are missing to prevent the library from throwing on load.
// This allows the UI to render for design purposes even before the backend is connected.
const safeUrl = supabaseUrl || 'https://placeholder-project.supabase.co';
const safeKey = supabaseAnonKey || 'placeholder-anon-key';

export const supabase = createClient(safeUrl, safeKey);

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Supabase credentials missing. The app is running in "Design Mode" with mock data. ' +
    'To connect your real database, add SUPABASE_URL and SUPABASE_ANON_KEY to your environment secrets.'
  );
}
