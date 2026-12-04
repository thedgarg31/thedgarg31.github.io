"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ImageAsset } from "@/content/types";

/**
 * Image grid with an accessible lightbox:
 * native <dialog> (focus trap + Escape for free), arrow-key navigation, focus returns to the thumbnail.
 */
export function Gallery({ images, label = "Image gallery" }: { images: readonly ImageAsset[]; label?: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const openedFrom = useRef<number | null>(null);

  const open = (i: number) => {
    openedFrom.current = i;
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setIndex(null);
      // Return focus to the thumbnail that opened the viewer.
      if (openedFrom.current !== null) triggerRefs.current[openedFrom.current]?.focus();
      openedFrom.current = null;
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  const current = index === null ? null : images[index];

  return (
    <>
      <ul aria-label={label} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((img, i) => (
          <li key={img.src}>
            <figure>
              <button
                ref={(el) => {
                  triggerRefs.current[i] = el;
                }}
                type="button"
                onClick={() => open(i)}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-bg-sunken"
                aria-label={`Open image: ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
              {img.caption && <figcaption className="mt-2 text-xs leading-snug text-fg-subtle">{img.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current ? current.alt : "Image viewer"}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === dialogRef.current && close()}
        className="m-auto max-h-[92vh] w-[min(1100px,94vw)] rounded-xl border border-border bg-bg p-0 text-fg backdrop:bg-black/80"
      >
        {current && (
          <figure className="flex flex-col">
            <div className="relative flex max-h-[76vh] items-center justify-center bg-bg-sunken">
              {/* eslint-disable-next-line @next/next/no-img-element -- natural-size image inside a dialog */}
              <img src={current.src} alt={current.alt} className="max-h-[76vh] w-auto max-w-full object-contain" />
            </div>
            <figcaption className="flex items-center justify-between gap-4 p-4">
              <span className="text-sm text-fg-muted">
                <span className="mr-2 font-mono text-xs text-fg-subtle">
                  {index! + 1} / {images.length}
                </span>
                {current.caption ?? current.alt}
              </span>
              <span className="flex shrink-0 gap-1">
                <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="inline-flex size-9 items-center justify-center rounded-lg hover:bg-bg-elevated">
                  <ChevronLeft aria-hidden className="size-5" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next image" className="inline-flex size-9 items-center justify-center rounded-lg hover:bg-bg-elevated">
                  <ChevronRight aria-hidden className="size-5" />
                </button>
                <button type="button" onClick={close} aria-label="Close image viewer" className="inline-flex size-9 items-center justify-center rounded-lg hover:bg-bg-elevated">
                  <X aria-hidden className="size-5" />
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
