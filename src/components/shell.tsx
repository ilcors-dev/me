import MemojiLoop from "./memoji-loop";
import Tabs from "./tabs";
import ThemeToggle from "./theme-toggle";

/** Page chrome shared by every content page: header, tabs and footer. */
export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main>
      <header className="header">
        <MemojiLoop />
        <div>
          LUCA CORSETTI <span className="cursor">█</span>
          <br />
          SOFTWARE ENGINEER
          <br />
          BOLOGNA, ITALY
        </div>
      </header>
      <nav className="tabs" aria-label="Sections">
        <Tabs />
        <ThemeToggle />
      </nav>
      {children}
      <footer className="footer">
        ~*~ © {new Date().getFullYear()} Luca Corsetti ~*~
      </footer>
    </main>
  );
}
