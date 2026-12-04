/** Keep infinite logo scroll seamless by matching travel distance to one group width. */
export function wireBrandMarquee(root: ParentNode): () => void {
  const tracks = Array.from(
    root.querySelectorAll<HTMLElement>(".brand-marquee__track"),
  );
  if (tracks.length === 0) return () => {};

  const cleanups: Array<() => void> = [];

  for (const track of tracks) {
    const firstGroup = track.querySelector<HTMLElement>(".brand-marquee__group");
    if (!firstGroup) continue;

    const syncDistance = () => {
      const width = firstGroup.getBoundingClientRect().width;
      if (width > 0) {
        track.style.setProperty("--brand-marquee-distance", `${width}px`);
      }
    };

    syncDistance();

    const resizeObserver = new ResizeObserver(syncDistance);
    resizeObserver.observe(firstGroup);

    const images = Array.from(track.querySelectorAll("img"));
    for (const image of images) {
      if (!image.complete) {
        image.addEventListener("load", syncDistance);
      }
    }

    cleanups.push(() => {
      resizeObserver.disconnect();
      for (const image of images) {
        image.removeEventListener("load", syncDistance);
      }
      track.style.removeProperty("--brand-marquee-distance");
    });
  }

  return () => {
    for (const cleanup of cleanups) cleanup();
  };
}
