import { createAuthClient } from "better-auth/react";
import { apiUrl } from "@/shared/lib/config";

export const authClient = createAuthClient({
    baseURL: apiUrl,
    fetchOptions: {
        credentials: "include",
    },
});

export const { signIn, signOut, useSession } = authClient;
