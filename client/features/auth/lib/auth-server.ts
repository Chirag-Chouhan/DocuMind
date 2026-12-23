import { headers } from "next/headers";
import { apiUrl } from "@/shared/lib/config";
import { authClient } from "./auth-client";

export type Session = typeof authClient.$Infer.Session;

export async function getSession(): Promise<Session | null> {
    const requestHeaders = await headers();
    const cookie = requestHeaders.get("cookie") ?? "";

    try {
        const response = await fetch(`${apiUrl}/api/auth/get-session`, {
            headers: { cookie },
            cache: "no-store",
        });

        if (!response.ok) {
            return null;
        }

        const data = (await response.json()) as Session | null;
        return data?.user ? data : null;
    } catch {
        return null;
    }
}
