// Hand-written types for the tables and RPCs in supabase/migrations/0001_auth_streaks.sql.
// Regenerate with `npx supabase gen types typescript` if the schema grows.

export type ActivityKind = "dsa" | "aptitude" | "interview";

export type ActivityDay = { day: string; total: number; dsa: number; aptitude: number; interview: number };

export type Database = {
  public: {
    Tables: {
      activity_events: {
        Row: { id: number; user_id: string; kind: ActivityKind; ref: string; score: number | null; day: string; created_at: string };
        Insert: never;
        Update: never;
        Relationships: [];
      };
      dsa_solved: {
        Row: { user_id: string; problem_id: string; solved_at: string };
        Insert: never;
        Update: never;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      log_activity: { Args: { p_kind: ActivityKind; p_ref: string; p_score?: number | null }; Returns: undefined };
      set_dsa_solved: { Args: { p_problem_id: string; p_solved: boolean }; Returns: undefined };
      activity_days: { Args: Record<string, never>; Returns: ActivityDay[] };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
