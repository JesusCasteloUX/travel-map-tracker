import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Faltan las variables de entorno de Supabase");
}
console.log("URL:", supabaseUrl);
console.log("KEY:", supabaseAnonKey);

export const supabase = createClient(supabaseUrl, supabaseAnonKey);