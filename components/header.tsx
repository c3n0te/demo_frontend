import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { LogoutButton } from '@/components/logout-button'
import { ModeToggle } from "@/components/mode-toggle"

export default function Header() {
  return (
    <header className="dark p-4 text-white">
      <nav className="flex items-center justify-between p-2 dark shadow-md">
        <Link href="/protected" className="text-lg font-semibold">
        Mercury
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
