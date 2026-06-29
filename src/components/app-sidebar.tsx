import {
  Car,
  ChevronsDown,
  ChevronsUpDown,
  ChevronsUpDownIcon,
  LayoutDashboard,
  LayoutDashboardIcon,
} from "lucide-react";
import Link from "next/link";
import type React from "react";
import { ModeToggle } from "./mode-toggle";
import { NavUser } from "./nav-user";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarGroup>
          <SidebarGroupLabel>
            <Link href={"/"} className="flex items-center gap-2">
              <Car /> LOGO
            </Link>
          </SidebarGroupLabel>
        </SidebarGroup>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Transportes</SidebarGroupLabel>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={"Drivers"}
              render={
                <Link href={"/drivers"}>
                  <LayoutDashboardIcon />
                  <span>Drivers</span>
                </Link>
              }
            />
          </SidebarMenuItem>
        </SidebarGroup>
        <SidebarMenu>
          <SidebarMenuItem>
            <ModeToggle />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
