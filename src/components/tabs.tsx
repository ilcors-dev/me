"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "home" },
  { href: "/projects", label: "projects" },
  { href: "/blog", label: "blog" },
  { href: "/bookshelf", label: "bookshelf" },
  { href: "/arts", label: "arts" },
];

export default function Tabs() {
  const pathname = usePathname();

  return tabs.map(({ href, label }) => {
    const active =
      href === "/" ? pathname === "/" : pathname.startsWith(href);

    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
      >
        [{label}]
      </Link>
    );
  });
}
