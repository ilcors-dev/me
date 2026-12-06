export type Post = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
};

/** Blog posts, newest first. Each slug maps to `src/app/blog/<slug>`. */
export const posts: Post[] = [
  {
    slug: "maang",
    title: "My journey to MAANG",
    description:
      "Where my passion for programming began, leading to my first big achievement - step by step.",
    date: "2024-11-04",
  },
];
