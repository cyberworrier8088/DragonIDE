import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: "https://dragonide.app",
            changeFrequency: "weekly",
            priority: 1,
        },
    ];
}