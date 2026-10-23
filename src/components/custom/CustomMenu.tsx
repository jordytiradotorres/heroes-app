import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList
} from "@/components/ui/navigation-menu.tsx";
import {Link, useLocation} from "react-router";
import {cn} from "@/lib/utils.ts";

export const CustomMenu = () => {
  const {pathname} = useLocation()
  const isActive = (path: string) => pathname === path

  return (
    <NavigationMenu className="py-5">
      <NavigationMenuList>
        <NavigationMenuItem className={cn(isActive("/") && "bg-slate-200", "p-2 rounded-md")}>
          <NavigationMenuLink render={<Link to="/"/>}>
            Inicio
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem className={cn(isActive("/search") && "bg-slate-200", "p-2 rounded-md")}>
          <NavigationMenuLink render={<Link to="/search"/>}>
            Buscar superheroes
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
