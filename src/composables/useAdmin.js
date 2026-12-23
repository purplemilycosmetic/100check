import { supabase } from '@/supabaseClient'

// 是否為管理員：已登入，且帳號列在 admin_users（資料庫端也會再驗證一次）
export async function isAdmin() {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return false
  const { data } = await supabase
    .from('admin_users')
    .select('user_id')
    .eq('user_id', session.user.id)
    .maybeSingle()
  return !!data
}
