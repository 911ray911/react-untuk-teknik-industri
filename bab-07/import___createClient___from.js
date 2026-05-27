import { createClient } from
  '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_KEY);

async function ambilMaterial() {
  const { data, error } = await supabase
    .from('material').select('*').order('nama');
  if (error) throw error;
  return data;}
