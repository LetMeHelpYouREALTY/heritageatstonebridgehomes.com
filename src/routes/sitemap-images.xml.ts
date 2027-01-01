import { type RequestHandler } from "@builder.io/qwik-city";
import { CONTENT_LASTMOD, SITE_ORIGIN } from "~/config/schema";

const SITE = SITE_ORIGIN;

const images = [
  { page: "/", file: "clubhouse-exterior.jpg", title: "Clubhouse exterior at Heritage at Stonebridge" },
  { page: "/", file: "pool-cabanas.jpg", title: "Resort pool and cabanas at Heritage at Stonebridge" },
  { page: "/", file: "dr-jan-duffy.jpg", title: "Dr. Jan Duffy, REALTOR" },
  { page: "/amenities", file: "fitness-center.jpg", title: "Fitness center at Heritage at Stonebridge" },
  { page: "/amenities", file: "pickleball.jpg", title: "Pickleball courts at Heritage at Stonebridge" },
  { page: "/amenities", file: "bocce.jpg", title: "Bocce courts at Heritage at Stonebridge" },
  { page: "/amenities", file: "lap-pool.jpg", title: "Lap pool at Heritage at Stonebridge" },
  { page: "/amenities", file: "fire-pit.jpg", title: "Fire pit lawn at Heritage at Stonebridge" },
  { page: "/amenities", file: "staffed-gate.jpg", title: "Staffed gatehouse at Heritage at Stonebridge" },
  { page: "/about", file: "dr-jan-duffy.jpg", title: "Dr. Jan Duffy headshot" },
  { page: "/contact", file: "staffed-gate.jpg", title: "Staffed gate at Heritage at Stonebridge" },
  { page: "/", file: "red-rock-calico-hills.jpg", title: "Calico Hills at Red Rock Canyon" },
  { page: "/", file: "og-heritage-stonebridge.jpg", title: "Heritage at Stonebridge social preview" },
] as const;

export const onGet: RequestHandler = async (requestEvent) => {
  const lastmod = CONTENT_LASTMOD;
  const urls = images
    .map(
      (image) => `  <url>
    <loc>${SITE}${image.page === "/" ? "/" : image.page.endsWith("/") ? image.page : `${image.page}/`}</loc>
    <lastmod>${lastmod}</lastmod>
    <image:image>
      <image:loc>${SITE}/images/${image.file}</image:loc>
      <image:title>${image.title}</image:title>
    </image:image>
  </url>`,
    )
    .join("\n");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>`;

  requestEvent.headers.set("Content-Type", "application/xml");
  requestEvent.headers.set("Cache-Control", "public, max-age=1800");
  requestEvent.send(200, sitemap);
};
