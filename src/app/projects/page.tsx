import projects from "@/../config/projects.json";
import MdLink from "@/components/md-link";
import Shell from "@/components/shell";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "🛠️ Projects",
  description: "Things I built, open source and for clients.",
};

type Project = (typeof projects)[number];

function ProjectItem({ project }: { project: Project }) {
  return (
    <li>
      {project.githubUrl ? (
        <MdLink href={project.githubUrl}>{project.title}</MdLink>
      ) : (
        <strong>{project.title}</strong>
      )}
      <br />
      {project.description}
      <br />
      <span className="muted">{project.skills.join(" · ").toLowerCase()}</span>
      {project.externalLinks.length > 0 && (
        <ul>
          {project.externalLinks.map((link) => (
            <li key={link.url}>
              <MdLink href={link.url}>{link.title}</MdLink>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

const sections = [
  { title: "Open source", type: "oss" },
  { title: "Client work", type: "commercial" },
];

export default function Page() {
  return (
    <Shell>
      <h1>Projects</h1>
      {sections.map((section) => (
        <section key={section.type}>
          <h2>{section.title}</h2>
          <ul className="spaced">
            {projects
              .filter((p) => p.type === section.type)
              .map((p) => (
                <ProjectItem key={p.title} project={p} />
              ))}
          </ul>
        </section>
      ))}

      <h2>Fun</h2>
      <ul>
        <li>
          <MdLink href="/fun/gol">Game of Life</MdLink>
          <br />
          Conway&apos;s Game of Life in the browser, Rust compiled to WASM.
        </li>
      </ul>
    </Shell>
  );
}
