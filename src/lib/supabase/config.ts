// Public Supabase settings. Both values are safe to expose to the browser;
// Row Level Security in the database protects the data.
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

/** False until the env vars are set, so the site keeps working without Supabase. */
export const supabaseConfigured = Boolean(supabaseUrl && supabaseKey);
