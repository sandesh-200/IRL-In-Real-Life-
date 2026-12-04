
import { Outlet, Link, NavLink } from "react-router";

import {
  LayoutDashboard,
  Users,
  BookOpen,
  Flag,
  Settings,
  PanelLeft,
  LogOut,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const adminNavigation = [
  {
    label: "Overview",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    label: "Users",
    href: "/admin/users",
    icon: Users,
  },
  {
    label: "Stories",
    href: "/admin/stories",
    icon: BookOpen,
  },
  {
    label: "Moderation",
    href: "/admin/moderation",
    icon: Flag,
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-muted/30 flex">

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 shrink-0 bg-background border-r flex-col">

        <div className="h-16 px-5 flex items-center gap-2 border-b">
          <BookOpen className="h-6 w-6" />
          <span className="font-bold text-lg">
            StoryPlatform
          </span>
        </div>

        <div className="p-4 flex-1">

          <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-4">
            Administration
          </p>

          <nav className="space-y-1">

            {adminNavigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  end={item.href === "/admin"}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors ${
                      isActive
                        ? "bg-accent text-accent-foreground font-medium"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              );
            })}

          </nav>

        </div>

        <Separator />

        <div className="p-4 flex items-center gap-3">

          <Avatar>
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium">Administrator</p>
            <p className="text-xs text-muted-foreground">Admin account</p>
          </div>

          <Button variant="ghost" size="icon">
            <LogOut className="h-4 w-4" />
          </Button>

        </div>

      </aside>

      {/* Dashboard Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">

        {/* Header */}
        <header className="h-16 bg-background border-b px-5 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <PanelLeft className="h-5 w-5 text-muted-foreground md:hidden" />

            <h1 className="font-semibold">
              Admin Dashboard
            </h1>
          </div>

          <Button variant="outline" size="sm" asChild>
            <Link to="/discover">
              View Platform
            </Link>
          </Button>

        </header>

        {/* Admin Content */}
        <main className="flex-1 p-5 md:p-8 overflow-auto">
          <Outlet />
        </main>

      </div>

    </div>
  );
}
