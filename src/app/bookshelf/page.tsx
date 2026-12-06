import MdLink from "@/components/md-link";
import Shell from "@/components/shell";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "📚 Bookshelf",
  description: "The books I've read.",
};

const books: {
  title: string;
  author: string;
  year?: number;
  link?: string;
}[] = [
  {
    title: "Animal Farm",
    author: "George Orwell",
    link: "https://www.goodreads.com/book/show/170448.Animal_Farm",
  },
  {
    title: "1984",
    author: "George Orwell",
    link: "https://www.goodreads.com/book/show/61439040-1984",
  },
  {
    title: "Meditations",
    author: "Marcus Aurelius",
    link: "https://www.goodreads.com/book/show/30659.Meditations",
  },
  {
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    link: "https://www.goodreads.com/book/show/23692271-sapiens",
  },
  {
    title: "Homo Deus: A History of Tomorrow",
    author: "Yuval Noah Harari",
    link: "https://www.goodreads.com/book/show/31138556-homo-deus",
  },
  {
    title: "Computing Machinery And Intelligence",
    author: "Alan Turing",
    link: "https://www.goodreads.com/book/show/17697774-computing-machinery-and-intelligence",
  },
  {
    title: "Lo Scudo Di Talos",
    author: "Valerio Massimo Manfredi",
    link: "https://www.goodreads.com/book/show/3288319-lo-scudo-di-talos",
  },
  {
    title: "The Last Legion",
    author: "Valerio Massimo Manfredi",
    link: "https://www.goodreads.com/book/show/601221.The_Last_Legion",
  },
  {
    title: "Imperium",
    author: "Robert Harris",
    link: "https://www.goodreads.com/book/show/243601.Imperium",
  },
  {
    title: "Lustrum",
    author: "Robert Harris",
    link: "https://www.goodreads.com/book/show/29537159-lustrum",
  },
  {
    title: "Dictator",
    author: "Robert Harris",
    link: "https://www.goodreads.com/book/show/25488982-dictator",
  },
  {
    title: "Protocols: An Operating Manual for the Human Body",
    author: "Andrew D. Huberman",
    link: "https://www.goodreads.com/book/show/214151287",
  },
];

export default function Page() {
  return (
    <Shell>
      <h1>Bookshelf</h1>
      <p>
        This is a list of the books I&apos;ve read or I am currently
        reading.{" "}
      </p>
      <p>In no particular order:</p>
      <ul>
        {books.map((book) => (
          <li key={book.title}>
            {book.link ? (
              <MdLink href={book.link}>{book.title}</MdLink>
            ) : (
              <strong>{book.title}</strong>
            )}{" "}
            <span className="muted">
              by {book.author}
              {book.year ? `, ${book.year}` : ""}
            </span>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
