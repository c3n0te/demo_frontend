'use client'

import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

export function LogoutButton() {
  const router = useRouter()

  const logout = async () => {
    const supabase = createClient()
    await supabase.removeAllChannels()
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  return <Button className="text-md" onClick={logout}>Logout</Button>
}
