// Catalog: filter by kind, unit switch (one scale on narrow screens), sort by the lower price bound.
// Reordering uses FLIP with transform/opacity only; prefers-reduced-motion makes changes instant.
type Sort = "asc" | "desc";
type Unit = "person" | "room";

const root = document.querySelector<HTMLElement>("#catalog");
if (root) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const wide = window.matchMedia("(min-width: 1024px)");
  const view = root.querySelector<HTMLElement>(".scales")!;
  const status = root.querySelector<HTMLElement>("[data-status]");
  const lists = Array.from(root.querySelectorAll<HTMLOListElement>("[data-list]"));
  const rows = Array.from(root.querySelectorAll<HTMLLIElement>(".row"));
  const kindButtons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-kind]"));
  const unitSeg = root.querySelector<HTMLElement>(".seg--unit")!;
  const sortSeg = root.querySelector<HTMLElement>(".seg--sort")!;
  const state: { kind: string; unit: Unit; sort: Sort } = { kind: "all", unit: "person", sort: "asc" };

  const visibleIn = (list: HTMLOListElement) =>
    Array.from(list.children).filter((r) => state.kind === "all" || (r as HTMLElement).dataset.kind === state.kind).length;

  const press = (buttons: HTMLButtonElement[], match: (b: HTMLButtonElement) => boolean) =>
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(match(b))));

  const durationMs = () => (window.innerWidth < 768 ? 200 : 280);

  function apply(animate = true) {
    // On narrow screens a kind with no rows in the current unit switches to the unit that has them.
    if (!wide.matches && state.kind !== "all") {
      const current = root!.querySelector<HTMLOListElement>(`[data-scale="${state.unit}"] [data-list]`)!;
      const otherUnit: Unit = state.unit === "person" ? "room" : "person";
      const other = root!.querySelector<HTMLOListElement>(`[data-scale="${otherUnit}"] [data-list]`)!;
      if (visibleIn(current) === 0 && visibleIn(other) > 0) state.unit = otherUnit;
    }
    const motion = animate && !reduce.matches;
    const first = new Map<HTMLElement, DOMRect>();
    if (motion) rows.forEach((r) => { if (!r.hidden) first.set(r, r.getBoundingClientRect()); });

    view.dataset.unitView = state.unit;
    press(Array.from(unitSeg.querySelectorAll("button")), (b) => b.dataset.unit === state.unit);
    unitSeg.dataset.pos = state.unit === "room" ? "1" : "0";
    press(Array.from(sortSeg.querySelectorAll("button")), (b) => b.dataset.sort === state.sort);
    sortSeg.dataset.pos = state.sort === "desc" ? "1" : "0";
    press(kindButtons, (b) => b.dataset.kind === state.kind);

    let shown = 0;
    for (const list of lists) {
      const items = Array.from(list.children) as HTMLElement[];
      items.sort((a, b) => {
        const am = a.dataset.min ? Number(a.dataset.min) : null;
        const bm = b.dataset.min ? Number(b.dataset.min) : null;
        if (am === null && bm === null) return Number(a.dataset.order) - Number(b.dataset.order);
        if (am === null) return 1; // «договірна» always closes its scale
        if (bm === null) return -1;
        return state.sort === "asc" ? am - bm || Number(a.dataset.order) - Number(b.dataset.order) : bm - am || Number(a.dataset.order) - Number(b.dataset.order);
      });
      items.forEach((el) => list.appendChild(el));
      let count = 0;
      for (const el of items) {
        const on = state.kind === "all" || el.dataset.kind === state.kind;
        el.hidden = !on;
        if (on) count++;
      }
      const scale = list.closest<HTMLElement>("[data-scale]")!;
      scale.querySelector<HTMLElement>("[data-empty]")!.hidden = count > 0;
      if (wide.matches || scale.dataset.scale === state.unit) shown += count;
    }
    if (status) status.textContent = shown ? `Показано закладів: ${shown}` : "У цій категорії на головній карток немає";

    if (!motion) return;
    const ms = durationMs();
    rows.forEach((r) => {
      if (r.hidden) return;
      const before = first.get(r);
      const after = r.getBoundingClientRect();
      if (before) {
        const dx = before.left - after.left;
        const dy = before.top - after.top;
        if (!dx && !dy) return;
        r.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "translate(0, 0)" }], { duration: ms, easing: "cubic-bezier(.2,.7,.2,1)" });
      } else {
        r.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: ms, easing: "cubic-bezier(.2,.7,.2,1)" });
      }
    });
  }

  kindButtons.forEach((b) => b.addEventListener("click", () => { state.kind = b.dataset.kind!; apply(); }));
  unitSeg.querySelectorAll<HTMLButtonElement>("button").forEach((b) => b.addEventListener("click", () => { state.unit = b.dataset.unit as Unit; apply(); }));
  sortSeg.querySelectorAll<HTMLButtonElement>("button").forEach((b) => b.addEventListener("click", () => { state.sort = b.dataset.sort as Sort; apply(); }));

  // Entry points elsewhere on the page (hero price key and chips) preset the catalog before the anchor jump.
  // On wide screens both scales are visible: the price key scrolls to its own scale and briefly dims the other one.
  const controls = root.querySelector<HTMLElement>("[data-controls]");
  let dimTimer = 0;
  document.querySelectorAll<HTMLAnchorElement>("[data-set-unit]").forEach((a) =>
    a.addEventListener("click", (e) => {
      state.unit = a.dataset.setUnit as Unit; state.kind = "all"; apply(false);
      if (!wide.matches) return;
      e.preventDefault();
      const target = root.querySelector<HTMLElement>(`[data-scale="${state.unit}"]`)!;
      const other = root.querySelector<HTMLElement>(`[data-scale="${state.unit === "person" ? "room" : "person"}"]`)!;
      const header = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
      const top = target.getBoundingClientRect().top + window.scrollY - header - (controls?.offsetHeight ?? 0) - 16;
      window.scrollTo({ top, behavior: reduce.matches ? "auto" : "smooth" });
      history.replaceState(null, "", "#catalog");
      if (reduce.matches) return;
      window.clearTimeout(dimTimer);
      root.querySelectorAll(".scale.is-dim").forEach((s) => s.classList.remove("is-dim"));
      other.classList.add("is-dim");
      dimTimer = window.setTimeout(() => other.classList.remove("is-dim"), 1400);
    }));
  document.querySelectorAll<HTMLAnchorElement>("[data-set-kind]").forEach((a) =>
    a.addEventListener("click", () => { state.kind = a.dataset.setKind!; apply(false); }));

  wide.addEventListener("change", () => apply(false));
  apply(false);
}
