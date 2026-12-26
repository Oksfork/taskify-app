import { NextResponse } from "next/server";
import type { NextAuthRequest } from "next-auth";
import { auth } from "@/auth";
import { getSessionRedirect } from "@/app/auth/libs/access";

export const proxy = auth((request: NextAuthRequest) => {
  const redirectPath = getSessionRedirect(request.nextUrl.pathname, Boolean(request.auth));

  if (!redirectPath) {
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL(redirectPath, request.nextUrl.origin));
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
