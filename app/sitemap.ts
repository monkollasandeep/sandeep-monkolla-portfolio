import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap { const base = "https://sandeep-monkolla-portfolio.vercel.app"; return [{url:base,changeFrequency:"monthly",priority:1},{url:base+"/resume",changeFrequency:"yearly",priority:.6}]; }
