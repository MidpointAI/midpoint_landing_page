"use client";

import { useEffect, useRef } from "react";
import { CloseIcon } from "../icons";
import { replaceHash, useHash } from "../use-hash";
import { FloodStory } from "./flood-story";

/** Side panel for the flood story. /resources#plumber opens it. */
export function FloodReader() {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = useHash() === "plumber";

  useEffect(() => {
    if (open && !dialog.current?.open) {
      dialog.current?.showModal();
      dialog.current?.scrollTo(0, 0);
    }
    if (!open) dialog.current?.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      id="field-reader"
      className="field-reader"
      aria-labelledby="plumber-title"
      onClose={() => {
        if (window.location.hash === "#plumber") replaceHash("case-studies");
      }}
      onClick={(event) => {
        // The backdrop is everything left of the panel.
        if (event.clientX && event.clientX < event.currentTarget.getBoundingClientRect().left)
          event.currentTarget.close();
      }}
    >
      <div className="field-bar">
        <span className="cap">Jobsite story</span>
        <button
          type="button"
          className="round"
          aria-label="Close article"
          onClick={() => dialog.current?.close()}
        >
          <CloseIcon />
        </button>
      </div>
      <FloodStory />
    </dialog>
  );
}
