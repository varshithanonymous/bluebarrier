import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export async function submitForm(formData) {
  const { data, error } = await supabase
    .from('bluebarrier_submissions')
    .insert([{
      website_name: process.env.NEXT_PUBLIC_WEBSITE_NAME,
      ...formData,
      metadata: {},
      user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : null
    }]);
  
  if (error) throw error;
  return data;
}

export default supabase;