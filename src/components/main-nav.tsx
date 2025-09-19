
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardCheck, Home, Library, MessagesSquare, ShieldAlert, Users, Video, BookUser, Bot, Trophy, Mic } from "lucide-react";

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
import { useTranslation } from "@/hooks/use-translation";

export function MainNav() {
  const pathname = usePathname();
  const { t } = useTranslation();

  const navItems = [
    { href: "/", label: t("Dashboard"), icon: Home },
    { href: "/chatbot", label: t("AI Chatbot"), icon: Bot },
    { href: "/voice-chatbot", label: t("Voice Chatbot"), icon: Mic },
    { href: "/resources", label: t("Resources"), icon: Library },
    { href: "/screening", label: t("Screening"), icon: ClipboardCheck },
    { href: "/forum", label: t("Forum"), icon: MessagesSquare },
    { href: "/consultation", label: t("Consultation"), icon: Video },
    { href: "/volunteers", label: t("Volunteers"), icon: Users },
    { href: "/diary", label: t("Private Diary"), icon: BookUser },
    { href: "/achievements", label: t("Achievements"), icon: Trophy },
  ];
  
  const renderUserSection = () => {
    return (
       <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={'https://i.pravatar.cc/150?u=student'} />
            <AvatarFallback>SU</AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden">
             <span className="text-sm font-semibold text-foreground truncate">Student User</span>
          </div>
        </div>
    );
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="w-8 h-8 text-primary">
            <path fill="currentColor" d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m42.44 153.33a8 8 0 0 1-11.32 0L128 146.06l-31.12 31.27a8 8 0 0 1-11.32-11.32l31.27-31.12l-31.27-31.12a8 8 0 0 1 11.32-11.32L128 123.42l31.12-31.27a8 8 0 0 1 11.32 11.32L139.42 128l31.27 31.12a8 8 0 0 1-.25 11.21"/>
          </svg>
          <h1 className="text-xl font-headline font-semibold">HopeLine</h1>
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
                        <span>{t("Crisis Support")}</span>
                    </Link>
                </Button>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex flex-col gap-2 p-2">
          {renderUserSection()}
           <div className="flex items-center justify-center gap-2">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
            <p className="text-xs text-muted-foreground text-center mt-2">
                made by Shreenath Mehta
            </p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
