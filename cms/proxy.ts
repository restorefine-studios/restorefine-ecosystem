import { NextResponse, type NextRequest } from "next/server";
import { readSession, SESSION_COOKIE } from "@/lib/session";

// Sends signed-out visitors to /login. Every API route checks the login itself
// too, so this is only for page navigation.
export async function proxy(request: NextRequest) {
  const signedIn = !!(await readSession(request.cookies.get(SESSION_COOKIE)?.value));
  const { pathname } = request.nextUrl;

  if (!signedIn && pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (signedIn && pathname === "/login") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
