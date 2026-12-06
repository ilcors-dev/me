import MdLink from "@/components/md-link";
import Shell from "@/components/shell";
import { posts } from "@/content/posts";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "👋🏻 Hi, I'm Luca",
  description: "A software engineer from Italy, Bologna.",
};

const links = [
  { label: "github", href: "https://github.com/ilcors-dev" },
  { label: "x", href: "https://x.com/llcors" },
  { label: "linkedin", href: "https://www.linkedin.com/in/lucacorsettidev" },
  { label: "leetcode", href: "https://leetcode.com/u/ilcors-dev/" },
  {
    label: "résumé",
    href: "https://docs.google.com/document/d/1NvZ0JrBKd_C42G7u32PVn69v0q2-7Czw/edit?usp=sharing&ouid=117923712126612286389&rtpof=true&sd=true",
  },
];

export default function Home() {
  return (
    <Shell>
      <h1>About</h1>
      <p>👨🏻‍💻 I talk to computers and they (sometimes) respond to me.</p>
      <p>
        📚 I hold a MSc degree in computer engineering and I&apos;m currently working at <MdLink href="https://www.jethr.com/">Jet HR</MdLink> trying to bring an end to italian bureaucracy.
      </p>
      <p>
        🔬 I&apos;m a curious person. In my free time, I love experimenting with
        new technologies, learning new things.
      </p>
      <p>
        ⛰️ I&apos;m not afraid of challenges; they are meant to be overcome. I
        enjoy feeding my brain with new problems to solve.
      </p>

      <h2>Links</h2>
      <ul>
        {links.map(({ label, href }) => (
          <li key={label}>
            <MdLink href={href}>{label}</MdLink>
          </li>
        ))}
      </ul>

      <h2>Latest writing</h2>
      <ul>
        {posts.slice(0, 3).map((post) => (
          <li key={post.slug}>
            <MdLink href={`/blog/${post.slug}`}>{post.title}</MdLink>{" "}
            <time dateTime={post.date}>{post.date}</time>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
