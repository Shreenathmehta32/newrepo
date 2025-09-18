
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bot, ClipboardCheck, Home, Library, MessagesSquare, ShieldAlert, Video, LogIn, UserPlus, LogOut } from "lucide-react";
import { useAuthState } from 'react-firebase-hooks/auth';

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
import { Skeleton } from "./ui/skeleton";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";

export function MainNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useTranslation();
  
  const [user, loading, error] = useAuthState(auth);


  const navItems = [
    { href: "/", label: t("Dashboard"), icon: Home },
    { href: "/chatbot", label: t("AI Chatbot"), icon: Bot },
    { href: "/resources", label: t("Resources"), icon: Library },
    { href: "/screening", label: t("Screening"), icon: ClipboardCheck },
    { href: "/forum", label: t("Forum"), icon: MessagesSquare },
    { href: "/consultation", label: t("Consultation"), icon: Video },
  ];
  
  const handleSignOut = async () => {
    await signOut(auth);
    router.push('/login');
  };

  const renderUserSection = () => {
    if (loading) {
      return (
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="flex flex-col gap-1">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-16" />
          </div>
        </div>
      );
    }

    if (user) {
      return (
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 overflow-hidden">
            <Avatar>
              <AvatarImage src={user.photoURL || `https://i.pravatar.cc/150?u=${user.uid}`} />
              <AvatarFallback>{user.email?.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-semibold text-foreground truncate">{user.displayName || user.email}</span>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={handleSignOut} aria-label="Sign out">
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      );
    }

    return (
       <div className="grid grid-cols-2 gap-2">
         <Button variant="outline" asChild>
            <Link href="/login">
              <LogIn className="mr-2 h-4 w-4" />
              {t('Sign In')}
            </Link>
          </Button>
          <Button asChild>
            <Link href="/signup">
               <UserPlus className="mr-2 h-4 w-4" />
              {t('Sign Up')}
            </Link>
          </Button>
      </div>
    );
  }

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
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
