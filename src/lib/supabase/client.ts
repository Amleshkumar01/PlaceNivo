import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./types";
import { supabaseKey, supabaseUrl } from "./config";

/** Browser client. createBrowserClient returns a singleton, so calling this often is cheap. */
export function createClient() {
  return createBrowserClient<Database>(supabaseUrl, supabaseKey);
}
