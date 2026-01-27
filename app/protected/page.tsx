import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { redirect } from 'next/navigation'
import { ModeToggle } from "@/components/mode-toggle"

import { LogoutButton } from '@/components/logout-button'
import { createClient } from '@/lib/supabase/server'

export default async function ProtectedPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getClaims()
  if (error || !data?.claims) {
    redirect('/auth/login')
  }

  return (
    <nav className="flex p-4 dark fixed top-0 right-0 w-auto">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <ModeToggle />
          </NavigationMenuItem>
          <NavigationMenuItem>
            <LogoutButton />
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </nav>

  )
}
