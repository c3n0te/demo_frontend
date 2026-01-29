import Link from "next/link"
import Image from "next/image"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { LogoutButton } from '@/components/logout-button'
import { ModeToggle } from "@/components/mode-toggle"
import { LuRocket } from "react-icons/lu"

export default function Header() {
  return (
    <header className="dark p-4 text-white">
      <nav className="flex items-center justify-between p-2 dark shadow-md">
          <Link href="/dashboard" className="text-lg font-semibold">
            <div className="flex">
              <LuRocket />
              <span className="ps-2">Mercury</span>
            </div>
          </Link>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <LogoutButton />
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </nav>
    </header>
  );
}
