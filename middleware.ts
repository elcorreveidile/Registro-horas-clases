import { auth } from "@/lib/auth/auth-options"
import { NextResponse } from "next/server"

export default auth((req) => {
  const path = req.nextUrl.pathname
  if (!req.auth && (path.startsWith("/profesor") || path.startsWith("/admin") || path.startsWith("/direccion"))) {
    return NextResponse.redirect(new URL("/login", req.url))
  }
  return NextResponse.next()
})

export const config = {
  matcher: ["/profesor/:path*", "/admin/:path*", "/direccion/:path*"],
}
