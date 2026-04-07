import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://fwlazxpomynzgouariah.supabase.co";
const supabaseKey = "sb_publishable_we2wvBd4V_5sDd2ymhtsmw_4bqFvnIk"; // NOT secret key

export const supabase = createClient(supabaseUrl, supabaseKey);