import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://sirhlzaxgfuwlyqwotcg.supabase.co";
const supabaseAnonKey = "sb_publishable_MMGATnHI4CT1EcINCbf08w_xD2eJPXe";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
