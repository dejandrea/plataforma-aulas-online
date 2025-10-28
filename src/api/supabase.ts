import { createClient } from '@supabase/supabase-js';

// Alteração importante: acessando variáveis de ambiente com import.meta.env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('As variáveis de ambiente do Supabase (VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY) não foram definidas.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);