import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://rsuhqrkegtqyqhzgnsbn.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJzdWhxcmtlZ3RxeXFoemduc2JuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUxODI2MDksImV4cCI6MjA5MDc1ODYwOX0.RT59jBqV4MqVM-41T8pluVHWF3IUxfECu93cOKBofEk";

export const supabase = createClient(supabaseUrl, supabaseAnonKey)