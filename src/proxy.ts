// Next.js 16 Node.js proxy redirecting unlocalized routes to /en, /uz, or /ru.
import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE_NAME } from "@/lib/i18n/config";
import { resolveProxyRedirect } from "@/lib/i18n/negotiateLocale";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const acceptLanguage = request.headers.get("accept-language");
  const cookieLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value;

  const target = resolveProxyRedirect(pathname, acceptLanguage, cookieLocale);
  if (!target) {
    return NextResponse.next();
  }

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = target;
  redirectUrl.search = search;
  return NextResponse.redirect(redirectUrl, 307);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|images|brand|favicon.ico|robots.txt|sitemap.xml|manifest.webmanifest|llms.txt|.*\\.(?:png|jpg|jpeg|webp|avif|gif|svg|ico|css|js|woff2?)$).*)",
  ],
};
