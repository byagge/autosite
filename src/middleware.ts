import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Match all pathnames except api, _next, and files with extensions
  matcher: ["/((?!api|admin|_next|.*\\..*).*)"],
};
