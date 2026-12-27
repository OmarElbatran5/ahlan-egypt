import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ahlan-egypt.vercel.app";

  const tours = [
    "pyramids-of-giza", "grand-egyptian-museum", "saqqara-step-pyramids",
    "memphis-old-capital", "dahshur-countryside", "pyramids-of-dahshur",
    "nile-cruise-night-cairo", "salah-eldin-citadel-mohamed-ali-mosque",
    "national-civilization-museum", "religious-complex", "cave-church",
    "khan-el-khalili-old-market", "egyptian-museum-tahrir-square",
  ].map((slug) => `/tours/${slug}`);

  return ["", "/tours", "/about", "/contact", "/giza", "/cairo",
    "/alexandria", "/fayoum", ...tours,
  ].map((path) => ({ url: base + path }));
}