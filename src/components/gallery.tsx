"use client";

import type { Artwork } from "@/content/arts";
import { useRef, useState } from "react";

function Label({ art }: { art: Artwork }) {
  return (
    <figcaption className="label">
      <strong>{art.title}</strong>
      <br />
      {art.author}, {art.year}
      <br />
      <span className="muted">
        {art.medium} · {art.place}
      </span>
      {art.note && (
        <>
          <br />
          <span className="note">{art.note}</span>
        </>
      )}
    </figcaption>
  );
}

/** "Wall" gallery: one painting per row; a click opens it full size. */
export default function Gallery({ arts }: { arts: Artwork[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Artwork | null>(null);

  const show = (art: Artwork) => {
    setOpen(art);
    dialog.current?.showModal();
  };

  return (
    <>
      <div className="wall">
        {arts.map((art, i) => (
          <figure key={art.image.src} className="art">
            <div className="muted">fig. {String(i + 1).padStart(2, "0")}</div>
            <button
              type="button"
              className="frame"
              onClick={() => show(art)}
              aria-label={`View ${art.title} full size`}
            >
              {/* Static export: next/image cannot optimize, a plain img is enough. */}
              <img
                src={art.image.src}
                width={art.image.width}
                height={art.image.height}
                alt={`${art.title} by ${art.author}`}
                loading={i === 0 ? "eager" : "lazy"}
              />
            </button>
            <Label art={art} />
          </figure>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="viewer"
        onClick={(e) => {
          if (e.target === e.currentTarget || e.target instanceof HTMLImageElement) {
            dialog.current?.close();
          }
        }}
        onClose={() => setOpen(null)}
      >
        {open && (
          <figure>
            <img
              src={open.image.src}
              width={open.image.width}
              height={open.image.height}
              alt={`${open.title} by ${open.author}`}
            />
            <Label art={open} />
            <p className="muted">
              source:{" "}
              <a href={open.source} target="_blank" rel="noopener noreferrer">
                wikimedia commons
              </a>{" "}
              · esc to close
            </p>
          </figure>
        )}
      </dialog>
    </>
  );
}
