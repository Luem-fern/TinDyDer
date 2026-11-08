import { createClient } from "@supabase/supabase-js";

const urlProyecto = import.meta.env.VITE_SUPABASE_URL;
const claveAnonima = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(urlProyecto, claveAnonima);
