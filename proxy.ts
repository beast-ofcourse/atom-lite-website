import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const accept = request.headers.get("accept") ?? "";

  if (!/\btext\/markdown\b/.test(accept)) {
    const response = NextResponse.next();
    response.headers.append("Vary", "Accept");
    return response;
  }

  // Build the rewrite target from the original pathname so the current route
  // is forwarded verbatim to the Markdown renderer.
  const target = new URL("/api/markdown", request.url);
  target.searchParams.set("path", request.nextUrl.pathname);
  return NextResponse.rewrite(target);
}

export const config = {
  matcher: [
    "/((?!api|_next|.*\\.(?:png|jpg|jpeg|svg|webp|webm|ico|txt|xml)$).*)",
  ],
};
