import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// This middleware demonstrates various use cases for multi-zone applications
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Example 1: Authentication for Dashboard
  // In a real app, you would check for a valid session/token
  if (pathname.startsWith("/dashboard")) {
    const authToken = request.cookies.get("auth-token");

    // Simulate authentication check
    if (!authToken) {
      // In production, redirect to login page
      console.log("⚠️  Dashboard access requires authentication");
      // return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Example 2: Add custom headers for all zones
  const response = NextResponse.next();
  response.headers.set("X-Multi-Zone", "true");
  response.headers.set("X-Zone-From", "home");

  // Example 3: A/B Testing - Route users to different zones based on criteria
  // Uncomment to enable A/B testing
  /*
  const experimentGroup = request.cookies.get('experiment-group')?.value;
  if (!experimentGroup && pathname === '/') {
    const group = Math.random() > 0.5 ? 'A' : 'B';
    response.cookies.set('experiment-group', group);
  }
  */

  // Example 4: Logging and Analytics
  if (process.env.NODE_ENV === "development") {
    console.log(`🔀 [Middleware] ${request.method} ${pathname}`);
  }

  // Example 5: Geolocation-based routing
  // You could route users to different zones based on their location
  /*
  const country = request.geo?.country;
  if (country === 'US' && pathname === '/shop') {
    // Special handling for US users
  }
  */

  // Example 6: Rate limiting (basic example)
  // In production, use a proper rate limiting solution
  /*
  const ip = request.ip ?? 'unknown';
  // Implement rate limiting logic here
  */

  return response;
}

// Configure which paths the middleware should run on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.svg|.*\\.png|.*\\.jpg).*)",
  ],
};
