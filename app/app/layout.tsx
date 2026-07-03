"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, MessageSquare, Settings, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  { href: "/app", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/reports", label: "Reports", icon: FileText },
  { href: "/app/chat", label: "Coach Chat", icon: MessageSquare },
  { href: "/app/settings", label: "Settings", icon: Settings },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="flex h-14 items-center px-4">
          <Link href="/app" className="flex items-center gap-2 font-bold">
            <Activity className="w-5 h-5 text-primary" />
            <span>LocalBrain Pulse</span>
          </Link>
        </div>
      </header>

      <div className="flex">
        <aside className="w-56 border-r min-h-[calc(100vh-3.5rem)] p-4">
          <nav className="space-y-1">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
