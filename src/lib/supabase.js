import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(
  'https://esaysfrbasioyschzsnz.supabase.co',
  'tempel-key-sb_publishable-di-sini'
)