
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, ClipboardCheck, Home, Library, MessagesSquare, Users, Video, ShieldAlert } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";
import { LanguageSwitcher } from "./language-switcher";

const navItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/chatbot", label: "AI Chatbot", icon: Bot },
  { href: "/resources", label: "Resources", icon: Library },
  { href: "/screening", label: "Screening", icon: ClipboardCheck },
  { href: "/forum", label: "Forum", icon: MessagesSquare },
  { href: "/consultation", label: "Consultation", icon: Video },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
          <Bot className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-headline font-semibold">Manas Saathi</h1>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))}
                tooltip={{ children: item.label }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarSeparator className="my-4"/>
        <SidebarMenu>
            <SidebarMenuItem>
                <Button variant="destructive" className="w-full justify-start" asChild>
                    <Link href="/crisis-support">
                        <ShieldAlert/>
                        <span>Crisis Support</span>
                    </Link>
                </Button>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex items-center justify-between gap-3 p-2">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="https://i.pravatar.cc/150?u=student" />
              <AvatarFallback>S</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-foreground">Student User</span>
              <span className="text-xs text-muted-foreground">Anonymous Mode</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
