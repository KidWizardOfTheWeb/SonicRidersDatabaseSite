/* Browse index for /gears/ and /characters/: filter cards by name or tag, keep
   the letter bar in step with what is visible, and mirror the query in the URL
   so a filtered view can be linked to. */
document.addEventListener("DOMContentLoaded", () => {
  const root = document.querySelector("[data-browse]");
  if (!root) return;

  const input = document.getElementById("browseSearch");
  const clearBtn = document.getElementById("browseClear");
  const countEl = document.getElementById("browseCount");
  const emptyEl = document.getElementById("browseEmpty");
  const groups = Array.from(root.querySelectorAll(".browse-group"));
  const cards = Array.from(root.querySelectorAll(".browse-card"));
  const total = cards.length;
  if (!total) return;

  /* The count has to read "12 of 64 gears", so the plural noun is taken from
     what the server printed rather than guessed here. */
  const totalLabel = countEl ? countEl.textContent.trim() : "";
  const nouns = totalLabel.replace(/^\d+\s*/, "");

  const normalize = text => text.toLowerCase().replace(/\s+/g, " ").trim();

  cards.forEach(card => {
    card.dataset.text = normalize(`${card.dataset.name || ""} ${card.dataset.tags || ""}`);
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

    cards.forEach(card => {
      const haystack = card.dataset.text || "";
      const match = tokens.every(token => haystack.includes(token));
      card.hidden = !match;
      if (!match) return;
      shown += 1;
      const group = card.closest(".browse-group");
      if (group) shownLetters.add(group.dataset.letter);
    });

    groups.forEach(group => {
      group.hidden = !shownLetters.has(group.dataset.letter);
    });

    if (countEl) countEl.textContent = tokens.length ? `${shown} of ${total} ${nouns}` : totalLabel;
    if (emptyEl) emptyEl.hidden = shown !== 0;
    if (clearBtn) clearBtn.hidden = tokens.length === 0;

    syncUrl(query.trim());
  };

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
     glossary and gear sheet use. */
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
