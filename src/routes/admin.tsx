import { createFileRoute } from "@tanstack/react-router";

import { AdminPanel } from "@/components/admin/AdminPanel";

export const Route = createFileRoute("/admin")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } => {
    const tab = search["tab"];
    return typeof tab === "string" ? { tab } : {};
  },
  head: () => ({
    meta: [
      { title: "Verwaltung – Die Alltagsengel" },
      { name: "description", content: "Verwaltungsbereich der Demo-Website der Alltagsengel." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Verwaltung – Die Alltagsengel" },
      {
        property: "og:description",
        content: "Verwaltungsbereich der Demo-Website der Alltagsengel.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const { tab } = Route.useSearch();
  return <AdminPanel tab={tab ?? "uebersicht"} />;
}
