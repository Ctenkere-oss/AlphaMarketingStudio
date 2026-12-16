import { Showcase } from "@/components/sections/Showcase";

export const metadata = { title: "Portfolio | Alpha Marketing Studio", robots: { index: false } };

export default function Portfolio() {
  return <div className="pt-16"><h1 className="sr-only">Portfolio</h1><Showcase en /></div>;
}
