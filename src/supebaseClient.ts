//connect application to superbase
import { createClient } from "@supabase/supabase-js";

// Get the Supabase details from our .env file
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// Create a supebase client and export it.other files cant import and use this connection
export const supabase = createClient(
    supabaseUrl,
    supabasePublishableKey
);
