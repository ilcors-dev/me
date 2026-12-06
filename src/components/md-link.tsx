import Link from "next/link";

/** Shortens a URL for display: no protocol, no "www.", long paths elided. */
function display(href: string) {
  const url = href.replace(/^(https?:\/\/|mailto:)/, "").replace(/^www\./, "");
  const trimmed = url.replace(/\/$/, "");

  if (trimmed.length <= 40) {
    return trimmed;
  }

  return `${trimmed.split("/")[0]}/…`;
}

/** A link rendered as Markdown source: `[label](url)`. */
export default function MdLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const content = (
    <>
      [{children}]<span className="muted">({display(href)})</span>
    </>
  );

  if (href.startsWith("/")) {
    return <Link href={href}>{content}</Link>;
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  );
}
