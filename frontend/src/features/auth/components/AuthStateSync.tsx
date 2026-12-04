
import { useEffect } from "react";
import { useAuth } from "@clerk/react";
import { useQueryClient } from "@tanstack/react-query";

export default function AuthStateSync() {
  const { isLoaded, isSignedIn } = useAuth();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (isLoaded && !isSignedIn) {
      queryClient.removeQueries({
        queryKey: ["auth", "current-user"],
      });
    }
  }, [isLoaded, isSignedIn, queryClient]);

  return null;
}
