/* patch notes: marks the section you're in on the contents rail and keeps that
   entry in view when the rail itself has to scroll. the rail is built from the
   page's headings so each link gets matched to the heading it points at and not
   to a hardcoded list */
document.addEventListener("DOMContentLoaded", () => {
  const rail = document.querySelector("[data-patch-toc]");
  if (!rail) return;

  const items = Array.from(rail.querySelectorAll('a[href^="#"]'))
    .map(link => {
      let id = link.getAttribute("href").slice(1);
      try {
        id = decodeURIComponent(id);
      } catch (error) {
        /* a malformed escape stays as written and just finds no heading */
      }
      const heading = document.getElementById(id);
      return heading ? { link, heading } : null;
    })
    .filter(Boolean);
  if (!items.length) return;

  let current = null;

  /* how far down the window a heading has to be before you count as being in it.
     below the heading's own line so the highlight changes once the section has
     clearly arrived and not as it comes into view */
  const threshold = () => Math.min(window.innerHeight * 0.35, 220);

  /* the rail scrolls on its own once a version has enough headings, and the
     highlighted entry shouldn't sit above or below the visible part */
  const keepVisible = link => {
    const railBox = rail.getBoundingClientRect();
    const linkBox = link.getBoundingClientRect();
    if (linkBox.top < railBox.top + 8) {
      rail.scrollTop += linkBox.top - railBox.top - 8;
    } else if (linkBox.bottom > railBox.bottom - 8) {
      rail.scrollTop += linkBox.bottom - railBox.bottom + 8;
    }
  };

  const mark = () => {
    /* at the very bottom of the page the last heading is the one you're reading,
       even if it's short enough that its line never reached the top */
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    const line = atBottom ? Infinity : window.scrollY + threshold();

    /* the items follow the document so the last one whose heading crossed the line
       is the section you're reading */
    let active = items[0];
    for (const item of items) {
      if (item.heading.getBoundingClientRect().top + window.scrollY <= line) active = item;
      else break;
    }

    if (!active || active.link === current) return;
    if (current) current.classList.remove("is-current");
    current = active.link;
    current.classList.add("is-current");
    keepVisible(current);
  };

  /* scroll fires many times a frame, the work happens once per frame */
  let frame = 0;
  const request = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      mark();
    });
  };

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  window.addEventListener("hashchange", request);
  /* the browser restores its own scroll position for a hash after load, which the
     first mark doesn't see */
  window.addEventListener("load", mark);

  mark();
});
