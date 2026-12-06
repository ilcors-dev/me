import MdLink from "@/components/md-link";
import Shell from "@/components/shell";
import { posts } from "@/content/posts";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "✍🏻  Blog",
  description:
    "A glimpse of my thoughts, ideas and projects. A place where I share bits of me.",
};

export default function Page() {
  return (
    <Shell>
      <h1>Blog</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.slug}>
            <time dateTime={post.date}>{post.date}</time>{" "}
            <MdLink href={`/blog/${post.slug}`}>{post.title}</MdLink>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
