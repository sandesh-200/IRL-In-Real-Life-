
import { Outlet, Link, NavLink } from "react-router";
import { useClerk } from "@clerk/react";
import { LogOut } from "lucide-react";
import {
  User,
  Bookmark,
  History,
  ListMusic,
  Settings,
  SlidersHorizontal,
  BookOpen,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const profileNavigation = [
  {
    label: "Overview",
    href: "/profile",
    icon: User,
  },
  {
    label: "Saved Stories",
    href: "/profile/saved",
    icon: Bookmark,
  },
  {
    label: "Listening History",
    href: "/profile/history",
    icon: History,
  },
  {
    label: "Playlists",
    href: "/profile/playlists",
    icon: ListMusic,
  },
];

const accountNavigation = [
  {
    label: "Account Settings",
    href: "/profile/settings",
    icon: Settings,
  },
  {
    label: "Preferences",
    href: "/profile/preferences",
    icon: SlidersHorizontal,
  },
];

export default function ProfileLayout() {
const { signOut } = useClerk();

const handleLogout = async () => {
  await signOut({
    redirectUrl: "/login",
  });
};
  return (
    <div className="min-h-screen bg-background">

      {/* Header */}
<header className="h-16 border-b px-6 flex items-center justify-between">

  <Link to="/discover" className="flex items-center gap-2 font-bold text-xl">
    <BookOpen className="h-6 w-6" />
    StoryPlatform
  </Link>

  <div className="flex items-center gap-3">

    <Button variant="outline" asChild>
      <Link to="/discover">Explore Stories</Link>
    </Button>

    <Button
      variant="destructive"
      onClick={handleLogout}
    >
      <LogOut className="h-4 w-4 mr-2" />
      Logout
    </Button>

  </div>

</header>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row">

        {/* Profile Sidebar */}
        <aside className="w-full md:w-64 shrink-0 border-b md:border-b-0 md:border-r p-5">

          {/* User Information */}
          <div className="flex items-center gap-3 mb-8">

            <Avatar className="h-11 w-11">
              <AvatarFallback>SD</AvatarFallback>
            </Avatar>

            <div className="min-w-0">
              <p className="font-semibold text-sm">Your Profile</p>
              <p className="text-xs text-muted-foreground">
                Manage your account
              </p>
            </div>

          </div>

          {/* Main Navigation */}
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Library
          </p>

          <nav className="space-y-1">

            {profileNavigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  end={item.href === "/profile"}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors ${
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

          {/* Account Navigation */}
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Account
          </p>

          <nav className="space-y-1">

            {accountNavigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors ${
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

        </aside>

        {/* Profile Page Content */}
        <main className="flex-1 min-w-0 p-6 md:p-8">

          <Outlet />

        </main>

      </div>

    </div>
  );
}
