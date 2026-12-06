import { Metadata } from "next";
import GameOfLife from "./game-of-life";

export const metadata: Metadata = {
  title: "Game of Life",
  description: "Conway's Game of Life in the browser, Rust compiled to WASM.",
};

export default function Page() {
  return (
    <main>
      <GameOfLife />
    </main>
  );
}
