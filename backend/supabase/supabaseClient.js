const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

console.log('Backend Supabase URL:', supabaseUrl);
console.log('Backend Supabase Service Key exists:', !!supabaseServiceKey);

// Use service role key for backend operations (admin privileges)
const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});


module.exports = supabase;