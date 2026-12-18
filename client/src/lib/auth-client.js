import { betterAuthClient } from "better-auth/client";
import { adminClient } from "better-auth/client/plugins";

export const authClient = betterAuthClient({
  baseURL: "http://localhost:3000",
  plugins: [adminClient()],
});
