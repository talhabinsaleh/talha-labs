// Talha Labs moved to saaslabx.com. Old links go to the same page there; the admin page and saved messages stay here.
const NEW = "https://saaslabx.com";
const PAGES: Record<string, string> = { "/": "/", "/tools": "/tools/", "/contact": "/contact/", "/about": "/about/", "/build-with-me": "/collab/", "/pricing": "/pricing/", "/privacy": "/privacy/" };

export const onRequest: PagesFunction = async ({ request, next }) => {
  const u = new URL(request.url), p = u.pathname.replace(/\/+$/, "") || "/";
  if (request.method !== "GET" && request.method !== "HEAD") return next();
  const product = p.match(/^\/products\/([a-z-]+)$/);
  if (product) return Response.redirect(`${NEW}/tools/${product[1]}/`, 301);
  return PAGES[p] ? Response.redirect(NEW + PAGES[p], 301) : next();
};
