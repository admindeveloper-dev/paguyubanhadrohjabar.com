import { createClient } from '@supabase/supabase-js'

// Membaca variabel env dari file .env.local dengan aman
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Waduh bro, cek lagi file .env.local kamu! URL atau Anon Key Supabase belum terbaca.")
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)