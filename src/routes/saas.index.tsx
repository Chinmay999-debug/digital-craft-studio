import { createFileRoute } from "@tanstack/react-router";
import { FinalCta } from "@/components/site/FinalCta";
import { Nav } from "@/components/site/Nav";
import { SaasIndex } from "@/components/site/saas/SaasIndex";

const title = "SaaS | Startup Setup";
const description =
  "SaaS products built by Startup Setup, a digital product studio. Start with Healvo, dental clinic management software.";
const siteUrl = "https://startupsetup.in/saas/";
const ogImage = "https://startupsetup.in/og-image.jpg";

export const Route = createFileRoute("/saas/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
    ],
    links: [
      { rel: "canonical", href: siteUrl },
      // Poppins is only used by the Healvo wordmark, so it loads on this page alone.
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Poppins:wght@700&display=swap",
      },
    ],
  }),
  component: SaasIndexPage,
});

function SaasIndexPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <Nav />
      <main>
        <SaasIndex />
      </main>
      <FinalCta />
    </div>
  );
}
