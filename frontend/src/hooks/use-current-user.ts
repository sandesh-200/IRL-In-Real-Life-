
import { useAuth } from "@clerk/react";
import { useQuery } from "@tanstack/react-query";

import { getCurrentUser } from "@/services/api/user";

export function useCurrentUser() {
  const { isLoaded, isSignedIn, getToken } = useAuth();

  return useQuery({
    queryKey: ["auth", "current-user"],
    queryFn: () => getCurrentUser(getToken),
    enabled: isLoaded && isSignedIn,
    staleTime: 5 * 60 * 1000,
  });
}
