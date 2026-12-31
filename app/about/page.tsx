import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = { title: "About | Rooted" };

export default function AboutPage() {
  return <About />;
}
