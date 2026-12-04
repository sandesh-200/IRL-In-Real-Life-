
import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "@clerk/react";

import { useCurrentUser } from "@/hooks/use-current-user";
import type { UserRole } from "@/types/user";

interface ProtectedRouteProps {
  requiredRole?: UserRole;
}

export default function ProtectedRoute({
  requiredRole,
}: ProtectedRouteProps) {
  const { isLoaded, isSignedIn } = useAuth();
  const location = useLocation();

  const {
    data: user,
    isPending,
    isError,
    error,
    refetch,
  } = useCurrentUser();

  // Wait for Clerk initialization
  if (!isLoaded) {
    return <LoadingScreen />;
  }

  // Redirect unauthenticated users
  if (!isSignedIn) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Wait for backend user data
  if (isPending) {
    return <LoadingScreen />;
  }

  // Handle backend errors
  if (isError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-sm text-muted-foreground">
          Failed to load your account: {error.message}
        </p>

        <button
          onClick={() => refetch()}
          className="text-sm font-medium underline"
        >
          Try again
        </button>
      </div>
    );
  }

  // Ensure a user exists
  if (!user) {
    return <LoadingScreen />;
  }

  // Check application role
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <p className="text-sm text-muted-foreground">
        Loading...
      </p>
    </div>
  );
}
