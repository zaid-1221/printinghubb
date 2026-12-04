"use client";

import { useEffect } from "react";

const HREF =
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap";

/** Load icon font after first paint so it does not block text rendering. */
export default function DeferredMaterialIcons() {
  useEffect(() => {
    if (document.querySelector(`link[data-material-icons]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = HREF;
    link.dataset.materialIcons = "true";
    document.head.appendChild(link);
  }, []);

  return null;
}
