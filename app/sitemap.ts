import type { MetadataRoute } from "next";
import { services } from "@/src/lib/services";

const BASE_URL = "https://www.acubeai.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/about/about-acubeai",
    "/about/Career",
    "/about/life-at-acube-ai",
    "/services",
    "/staffing",
    "/solution-analytics",
    "/solution-ai",
    "/products",
    "/industries",
    "/industries/education",
    "/industries/fintech",
    "/industries/government",
    "/industries/healthcare",
    "/industries/manufacturing",
    "/industries/retail",
    "/insights",
    "/insights/blog",
    "/insights/case-studies",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${BASE_URL}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...serviceEntries];
}
