import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://zrqzdopgiiaxktfklznv.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpycXpkb3BnaWlheGt0Zmtsem52Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5MjkxMzUsImV4cCI6MjA5NjUwNTEzNX0.eFbSE_GEQ4OG_kOKngnrijigRldVk18EkkKRMxpX6XE";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);