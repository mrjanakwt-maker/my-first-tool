import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://summarizeai.com", lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: "https://summarizeai.com/privacy", lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
    { url: "https://summarizeai.com/terms", lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
    { url: "https://summarizeai.com/refund", lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
  ];
}
