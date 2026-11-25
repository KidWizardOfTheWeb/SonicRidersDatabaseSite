/* Spreadsheet search, tier filtering, sorting, column visibility, and URL state. */
document.addEventListener("DOMContentLoaded", () => {
  const table = document.getElementById("gearSheetTable");
  if (!table) return;

  const tbody = table.querySelector("tbody");
  const headers = Array.from(table.querySelectorAll("th"));
  const searchInput = document.getElementById("sheetSearch");
  const levelButtons = Array.from(document.querySelectorAll(".level-filter-btn"));
  const copyBtn = document.getElementById("copyShareUrl");
  const resetBtn = document.getElementById("resetSheetState");
  const rowCountEl = document.getElementById("sheetRowCount");
  const columnsBtn = document.getElementById("toggleColumnsBtn");
  const columnPanel = document.getElementById("columnPanel");
  const columnToggles = document.getElementById("columnToggles");
  const colSlugToIndex = {};
  headers.forEach((th, idx) => { if (th.dataset.col) colSlugToIndex[th.dataset.col] = idx; });

  const initialRows = Array.from(tbody.querySelectorAll(".sheet-row"));
  const rowCache = initialRows.map((row, idx) => {
    const cellEls = Array.from(row.children);
    const rawCells = cellEls.map(td => td.textContent.trim());
    return {
      el: row, cellEls,
      levelFlags: cellEls.map(td => td.classList.contains("level-cell")),
      originalIndex: idx,
      text: row.textContent.toLowerCase(),
      rawCells,
      cells: [...rawCells]
    };
  });

  let currentSortCol = -1;
  let currentSortDir = 1;
  let currentLevel = "all";

  /* Which readings a cell shows at the selected level, each with the tier it
     belongs to. Level 3 is the last rung of the ladder, so a level 4 gear keeps
     its fourth reading on screen there instead of dropping one of them. */
  const getTierSlots = (fullText, level) => {
    const parts = (fullText || "").split("/").map(part => part.trim()).filter(Boolean);
    if (!parts.length) return [];
    if (level === "all") return parts.map((text, i) => ({ label: `Lv. ${i + 1}`, text }));
    const index = parseInt(level, 10);
    if (index === 2 && parts.length > 3) {
      return parts.slice(2).map((text, i) => ({ label: `Lv. ${i + 3}`, text }));
    }
    const at = Math.min(index, parts.length - 1);
    return [{ label: `Lv. ${at + 1}`, text: parts[at] }];
  };

  /* The same readings as plain text, which is what sorting compares. */
  const getTierDisplayText = (fullText, level) => {
    const slots = getTierSlots(fullText, level);
    return slots.length ? slots.map(slot => slot.text).join(" / ") : fullText;
  };

  /* "177 / 190 / 210" reads poorly in a dense sheet, so each tier gets its own
     slot with a hairline divider: the values line up row to row and the
     progression is visible without slash noise. */
  const setLevelCell = (span, fullText, level) => {
    const slots = getTierSlots(fullText, level);
    span.textContent = "";
    span.classList.toggle("tier-list", slots.length > 1);
    if (slots.length <= 1) {
      span.removeAttribute("title");
      span.textContent = slots.length ? slots[0].text : (fullText || "");
      return;
    }
    slots.forEach(slot => {
      const value = document.createElement("span");
      value.className = "tier-val";
      value.textContent = slot.text;
      span.appendChild(value);
    });
    span.title = slots.map(slot => `${slot.label}: ${slot.text}`).join("  ·  ");
  };

  /* Every number in a reading, e.g. [145, 195] for "145-195". A hyphen between
     digits is a range, not a sign: it is spaced out first so "145-195" does not
     read as "145, -195" and "-45% - +15%" keeps both of its signs. */
  const numbersIn = value => {
    const cleaned = (value || "")
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/(\d)\s*-\s*(?=\d)/g, "$1 ");
    const matches = cleaned.match(/[-+]?\d+(?:\.\d+)?/g);
    return matches ? matches.map(Number) : [];
  };

  /* One number per tier in a cell such as "177 / 190 / 210". A range counts by
     its high end, matching how the max-sorted columns are ranked. */
  const splitTierValues = value => {
    const text = (value || "").trim();
    if (!text || text === "-") return [];
    return text.split("/")
      .map(part => {
        const numbers = numbersIn(part);
        return numbers.length ? Math.max(...numbers) : null;
      })
      .filter(number => number !== null && !Number.isNaN(number));
  };

  /* Tier progression sparklines: bars are scaled against the best gear in
     the sheet so heights stay comparable between rows. */
  const SPARK_COLUMNS = ["top_speed", "drift_cap"];
  const sparkMax = {};
  SPARK_COLUMNS.forEach(key => {
    const c = colSlugToIndex[key];
    let max = 0;
    if (c !== undefined) {
      rowCache.forEach(item => {
        splitTierValues(item.rawCells[c]).forEach(number => { if (number > max) max = number; });
      });
    }
    sparkMax[key] = max || 1;
  });

  const buildSpark = (values, max) => {
    if (values.length < 2) return null;
    const spark = document.createElement("span");
    spark.className = "tier-spark";
    spark.setAttribute("aria-hidden", "true");
    spark.title = `Lv. 1–${values.length}: ${values.join(" / ")}`;
    values.forEach(value => {
      const bar = document.createElement("i");
      bar.style.height = `${Math.max(8, Math.round((value / max) * 100))}%`;
      spark.appendChild(bar);
    });
    return spark;
  };

  /* Wrap level cells in a span so the level filter can rewrite the number
     without destroying the sparkline beside it. */
  rowCache.forEach(item => {
    item.textEls = [];
    item.cellEls.forEach((cell, c) => {
      if (!item.levelFlags[c]) return;
      const span = document.createElement("span");
      span.className = "level-text";
      cell.textContent = "";
      cell.appendChild(span);
      item.textEls[c] = span;
      setLevelCell(span, item.rawCells[c], "all");
    });
    SPARK_COLUMNS.forEach(key => {
      const c = colSlugToIndex[key];
      if (c === undefined) return;
      const spark = buildSpark(splitTierValues(item.rawCells[c]), sparkMax[key]);
      if (spark) item.cellEls[c].appendChild(spark);
    });
  });

  table.classList.add("tier-all");

  /* Column visibility. Cells are hidden with a class rather than removed so
     any index-based lookup (e.g. the comparison panel) stays stable. */
  const STORAGE_KEY = "sonicriders:sheetColumns";
  const allColumns = headers.filter(th => th.dataset.col).map(th => th.dataset.col);
  const lockedColumns = new Set(["name"]);
  const columnCheckboxes = new Map();
  let visibleColumns = new Set(allColumns);

  const saveColumns = () => {
    try {
      if (visibleColumns.size === allColumns.length) localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, JSON.stringify([...visibleColumns]));
    } catch (error) {
      /* Private browsing or a full quota: column choice just stays session-only. */
    }
  };

  const loadColumns = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!Array.isArray(saved)) return;
      const next = new Set(saved.filter(key => allColumns.includes(key)));
      lockedColumns.forEach(key => next.add(key));
      if (next.size) visibleColumns = next;
    } catch (error) {
      /* Ignore unreadable storage and fall back to every column. */
    }
  };

  const applyColumnVisibility = (skipSave = false) => {
    headers.forEach((th, idx) => {
      const key = th.dataset.col;
      if (!key) return;
      const hidden = !visibleColumns.has(key);
      th.classList.toggle("sheet-col-hidden", hidden);
      rowCache.forEach(item => item.cellEls[idx].classList.toggle("sheet-col-hidden", hidden));
      const checkbox = columnCheckboxes.get(key);
      if (checkbox) checkbox.checked = !hidden;
    });
    if (!skipSave) saveColumns();
  };

  if (columnToggles) {
    allColumns.forEach(key => {
      const th = headers[colSlugToIndex[key]];
      const label = th && th.firstChild ? th.firstChild.textContent.trim() : key;
      const wrapper = document.createElement("label");
      wrapper.className = "column-toggle";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = true;
      checkbox.disabled = lockedColumns.has(key);
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) visibleColumns.add(key);
        else visibleColumns.delete(key);
        applyColumnVisibility();
        if (currentSortCol !== -1 && headers[currentSortCol]?.dataset.col === key && !checkbox.checked) {
          clearSort();
          syncUrlState();
        }
      });
      columnCheckboxes.set(key, checkbox);
      wrapper.appendChild(checkbox);
      wrapper.appendChild(document.createTextNode(` ${label}`));
      columnToggles.appendChild(wrapper);
    });
  }

  /* Single point for the menu's open state so other actions can dismiss it. */
  const setColumnPanel = open => {
    if (!columnPanel) return;
    columnPanel.hidden = !open;
    columnsBtn?.classList.toggle("active", open);
    columnsBtn?.setAttribute("aria-expanded", String(open));
  };

  columnsBtn?.addEventListener("click", () => setColumnPanel(columnPanel.hidden));

  const updateRowCount = () => {
    if (!rowCountEl) return;
    const visible = rowCache.filter(r => r.el.style.display !== "none").length;
    rowCountEl.textContent = `${visible} / ${rowCache.length} gears`;
  };

  const syncUrlState = () => {
    const url = new URL(window.location.href);
    const query = searchInput ? searchInput.value.trim() : "";
    query ? url.searchParams.set("q", query) : url.searchParams.delete("q");
    currentLevel !== "all"
      ? url.searchParams.set("lvl", String(parseInt(currentLevel, 10) + 1))
      : url.searchParams.delete("lvl");
    if (currentSortCol !== -1 && headers[currentSortCol]?.dataset.col) {
      url.searchParams.set("sort", headers[currentSortCol].dataset.col);
      url.searchParams.set("dir", currentSortDir === 1 ? "asc" : "desc");
    } else {
      url.searchParams.delete("sort");
      url.searchParams.delete("dir");
    }
    window.history.replaceState(null, "", url.toString());
  };

  const applyLevelFilter = (level, skipUrlSync = false) => {
    currentLevel = level;
    table.classList.toggle("tier-all", level === "all");
    levelButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.level === level));
    rowCache.forEach(item => {
      item.cellEls.forEach((cell, c) => {
        if (!item.levelFlags[c]) return;
        const value = getTierDisplayText(item.rawCells[c], level);
        item.cells[c] = value;
        const target = item.textEls[c] || cell;
        setLevelCell(target, item.rawCells[c], level);
      });
    });
    if (!skipUrlSync) syncUrlState();
    document.dispatchEvent(new CustomEvent("sheet:levelchange", { detail: { level } }));
  };

  const applySearchFilter = (query, skipUrlSync = false) => {
    const q = query.toLowerCase().trim();
    rowCache.forEach(item => { item.el.style.display = item.text.includes(q) ? "" : "none"; });
    updateRowCount();
    if (!skipUrlSync) syncUrlState();
  };

  const parseNum = (val, mode) => {
    if (!val || val === "-") return null;
    const nums = numbersIn(val);
    if (!nums.length) return null;
    return mode === "max" || mode === "signed" ? Math.max(...nums) : nums[0];
  };

  /* Sorting a stat column turns the sheet into a leaderboard, so the frozen
     name column shows where each gear placed. Ties share a rank and rows the
     sort cannot place (no reading for that column) stay unranked. Ranks cover
     the whole sheet, so searching never renumbers them. */
  const nameColIndex = colSlugToIndex.name;

  const clearRankBadges = () => {
    table.querySelectorAll("td.sticky-name .rank-badge").forEach(badge => badge.remove());
  };

  const updateRankBadges = () => {
    clearRankBadges();
    if (nameColIndex === undefined || currentSortCol === -1) return;
    const th = headers[currentSortCol];
    if (!th || th.dataset.col === "name") return;
    const sortType = th.dataset.type || "text";
    const sortMode = th.dataset.sortMode || "first";
    const label = th.firstChild ? th.firstChild.textContent.trim() : th.dataset.col;

    /* Ranks read by value, not by row order: the best reading is always #1, so
       flipping the sort direction reverses the list without renumbering it. */
    const ranked = rowCache
      .map(item => {
        const value = item.cells[currentSortCol];
        if (sortType === "num") {
          const number = parseNum(value, sortMode);
          return number === null ? null : { item, number, key: `#${number}` };
        }
        return value === "-" ? null : { item, number: null, key: value.toLowerCase() };
      })
      .filter(Boolean);

    ranked.sort((a, b) => {
      if (a.number !== null && b.number !== null) return b.number - a.number;
      return a.key === b.key
        ? 0
        : b.key.localeCompare(a.key, undefined, { numeric: true, sensitivity: "base" });
    });

    let rank = 0;
    let lastKey = null;
    ranked.forEach(entry => {
      if (entry.key !== lastKey) {
        rank += 1;
        lastKey = entry.key;
      }
      const cell = entry.item.cellEls[nameColIndex];
      if (!cell) return;
      const badge = document.createElement("span");
      badge.className = rank <= 3 ? `rank-badge rank-${rank}` : "rank-badge";
      badge.textContent = String(rank);
      badge.title = `Rank ${rank} by ${label}`;
      cell.insertBefore(badge, cell.firstChild);
    });
  };

  const applySort = (colIndex, dir, skipUrlSync = false) => {
    const th = headers[colIndex];
    if (!th || !th.classList.contains("sortable")) return;
    const sortType = th.dataset.type || "text";
    const sortMode = th.dataset.sortMode || "first";
    currentSortCol = colIndex;
    currentSortDir = dir;
    headers.forEach(h => {
      h.classList.remove("sort-asc", "sort-desc");
      const indicator = h.querySelector(".sort-indicator");
      if (indicator) indicator.textContent = "⇅";
    });
    th.classList.add(dir === 1 ? "sort-asc" : "sort-desc");
    const activeIndicator = th.querySelector(".sort-indicator");
    if (activeIndicator) activeIndicator.textContent = dir === 1 ? "▲" : "▼";

    rowCache.sort((a, b) => {
      const va = a.cells[colIndex], vb = b.cells[colIndex];
      if (sortType === "num") {
        const na = parseNum(va, sortMode), nb = parseNum(vb, sortMode);
        if (na === null && nb === null) return 0;
        if (na === null) return 1;
        if (nb === null) return -1;
        return (na - nb) * dir;
      }
      if (va === "-") return vb === "-" ? 0 : 1;
      if (vb === "-") return -1;
      return va.localeCompare(vb, undefined, { numeric: true, sensitivity: "base" }) * dir;
    });
    const fragment = document.createDocumentFragment();
    rowCache.forEach(item => fragment.appendChild(item.el));
    tbody.appendChild(fragment);
    updateRankBadges();
    if (!skipUrlSync) syncUrlState();
  };

  const clearSort = () => {
    currentSortCol = -1;
    currentSortDir = 1;
    headers.forEach(h => {
      h.classList.remove("sort-asc", "sort-desc");
      const indicator = h.querySelector(".sort-indicator");
      if (indicator) indicator.textContent = "⇅";
    });
    rowCache.sort((a, b) => a.originalIndex - b.originalIndex);
    const fragment = document.createDocumentFragment();
    rowCache.forEach(item => fragment.appendChild(item.el));
    tbody.appendChild(fragment);
    updateRankBadges();
  };

  searchInput?.addEventListener("input", event => {
    const value = event.target.value;
    requestAnimationFrame(() => applySearchFilter(value));
  });
  levelButtons.forEach(btn => btn.addEventListener("click", () => {
    const level = btn.dataset.level;
    requestAnimationFrame(() => {
      applyLevelFilter(level);
      if (currentSortCol !== -1) applySort(currentSortCol, currentSortDir, true);
    });
  }));
  headers.forEach((th, index) => {
    if (!th.classList.contains("sortable")) return;
    th.addEventListener("click", () => {
      const dir = currentSortCol === index ? currentSortDir * -1 : (th.dataset.type === "num" ? -1 : 1);
      requestAnimationFrame(() => applySort(index, dir));
    });
  });

  /* The comparison panel drives the same tier state so both stay in sync. */
  document.addEventListener("sheet:setlevel", event => {
    const level = event.detail?.level ?? "all";
    applyLevelFilter(level);
    if (currentSortCol !== -1) applySort(currentSortCol, currentSortDir, true);
  });

  copyBtn?.addEventListener("click", async () => {
    syncUrlState();
    try {
      await navigator.clipboard.writeText(window.location.href);
      const label = copyBtn.textContent;
      copyBtn.textContent = "Copied!";
      copyBtn.classList.add("active");
      setTimeout(() => { copyBtn.textContent = label; copyBtn.classList.remove("active"); }, 1500);
    } catch {
      window.prompt("Copy this shareable link:", window.location.href);
    }
  });

  resetBtn?.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    clearSort();
    visibleColumns = new Set(allColumns);
    applyColumnVisibility();
    setColumnPanel(false);
    applyLevelFilter("all", true);
    rowCache.forEach(item => { item.el.style.display = ""; });
    updateRowCount();
    syncUrlState();
    document.dispatchEvent(new CustomEvent("gearcompare:reset"));
  });

  loadColumns();
  applyColumnVisibility(true);

  const params = new URLSearchParams(window.location.search);
  const query = params.get("q"), level = params.get("lvl");
  const sort = params.get("sort"), direction = params.get("dir");
  if (level && ["1", "2", "3"].includes(level)) applyLevelFilter(String(Number(level) - 1), true);
  if (query && searchInput) { searchInput.value = query; applySearchFilter(query, true); }
  else updateRowCount();
  if (sort && Object.prototype.hasOwnProperty.call(colSlugToIndex, sort)) {
    const index = colSlugToIndex[sort], th = headers[index];
    const fallback = th.dataset.type === "num" ? -1 : 1;
    applySort(index, direction === "asc" ? 1 : direction === "desc" ? -1 : fallback, true);
  }
  document.dispatchEvent(new CustomEvent("sheet:levelchange", { detail: { level: currentLevel } }));
});
