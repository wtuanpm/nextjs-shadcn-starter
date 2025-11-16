import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  // Additional middleware logic if needed
  if (!req.auth) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  return NextResponse.next();
});

export const config = {
  matcher: [
    // "/tools/:path*",
    // "/chat/:path*",
    // Add other protected routes
  ],
};
