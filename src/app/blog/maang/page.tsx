import Shell from "@/components/shell";
import { posts } from "@/content/posts";
import { Metadata } from "next";
import Post from "./post.mdx";

const post = posts.find((p) => p.slug === "maang")!;

export const metadata: Metadata = {
  title: post.title,
  description: post.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    countryName: "Italy",
    images:
      "https://ilcors.dev/memojis/7e539d2c025d7d4e48fbd6607da77b48-sticker.png",
    siteName: post.title,
    description: post.description,
    url: "https://ilcors.dev/blog/maang",
  },
};

export default function Page() {
  return (
    <Shell>
      <article>
        <h1>{post.title}</h1>
        <p>
          <time dateTime={post.date}>{post.date}</time>
        </p>
        <Post />
      </article>
    </Shell>
  );
}
