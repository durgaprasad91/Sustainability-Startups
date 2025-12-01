import { loadStartups } from "../lib/server/loadStartups";

export default function sitemap() {
  const startups = loadStartups();

  const startupUrls = startups.map((s) => ({
    url: `https://sustainability-startups.vercel.app/startups/${s.slug}`,
    lastModified: new Date(),
  }));

  return [
    {
      url: "https://sustainability-startups.vercel.app/",
      lastModified: new Date(),
    },
    {
      url: "https://sustainability-startups.vercel.app/startups",
      lastModified: new Date(),
    },
    {
      url: "https://sustainability-startups.vercel.app/top-funded",
      lastModified: new Date(),
    },
    ...startupUrls,
  ];
}
