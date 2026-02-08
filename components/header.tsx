import Link from "next/link"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu"
import { LogoutButton } from '@/components/logout-button'
import { ModeToggle } from "@/components/mode-toggle"
import { LuRocket } from "react-icons/lu"

export default function Header() {
  return (
    <header className="dark:text-white light:text-black">
      <nav className="flex items-center justify-between p-6 bg-dark shadow-md">
          <Link href="/dashboard" className="text-xl font-semibold">
            <div className="flex">
              <LuRocket />
              <span className="ps-2">Mercury</ span>
            </div>
          </Link>
        <NavigationMenu>
          <NavigationMenuList className="mx-auto gap-6">
            <NavigationMenuLink className="text-md" href="/dashboard">Dashboard</NavigationMenuLink>
            <NavigationMenuLink className="text-md" href="/feed">Feed</NavigationMenuLink>
            <NavigationMenuLink className="text-md" href="/upload">Upload</NavigationMenuLink>    
            <NavigationMenuItem className="right-0 top-0">
              <ModeToggle />
            </NavigationMenuItem>
              <NavigationMenuItem className="text-md right-0 top-0">
                <LogoutButton />
              </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </nav>
    </header>
  );
}
