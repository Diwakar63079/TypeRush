
// TypeRush Supabase Configuration

const SUPABASE_URL = "https://pkertyofqlbxxotlxptz.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_bpFIwBk8OUeYtdORlpoD7A_aipRRi6a";

if (!window.supabase || !window.supabase.createClient) {
    throw new Error("Supabase library not loaded!");
}

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

window.supabaseClient = supabaseClient;

console.log("TypeRush Supabase initialized!");
