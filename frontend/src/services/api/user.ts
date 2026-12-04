
import type { User } from "@/types/user";
import { apiClient } from "./client";

export function getCurrentUser(
  getToken: () => Promise<string | null>
): Promise<User> {
  return apiClient<User>("/users/me", getToken);
}
