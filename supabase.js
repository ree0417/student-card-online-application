// ========================================
// Supabase Configuration
// ========================================

// Import the Supabase client
const { createClient } = supabase;

// Replace these with your own Supabase project details
const SUPABASE_URL = "https://zkdsubmbajqylhamrshx.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InprZHN1Ym1iYWpxeWxoYW1yc2h4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMzNDU1ODEsImV4cCI6MjA5ODkyMTU4MX0.qxgviM6pv6w-4wSEPsWC24TMfOsg585qgY_VGp2ACj0";

// Create a single Supabase client
const db = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);