
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://egsvhzkpnnzcatfvpdaz.supabase.co'
const supabaseKey = 'sb_publishable_rEkpmWZI-WGU5TXJK77T_A_7byaJrxr'
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase
