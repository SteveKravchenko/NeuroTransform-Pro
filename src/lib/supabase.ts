import { createClient } from '@supabase/supabase-js';


// Initialize Supabase client
// Using direct values from project configuration
const supabaseUrl = 'https://xsmwikvcdfpamwksfaah.supabase.co';
const supabaseKey = 'sb_publishable_01raMVrzG-gpTHjI7mp93g_HCXGSuDc';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };