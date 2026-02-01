import Link from "next/link"

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { LogoutButton } from '@/components/logout-button'
import { ModeToggle } from "@/components/mode-toggle"
import { LuRocket } from "react-icons/lu"

export default async function Header() {
  return (
    <header className="p-4 dark:text-white light:text-black">
      <nav className="flex items-center justify-between p-2 dark shadow-md">
          <Link href="/dashboard" className="text-lg font-semibold">
            <div className="flex">
              <LuRocket />
              <span className="ps-2">Mercury</ span>
            </div>
          </Link>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem className="px-4">
              <ModeToggle />
            </NavigationMenuItem>
            <NavigationMenuItem>
              <LogoutButton />
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </nav>
    </header>
  );
}
