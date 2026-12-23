/**
 * Better Auth server configuration.
 *
 * Handles Google OAuth and session persistence via Prisma/PostgreSQL.
 * The client authenticates against routes mounted from this `auth` instance.
 *
 * Required env vars: `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
 * Optional: `BETTER_AUTH_URL` (API origin), `CLIENT_URL` (Next.js origin)
 */

import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "./db.js";

const clientUrl = process.env.CLIENT_URL ?? "http://localhost:3000";
const authBaseUrl = process.env.BETTER_AUTH_URL ?? "http://localhost:8081";

/**
 * Configured Better Auth instance shared by Express route handlers.
 *
 * `baseURL` is the API the browser calls. `trustedOrigins` is the Next.js app,
 * so Google sign-in can redirect back to http://localhost:3000.
 */
export const auth = betterAuth({
    baseURL: authBaseUrl,
    secret: process.env.BETTER_AUTH_SECRET,
    trustedOrigins: [clientUrl],
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        },
    },
});
