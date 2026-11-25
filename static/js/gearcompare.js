/* Independent gear comparison behavior. Reads the rendered spreadsheet rows as its data source. */
document.addEventListener("DOMContentLoaded", () => {
  const table = document.getElementById("gearSheetTable");
  const panel = document.getElementById("comparePanel");
  if (!table || !panel) return;

  const toggleBtn = document.getElementById("toggleCompareBtn");
  const closeBtn = document.getElementById("closeCompareBtn");
  const selectA = document.getElementById("compareSelectA");
  const selectB = document.getElementById("compareSelectB");
  const vsSwap = document.getElementById("compareVsSwap");
  const headerA = document.getElementById("compareHeaderA");
  const headerB = document.getElementById("compareHeaderB");
  const body = document.getElementById("compareBody");
  const tierButtons = Array.from(panel.querySelectorAll(".compare-tier-btn"));

  /* Column positions come from the header markup, so adding, reordering, or
     hiding sheet columns cannot silently shift these readings. */
  const colIndex = {};
  table.querySelectorAll("thead th").forEach((th, idx) => {
    if (th.dataset.col) colIndex[th.dataset.col] = idx;
  });

  const gears = Array.from(table.querySelectorAll("tbody .sheet-row")).map(row => {
    const cells = Array.from(row.children);
    const values = cells.map(cell => cell.textContent.trim());
    const html = cells.map(cell => cell.innerHTML.trim());
    if (row.dataset.fullTopSpeed && colIndex.top_speed !== undefined) values[colIndex.top_speed] = row.dataset.fullTopSpeed;
    if (row.dataset.fullDriftCap && colIndex.drift_cap !== undefined) values[colIndex.drift_cap] = row.dataset.fullDriftCap;
    return {
      slug: row.dataset.slug || "",
      name: row.dataset.name || values[colIndex.name],
      url: row.dataset.url || "#",
      icon: row.dataset.icon || "",
      values, html
    };
  });
  const gearMap = new Map(gears.map(gear => [gear.slug, gear]));
  let gearA = "", gearB = "";
  let tier = "all";

  const sorted = [...gears].sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }));
  [selectA, selectB].forEach((select, index) => {
    select.innerHTML = `<option value="">${index === 0 ? "Select first gear..." : "Select second gear..."}</option>`;
    sorted.forEach(gear => {
      const option = document.createElement("option");
      option.value = gear.slug;
      option.textContent = gear.name;
      select.appendChild(option);
    });
  });

  const parseTiers = (value, signed = false, missingAsZero = false) => {
    if (!value || value.trim() === "-") return missingAsZero ? [[0]] : [];
    const regex = signed ? /-?\d+(\.\d+)?/g : /\d+(\.\d+)?/g;
    return value.split("/").map(part => {
      const numbers = part.match(regex);
      return numbers ? numbers.map(Number) : null;
    });
  };
  const formatDelta = (number, percent = false) => {
    const rounded = Math.round(number * 100) / 100;
    const formatted = rounded > 0 ? `+${rounded}` : `${rounded}`;
    return percent ? `${formatted}%` : formatted;
  };
  const formatPercentValue = value => {
    const text = (value ?? "").trim();
    if (!text || text === "-") return "-";
    return /%$/.test(text) ? text : `${text}%`;
  };
  /* The readings a ladder keeps on screen at the selected level. Level 3 is the
     last rung, so a level 4 gear shows its third and fourth readings together
     rather than hiding the top one. */
  const tierKeep = parts => {
    if (tier === "all" || parts.length <= 1) return parts;
    if (parseInt(tier, 10) === 2 && parts.length > 3) return parts.slice(2);
    return [parts[Math.min(parseInt(tier, 10), parts.length - 1)]];
  };

  /* Readings that span levels get one slot each, so the panel matches the
     spreadsheet's ladder instead of slash-separated numbers. */
  const tierSlots = (value, percent = false) => {
    const parts = (value || "").split("/").map(part => part.trim()).filter(Boolean);
    /* Only genuine tier lists ("177 / 190 / 210") get slots; readings such as
       passive drain keep their label/value pair as plain text. */
    if (parts.length <= 1 || !parts.every(part => /\d/.test(part))) return null;
    const shown = tierKeep(parts);
    if (shown.length <= 1) return null;
    const slots = shown.map(part => {
      const text = percent ? formatPercentValue(part) : part;
      return `<span class="tier-val">${text}</span>`;
    });
    return `<span class="tier-list">${slots.join("")}</span>`;
  };

  /* Reduce "177 / 190 / 210" to the tier the sheet is currently showing. */
  const tierValue = value => {
    if (tier === "all") return value;
    const parts = (value || "").split("/").map(part => part.trim()).filter(Boolean);
    if (parts.length <= 1) return value;
    return tierKeep(parts).join(" / ") || "-";
  };
  const pickTier = tiers => {
    if (tier === "all" || tiers.length <= 1) return tiers;
    return tierKeep(tiers);
  };
  /* Readings carry their unit ("45 air", "7 rings"); the delta should too. */
  const unitOf = value => {
    const text = String(value || "");
    if (!/\d/.test(text)) return "";
    const match = text.match(/[a-z]+\s*$/i);
    return match ? match[0].trim() : "";
  };
  const diffHtml = (a, b, options = {}) => {
    const { lower = false, neutral = false, signed = false, percent = false, unit = "" } = options;
    const tiersA = pickTier(parseTiers(a, signed, percent));
    const tiersB = pickTier(parseTiers(b, signed, percent));
    const length = Math.max(tiersA.length, tiersB.length);
    if (!length) return { html: `<span class="diff-neu">—</span>`, peak: 0, good: null, winner: null };
    const parts = [];
    let peak = 0, good = null;
    for (let i = 0; i < length; i++) {
      const aa = tiersA[i] || tiersA[tiersA.length - 1];
      const bb = tiersB[i] || tiersB[tiersB.length - 1];
      let slot = `<span class="diff-neu">—</span>`;
      if (aa && bb) {
        const min = aa[0] - bb[0], max = aa[aa.length - 1] - bb[bb.length - 1];
        const color = d => neutral || d === 0 ? "diff-neu" : ((lower ? d < 0 : d > 0) ? "diff-pos" : "diff-neg");
        const span = d => `<span class="${color(d)}">${formatDelta(d, percent)}</span>`;
        /* The bar is scaled by the largest change in the row, which the panel
           then compares against the largest change in the whole table. */
        const magnitude = Math.max(Math.abs(min), Math.abs(max));
        if (magnitude >= peak) {
          peak = magnitude;
          const direction = min !== 0 ? min : max;
          good = neutral || direction === 0 ? null : (lower ? direction < 0 : direction > 0);
        }
        const suffix = unit ? ` ${unit}` : "";
        slot = (aa.length > 1 || bb.length > 1
          ? (min === max ? span(min) : `${span(min)} to ${span(max)}`)
          : span(min)) + suffix;
      }
      parts.push(length > 1 ? `<span class="tier-val">${slot}</span>` : slot);
    }
    /* Only an unambiguous single reading dims a side: laddered or ranged
       readings can swing both ways between levels. */
    let winner = null;
    if (!neutral && tiersA.length === 1 && tiersB.length === 1 && tiersA[0] && tiersB[0]
        && tiersA[0].length === 1 && tiersB[0].length === 1) {
      const delta = tiersA[0][0] - tiersB[0][0];
      if (delta !== 0) winner = (lower ? delta < 0 : delta > 0) ? "a" : "b";
    }
    /* Slots stay adjacent so the shared .tier-val + .tier-val rule draws the
       divider here exactly as it does in the value columns. */
    const html = length === 1 ? parts[0] : `<span class="tier-list">${parts.join("")}</span>`;
    return { html, peak, good, winner };
  };
  /* One scale for the whole column: the largest gap fills half the track, so a
     "+2" and a "+45" read as different sizes. */
  const barHtml = (peak, scale, good) => {
    const width = Math.max(4, Math.round((peak / scale) * 50));
    return `<span class="diff-bar" aria-hidden="true"><span class="diff-bar-fill ${good ? "bar-pos" : "bar-neg"}" style="width:${width}%"></span></span>`;
  };

  const rows = [
    { label: "Top Speed", key: "top_speed", type: "num" },
    { label: "Acceleration", key: "acceleration", type: "num", signed: true },
    { label: "Boost Speed", key: "boost_speed", type: "num" },
    { label: "Boost Cost", key: "boost_cost", type: "num", lower: true, cost: true },
    /* Fuel cap is a capacity, not a spend: more is better, and an air tank
       cannot be subtracted from a ring tank, so it keeps the cost row's
       unit and cross-fuel guard without its "lower is better" reading. */
    { label: "Fuel Cap", key: "fuel_cap", type: "num", cost: true },
    { label: "Passive Drain", key: "passive_drain", type: "num", lower: true, cost: true },
    { label: "Trick Air Gain", key: "trick_modifier", type: "num", signed: true, percent: true },
    { label: "Shortcut Air Gain", key: "shortcut_modifier", type: "num", signed: true, percent: true },
    { label: "Tornado Cost", key: "tornado_cost", type: "num", lower: true, cost: true },
    { label: "Drift Cost (Per Sec)", key: "drift_cost", type: "num", lower: true, cost: true },
    { label: "Drift Charge Frames", key: "dd_frames", type: "num", lower: true },
    { label: "Drift Cap", key: "drift_cap", type: "num" },
    { label: "Drift Dash Speed", key: "drift_dash", type: "num" },
    { label: "Weight", key: "weight", type: "num", neutral: true },
    { label: "Special Flags", key: "flags", type: "html", wrap: true },
    { label: "Gear Specific Details", key: "details", type: "html", wrap: true }
  ];

  const updateUrl = () => {
    const url = new URL(window.location.href);
    if (panel.classList.contains("open") && (gearA || gearB)) url.searchParams.set("vs", `${gearA},${gearB}`);
    else url.searchParams.delete("vs");
    window.history.replaceState(null, "", url.toString());
  };
  const syncTierButtons = () => {
    tierButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.level === tier));
  };
  const cellRaw = (gear, config) => {
    if (!gear) return "-";
    const index = colIndex[config.key];
    if (index === undefined) return "-";
    return config.type === "html" ? gear.html[index] : gear.values[index];
  };
  const cellDisplay = (gear, config) => {
    if (!gear) return "-";
    const raw = cellRaw(gear, config);
    if (config.type !== "num") return raw;
    const slots = tierSlots(raw, config.percent);
    if (slots) return slots;
    const sliced = tierValue(raw);
    return config.percent ? formatPercentValue(sliced) : sliced;
  };
  /* Fuel type and archetype live in the gear headers as chips, so the table
     starts at the first reading instead of repeating each gear's identity. */
  const makeHeader = (gear, fallback) => {
    if (!gear) return `<div class="compare-gear-header"><span class="compare-gear-title">${fallback}</span></div>`;
    const chips = [];
    const fuel = colIndex.fuel_type !== undefined ? gear.values[colIndex.fuel_type] : "";
    if (fuel && fuel !== "-") chips.push(`<span class="compare-chip">${fuel}</span>`);
    const archetype = colIndex.archetype !== undefined
      ? (gear.html[colIndex.archetype] || "").replace(/<br\s*\/?>/gi, " / ").replace(/<[^>]*>/g, "").trim()
      : "";
    if (archetype && archetype !== "-") chips.push(`<span class="compare-chip">${archetype}</span>`);
    return `<div class="compare-gear-header">${gear.icon ? `<img src="${gear.icon}" alt="">` : ""}`
      + `<a href="${gear.url}" class="compare-gear-title">${gear.name}</a>`
      + (chips.length ? `<div class="compare-gear-chips">${chips.join("")}</div>` : "")
      + `</div>`;
  };
  const render = (skipUrl = false) => {
    const a = gearMap.get(gearA), b = gearMap.get(gearB);
    selectA.value = gearA; selectB.value = gearB;
    headerA.innerHTML = makeHeader(a, "Gear A");
    headerB.innerHTML = makeHeader(b, "Gear B");
    /* Nothing to swap while both sides are still empty. */
    if (vsSwap) vsSwap.hidden = !a && !b;
    const fuelIndex = colIndex.fuel_type;
    const mismatch = Boolean(a && b && fuelIndex !== undefined && a.values[fuelIndex].toLowerCase() !== b.values[fuelIndex].toLowerCase());
    /* Cost deltas keep the reading's unit, as long as both sides spend the
       same one: air costs cannot be meaningfully subtracted from ring costs. */
    const unitFor = config => {
      if (!config.cost) return "";
      const unitA = unitOf(cellRaw(a, config)), unitB = unitOf(cellRaw(b, config));
      return unitA && unitA === unitB ? unitA : "";
    };
    const computed = rows.map(config => {
      let diff = { html: `<span class="diff-neu">—</span>`, peak: 0, good: null, winner: null };
      if (a && b && config.type === "num" && !(mismatch && config.cost)) {
        diff = diffHtml(cellRaw(a, config), cellRaw(b, config), {
          lower: !!config.lower,
          neutral: !!config.neutral,
          signed: !!config.signed,
          percent: !!config.percent,
          unit: unitFor(config)
        });
      } else if (mismatch && config.cost) diff = { html: "", peak: 0, good: null, winner: null };
      return { config, va: cellDisplay(a, config), vb: cellDisplay(b, config), diff };
    });
    const scale = computed.reduce((max, row) => Math.max(max, row.diff.peak), 0);
    body.classList.toggle("is-empty", !a && !b);
    body.innerHTML = computed.map(({ config, va, vb, diff }) => {
      const align = config.wrap ? 'style="text-align:left;font-size:13px;line-height:1.4;"' : "";
      const cls = `compare-val${config.cls ? " " + config.cls : ""}`;
      const dimA = diff.winner === "b" ? " losing" : "";
      const dimB = diff.winner === "a" ? " losing" : "";
      const bar = diff.peak && diff.good !== null ? barHtml(diff.peak, scale, diff.good) : "";
      const delta = diff.html ? `<span class="diff-val">${diff.html}</span>${bar}` : "";
      return `<tr><td class="compare-stat-label">${config.label}</td>`
        + `<td class="${cls}${dimA}" ${align}>${a ? va : "—"}</td>`
        + `<td class="${cls}${dimB}" ${align}>${b ? vb : "—"}</td>`
        + `<td class="compare-diff">${delta}</td></tr>`;
    }).join("");
    if (!skipUrl) updateUrl();
  };
  const open = (skipUrl = false) => {
    panel.classList.add("open");
    toggleBtn.classList.add("active");
    render(skipUrl);
  };
  const close = (skipUrl = false) => {
    panel.classList.remove("open");
    toggleBtn.classList.remove("active");
    if (!skipUrl) updateUrl();
  };

  toggleBtn?.addEventListener("click", () => panel.classList.contains("open") ? close() : open());
  closeBtn?.addEventListener("click", () => close());
  selectA.addEventListener("change", event => { gearA = event.target.value; render(); });
  selectB.addEventListener("change", event => { gearB = event.target.value; render(); });
  vsSwap?.addEventListener("click", () => { [gearA, gearB] = [gearB, gearA]; render(); });
  document.addEventListener("gearcompare:reset", () => { gearA = ""; gearB = ""; close(); render(); });

  /* Tier buttons mirror the spreadsheet's level filter rather than keeping a
     second, conflicting state. */
  tierButtons.forEach(btn => btn.addEventListener("click", () => {
    tier = btn.dataset.level;
    syncTierButtons();
    document.dispatchEvent(new CustomEvent("sheet:setlevel", { detail: { level: tier } }));
    if (panel.classList.contains("open")) render();
  }));
  document.addEventListener("sheet:levelchange", event => {
    tier = event.detail?.level ?? "all";
    syncTierButtons();
    if (panel.classList.contains("open")) render(true);
  });

  const params = new URLSearchParams(window.location.search);
  const initial = params.get("vs");
  if (initial) {
    const [a = "", b = ""] = initial.split(",");
    gearA = gearMap.has(a) ? a : "";
    gearB = gearMap.has(b) ? b : "";
    if (gearA || gearB) open(true);
  }
  syncTierButtons();
});
