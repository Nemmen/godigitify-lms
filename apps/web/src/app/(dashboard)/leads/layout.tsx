// The leads list keeps its filters in the query string. When this route is
// statically prerendered, a production build that was hard-loaded on a URL with
// a query (e.g. /leads?status=NEW) ignores every later soft navigation that only
// changes the query — filters and the sidebar's Leads/Clients links appear dead
// until a full reload. Rendering per request avoids that. `next dev` never
// prerenders, so the bug only shows up in a production build.
export const dynamic = "force-dynamic";

export default function LeadsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
