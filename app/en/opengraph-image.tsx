import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";
import { heroEn } from "@/content/en";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Alpha Marketing Studio — digital acquisition in Montréal";

export default function Image() {
  return ogImage({ title: heroEn.h1, langue: "en" });
}
