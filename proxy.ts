import { withAuth } from "next-auth/middleware";

// Next.js puthu convention-ku etha mari proxy-ah export panrom
export default withAuth(
  function proxy(req) {
    // Unga next-auth logic ithu kulla automatic-ah run aagum
  }
);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/resume/:path*",
    "/portfolio/:path*",
    "/analytics/:path*",
    "/admin/:path*",
  ],
};