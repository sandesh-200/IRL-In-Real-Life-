
import { createBrowserRouter, RouterProvider } from "react-router";

// Layouts
import PublicLayout from "@/layouts/PublicLayout";
import DiscoveryLayout from "@/layouts/DiscoveryLayout";
import PlayerLayout from "@/layouts/PlayerLayout";
import ProfileLayout from "@/layouts/ProfileLayout";
import AdminLayout from "@/layouts/AdminLayout";

// Public Pages
import HomePage from "@/pages/public/HomePage";
import LoginPage from "@/pages/public/LoginPage";
import SignupPage from "@/pages/public/SignupPage";

// Discovery Pages
import DiscoverPage from "@/pages/discovery/DiscoveryPage";
import TrendingPage from "@/pages/discovery/TrendingPage";

// Player Pages
import StoryPlayerPage from "@/pages/player/StoryPlayerPage";

// Profile Pages
import ProfilePage from "@/pages/profile/ProfilePage";
import SavedStoriesPage from "@/pages/profile/SavedStoriesPage";
import HistoryPage from "@/pages/profile/HistoryPage";
import SettingsPage from "@/pages/profile/SettingsPage";

// Admin Pages
import AdminDashboardPage from "@/pages/admin/AdminDashboardPage";
import UsersPage from "@/pages/admin/UsersPage";
import StoriesPage from "@/pages/admin/StoriesPage";
import ModerationPage from "@/pages/admin/ModerationPage";

// Authentication
import ProtectedRoute from "@/features/auth/components/ProtectedRoute";

const router = createBrowserRouter([
  // Public Routes
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "login/*", element: <LoginPage /> },
      { path: "signup/*", element: <SignupPage /> },
    ],
  },

  // Story Discovery Routes
  {
    path: "/discover",
    element: <DiscoveryLayout />,
    children: [
      { index: true, element: <DiscoverPage /> },
      { path: "trending", element: <TrendingPage /> },
    ],
  },

  // Story Player Routes
  {
    path: "/player/:storyId",
    element: <PlayerLayout />,
    children: [
      { index: true, element: <StoryPlayerPage /> },
    ],
  },

  // User Profile Routes (Authenticated)
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/profile",
        element: <ProfileLayout />,
        children: [
          { index: true, element: <ProfilePage /> },
          { path: "saved", element: <SavedStoriesPage /> },
          { path: "history", element: <HistoryPage /> },
          { path: "settings", element: <SettingsPage /> },
          { path: "preferences", element: <SettingsPage /> },
        ],
      },
    ],
  },

  // Admin Routes (Admin Only)
  {
    element: <ProtectedRoute requiredRole="admin" />,
    children: [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [
          { index: true, element: <AdminDashboardPage /> },
          { path: "users", element: <UsersPage /> },
          { path: "stories", element: <StoriesPage /> },
          { path: "moderation", element: <ModerationPage /> },
        ],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
