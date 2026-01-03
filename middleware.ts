import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Handle .mdx extension for blog posts
  // Rewrite /blog/[slug].mdx to /blog/[slug]/mdx
  if (pathname.startsWith("/blog/") && pathname.endsWith(".mdx")) {
    const slug = pathname.replace("/blog/", "").replace(".mdx", "");
    const url = request.nextUrl.clone();
    url.pathname = `/blog/${slug}/mdx`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/blog/:path*.mdx"],
};
