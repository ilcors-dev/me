"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Universe } from "./wasm/pkg";

/** Cell side in device pixels. */
const CELL_SIZE = 30;
/** Time between generations: slow enough to follow patterns, fast enough to feel alive. */
const GENERATION_MS = 150;
/** Wait for the resize to settle before the universe is rebuilt. */
const RESIZE_DEBOUNCE_MS = 200;
/** Same color as the canvas background, so the gaps between cells disappear. */
const DEAD = "#000000";
const ALIVE = "#30FF88";

const GameOfLife: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const restartRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    let cancelled = false;
    let frame = 0;
    let resizeTimer: number | undefined;
    let universe: Universe | undefined;

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(restartRef.current, RESIZE_DEBOUNCE_MS);
    };

    // Dynamic import: the WASM glue runs only in the browser, never during
    // the static prerender, and stays out of the shared bundle.
    import("./wasm/pkg").then(async (wasm) => {
      await wasm.default();

      if (cancelled) {
        return;
      }

      const spawn = () => {
        cancelAnimationFrame(frame);
        universe?.free();

        const dpr = window.devicePixelRatio || 1;
        canvas.width = Math.round(window.innerWidth * dpr);
        canvas.height = Math.round(window.innerHeight * dpr);

        // The compiled `render` draws cell (r, c) at x = r * size, y = c * size,
        // so the first argument counts cells along the y axis and the second
        // along the x axis. Round up so partial cells cover the screen edges.
        const current = wasm.Universe.new(
          Math.ceil(canvas.height / CELL_SIZE),
          Math.ceil(canvas.width / CELL_SIZE),
          CELL_SIZE,
          canvas.id,
        );
        universe = current;

        // `render` paints every cell on top of the previous frame, and the
        // anti-aliased corners of dead cells leave faint ghosts of old live
        // cells. Clear the canvas first so each generation starts clean.
        const context = canvas.getContext("2d")!;
        const draw = () => {
          context.fillStyle = DEAD;
          context.fillRect(0, 0, canvas.width, canvas.height);
          current.render(DEAD, ALIVE);
        };
        draw();

        let last = performance.now();
        const loop = (now: number) => {
          if (now - last >= GENERATION_MS) {
            last = now;
            current.tick();
            draw();
          }
          frame = requestAnimationFrame(loop);
        };
        frame = requestAnimationFrame(loop);
      };

      restartRef.current = spawn;
      spawn();
      window.addEventListener("resize", onResize);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      universe?.free();
    };
  }, []);

  return (
    <>
      <canvas id="gol" ref={canvasRef} className="gol-canvas" />
      <nav className="gol-bar" aria-label="Game of Life">
        <Link href="/projects">[← back]</Link>
        <span>conway&apos;s game of life · rust → wasm</span>
        <button type="button" onClick={() => restartRef.current()}>
          [restart]
        </button>
      </nav>
    </>
  );
};

export default GameOfLife;
