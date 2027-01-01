"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CloseIcon, ExpandIcon } from "./icons";

function Viewer({
  title,
  onClose,
  children,
}: {
  title: React.ReactNode;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return createPortal(
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="viewer-bar">
        <strong id={titleId}>{title}</strong>
        <button
          className="round close"
          type="button"
          aria-label="Close viewer"
          onClick={() => ref.current?.close()}
        >
          <CloseIcon />
        </button>
      </div>
      <div className="media-space">{children}</div>
    </dialog>,
    document.body,
  );
}

const FILM_TITLE = "What a certificate can miss";

/** Opens the 54-second endorsement example. */
export function FilmButton({
  className,
  label,
  children,
}: {
  className?: string;
  label?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} aria-label={label} onClick={() => setOpen(true)}>
        {children}
      </button>
      {open ? (
        <Viewer title={FILM_TITLE} onClose={() => setOpen(false)}>
          <video
            src="/media/review.mp4"
            aria-label={FILM_TITLE}
            controls
            autoPlay
            playsInline
            preload="metadata"
          />
        </Viewer>
      ) : null}
    </>
  );
}

/** A screenshot with a caption that opens at full size. */
export function ZoomFigure({
  src,
  alt,
  width,
  height,
  label,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  label: string;
  caption: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <figure>
      <button type="button" className="screen" aria-label={label} onClick={() => setOpen(true)}>
        <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 820px) 90vw, 50vw" />
        <ExpandIcon />
      </button>
      <figcaption>{caption}</figcaption>
      {open ? (
        <Viewer title={caption} onClose={() => setOpen(false)}>
          <Image src={src} alt={alt} width={width} height={height} sizes="1100px" />
        </Viewer>
      ) : null}
    </figure>
  );
}
