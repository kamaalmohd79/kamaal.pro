import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

const site = "https://kamaalpro.com";
const staticPaths = [
  "/",
  "/work/",
  "/technical-guides/",
  "/how-to-guides/",
  "/api-documentation/",
  "/blogs/",
  "/contact/",
];

export const GET: APIRoute = async () => {
  const projects = await getCollection("projects");
  const urls = [
    ...staticPaths,
    ...projects.map((project) => `/work/${encodeURIComponent(project.id)}/`),
  ];
  const entries = urls
    .map((path) => `  <url><loc>${site}${path}</loc></url>`)
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
