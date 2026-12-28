
// TypeRush Supabase Configuration

const SUPABASE_URL = "YOUR_SUPABASE_URL";
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";

if (!window.supabase || !window.supabase.createClient) {
    throw new Error("Supabase library not loaded!");
}

if (
    SUPABASE_URL === "YOUR_SUPABASE_URL" ||
    SUPABASE_ANON_KEY === "YOUR_SUPABASE_ANON_KEY"
) {
    throw new Error("Add your real Supabase credentials!");
}

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

window.supabaseClient = supabaseClient;

console.log("TypeRush Supabase connected!");
