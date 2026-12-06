import Gallery from "@/components/gallery";
import Shell from "@/components/shell";
import { arts } from "@/content/arts";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "🖼️ Arts",
  description: "A small virtual gallery of paintings I like.",
};

export default function Page() {
  return (
    <Shell>
      <h1>Arts</h1>
      <p>Some paintings I like.</p>
      <Gallery arts={arts} />
    </Shell>
  );
}
