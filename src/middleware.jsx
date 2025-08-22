import { NextResponse } from "next/server";

export function middleware(request) {
  const pathname = request.nextUrl.pathname.startsWith("/services");
  const cookie = request.cookies.get("nextjs-token");

  const dummy = {
    role: "admin",
    email: "test@gmail.com",
  };
  const isAdmin = dummy.role === "admin";

  if (pathname && !isAdmin) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}
// redirect(new URL("/", request.url));
// export const config = {
//   matcher: "/about",
// };
