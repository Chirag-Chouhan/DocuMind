function trimTrailingSlash(url: string) {
    return url.replace(/\/+$/, "");
}

export const clientUrl = trimTrailingSlash(
    process.env.NEXT_PUBLIC_CLIENT_URL ??
        process.env.CLIENT_URL ??
        "http://localhost:3000",
);

export const apiUrl = trimTrailingSlash(
    process.env.NEXT_PUBLIC_API_URL ??
        process.env.API_URL ??
        "http://localhost:8081",
);

export function apiUrlFor(path: string) {
    if (path.startsWith("http://") || path.startsWith("https://")) {
        return path;
    }

    const normalized = path.startsWith("/") ? path : `/${path}`;
    return `${apiUrl}${normalized}`;
}

export function clientCallbackUrl(path: string) {
    const safePath =
        path.startsWith("/") && !path.startsWith("//") ? path : "/dashboard";

    return new URL(safePath, `${clientUrl}/`).toString();
}
