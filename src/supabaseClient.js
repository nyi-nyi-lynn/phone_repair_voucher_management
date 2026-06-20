// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://sirhlzaxgfuwlyqwotcg.supabase.co' // မိမိ URL ဖြင့် အစားထိုးရန်
const supabaseAnonKey = 'sb_publishable_MMGATnHI4CT1EcINCbf08w_xD2eJPXe' // မိမိ Anon Key ဖြင့် အစားထိုးရန်

export const supabase = createClient(supabaseUrl, supabaseAnonKey)