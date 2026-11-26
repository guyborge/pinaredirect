export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)"
  ]
};

export default function middleware(request) {
  const base = (process.env.REDIRECT_TARGET || "https://pinaparcel.com").trim().replace(/\/$/, "");
  if (!base.startsWith("https://")) {
    return new Response("REDIRECT_TARGET must be an https URL.", {
      status: 500,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }
  const incoming = new URL(request.url);
  const dest = new URL(incoming.pathname + incoming.search, base);
  return Response.redirect(dest.toString(), 308);
}