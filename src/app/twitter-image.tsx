import { siteConfig } from "@/lib/site";
import OpenGraphImage from "./opengraph-image";

export const runtime = "nodejs";
export const alt = `${siteConfig.name} — ${siteConfig.shortRole}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function TwitterImage() {
  return OpenGraphImage();
}
