import { Showcase } from "@/components/sections/Showcase";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Montréal Video Portfolio | Alpha Marketing Studio",
  description: "Explore video ads, social media content and real estate tours created for businesses in Greater Montréal by Alpha Marketing Studio and AC Productions.",
  path: "/en/portfolio",
});

export default function Portfolio() {
  return <div className="pt-16"><Showcase en /></div>;
}
