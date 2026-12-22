import type { MetadataRoute } from "next";
import { SITE } from "@/lib/flags";

// Required for metadata routes under `output: "export"`.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE}/` }];
}
