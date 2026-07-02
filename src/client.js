import { createClient } from '@supabase/supabase-js'

// 🔑 Replace these with your own Supabase project values.
// Find them in your Supabase dashboard under Settings > API.
const URL = 'https://your-project-ref.supabase.co'
const API_KEY = 'your-public-anon-key'

export const supabase = createClient(URL, API_KEY)
