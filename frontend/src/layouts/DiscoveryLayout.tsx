
import { Outlet, Link, NavLink } from "react-router";
import {
  BookOpen,
  Compass,
  Flame,
  Bookmark,
  History,
  Search,
  Headphones,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const navigation = [
  {
    label: "Discover",
    href: "/discover",
    icon: Compass,
  },
  {
    label: "Trending",
    href: "/discover/trending",
    icon: Flame,
  },
  {
    label: "Saved Stories",
    href: "/profile/saved",
    icon: Bookmark,
  },
  {
    label: "History",
    href: "/profile/history",
    icon: History,
  },
];

export default function DiscoveryLayout() {
  return (
    <div className="min-h-screen bg-background">

      {/* Top Navigation */}
      <header className="sticky top-0 z-50 border-b bg-background">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between gap-6">

          <Link to="/discover" className="flex items-center gap-2 font-bold text-xl shrink-0">
            <BookOpen className="h-6 w-6" />
            StoryPlatform
          </Link>

          {/* Search */}
          <div className="hidden md:flex relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

            <Input
              placeholder="Search stories..."
              className="pl-9"
            />
          </div>

          {/* User Actions */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon">
              <Headphones className="h-5 w-5" />
            </Button>

            <Avatar>
              <AvatarFallback>SD</AvatarFallback>
            </Avatar>
          </div>

        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto flex">

        {/* Sidebar */}
        <aside className="hidden md:flex w-64 shrink-0 min-h-[calc(100vh-4rem)] border-r p-5 flex-col">

          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Menu
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  end={item.href === "/discover"}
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

          <Separator className="my-6" />

          <div className="mt-auto text-xs text-muted-foreground">
            Discover something worth listening to.
          </div>

        </aside>

        {/* Page Content */}
        <main className="flex-1 min-w-0 p-6 md:p-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
