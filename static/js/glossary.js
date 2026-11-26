/* Glossary index: filter terms by title or definition text, keep the A–Z bar
   in step with what is visible, and mirror the query in the URL so a search
   can be linked to. */
document.addEventListener("DOMContentLoaded", () => {
  const root = document.querySelector("[data-glossary]");
  if (!root) return;

  const input = document.getElementById("glossarySearch");
  const clearBtn = document.getElementById("glossaryClear");
  const countEl = document.getElementById("glossaryCount");
  const emptyEl = document.getElementById("glossaryEmpty");
  const groups = Array.from(root.querySelectorAll(".gloss-group"));
  const entries = Array.from(root.querySelectorAll(".gloss-entry"));
  const tocLinks = Array.from(root.querySelectorAll(".gloss-toc__link"));
  const tocGroups = Array.from(root.querySelectorAll(".gloss-toc__group"));
  const byId = new Map(entries.map(entry => [entry.id, entry]));
  const total = entries.length;
  if (!total) return;

  const normalize = text => text.toLowerCase().replace(/\s+/g, " ").trim();

  /* The searchable text is captured once: each card holds its term and its
     full definition, so a word from a definition finds the term. */
  entries.forEach(entry => {
    entry.dataset.text = normalize(entry.textContent);
  });

  const syncUrl = query => {
    const url = new URL(window.location.href);
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url.toString());
  };

  const apply = query => {
    const tokens = normalize(query).split(" ").filter(Boolean);
    const shownLetters = new Set();
    let shown = 0;

    entries.forEach(entry => {
      const haystack = entry.dataset.text || "";
      const match = tokens.every(token => haystack.includes(token));
      entry.hidden = !match;
      if (!match) return;
      shown += 1;
      const group = entry.closest(".gloss-group");
      if (group) shownLetters.add(group.dataset.letter);
    });

    groups.forEach(group => {
      group.hidden = !shownLetters.has(group.dataset.letter);
    });

    /* The term rail mirrors the list, so a search hides the terms it filtered
       out and drops the letter headings left with nothing under them. */
    tocLinks.forEach(link => {
      const entry = byId.get(link.getAttribute("href").slice(1));
      link.hidden = Boolean(entry && entry.hidden);
    });

    tocGroups.forEach(group => {
      group.hidden = !Array.from(group.querySelectorAll(".gloss-toc__link")).some(link => !link.hidden);
    });

    if (countEl) countEl.textContent = tokens.length ? `${shown} of ${total} terms` : `${total} terms`;
    if (emptyEl) emptyEl.hidden = shown !== 0;
    if (clearBtn) clearBtn.hidden = tokens.length === 0;

    syncUrl(query.trim());
  };

  /* Cross-links in definitions point at the other term's own page. The target
     is already on this page, so they jump to its card instead of leaving. */
  const anchorsByUrl = new Map();
  entries.forEach(entry => {
    if (entry.dataset.url) anchorsByUrl.set(entry.dataset.url.replace(/\/+$/, ""), entry.id);
  });

  root.querySelectorAll(".gloss-entry__body a[href]").forEach(link => {
    const id = anchorsByUrl.get(link.pathname.replace(/\/+$/, ""));
    const target = id && document.getElementById(id);
    if (!target) return;
    link.setAttribute("href", `#${id}`);
    /* An active search can be hiding the target, so drop it before jumping. */
    link.addEventListener("click", () => {
      if (!input?.value || !target.hidden) return;
      input.value = "";
      apply("");
    });
  });

  /* A term jumped to from the rail stays marked in it, so the rail shows which
     term the page is on. Hrefs are compared decoded: some term ids contain a
     slash, which survives as written. */
  const railTargets = tocLinks.map(link => {
    const id = link.getAttribute("href").slice(1);
    try {
      return decodeURIComponent(id);
    } catch (error) {
      return id;
    }
  });

  const markCurrent = () => {
    let id = window.location.hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch (error) {
      /* A malformed escape cannot name a term; compare it as written. */
    }
    tocLinks.forEach((link, index) => {
      link.classList.toggle("is-current", Boolean(id) && railTargets[index] === id);
    });
  };

  markCurrent();
  window.addEventListener("hashchange", markCurrent);

  const initial = new URLSearchParams(window.location.search).get("q") || "";
  if (input) input.value = initial;
  apply(initial);

  let frame = 0;
  input?.addEventListener("input", event => {
    const value = event.target.value;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => apply(value));
  });

  clearBtn?.addEventListener("click", () => {
    if (input) {
      input.value = "";
      input.focus();
    }
    apply("");
  });

  /* "/" jumps to the search box, Escape clears it — the same shortcuts the
     gear sheet uses. */
  document.addEventListener("keydown", event => {
    const target = event.target;
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable;
    if (event.key === "/" && !typing) {
      event.preventDefault();
      input?.focus();
      input?.select();
    }
    if (event.key === "Escape" && document.activeElement === input && input.value) {
      input.value = "";
      apply("");
    }
  });
});
