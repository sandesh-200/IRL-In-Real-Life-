
import { Outlet, Link } from "react-router";
import { BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">

      {/* Navbar */}
      <header className="border-b">
        <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <BookOpen className="h-6 w-6" />
            StoryPlatform
          </Link>

          <div className="flex items-center gap-3">

            <Button variant="ghost" asChild>
              <Link to="/discover">Discover</Link>
            </Button>

            <Button variant="ghost" asChild>
              <Link to="/login">Login</Link>
            </Button>

            <Button asChild>
              <Link to="/signup">Get Started</Link>
            </Button>

          </div>
        </nav>
      </header>

      {/* Nested page content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t py-6">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} StoryPlatform. All rights reserved.
        </div>
      </footer>

    </div>
  );
}
