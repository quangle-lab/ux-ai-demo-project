// Navigation for the insight hub. The filters and the view live in the address
// (?step=record&view=tree), so a list can be shared and an insight page knows which list it was opened from.
const $ = id => document.getElementById(id);
const index = [...document.querySelectorAll("#index a")];
const FILTERS = ["strength", "step", "who", "theme", "round"];
const params = new URLSearchParams(location.search);

const matches = ({ dataset: d }, p) =>
  (!p.get("strength") || d.strength === p.get("strength")) &&
  (!p.get("step") || (p.get("step") === "none" ? !d.tags.includes("step/") : d.tags.split(" ").includes("step/" + p.get("step")))) &&
  (!p.get("who") || d.tags.split(" ").includes("who/" + p.get("who"))) &&
  (!p.get("theme") || d.themes.split("|").includes(p.get("theme"))) &&
  (!p.get("round") || d.sources.split(" ").some(s => s.startsWith(p.get("round") + "-")));
const withParams = (href, p) => href.split("?")[0] + (p.size ? "?" + p : "");

/* The list */
if ($("filters")) {
  const form = $("filters");
  const items = [...document.querySelectorAll(".item")];

  const update = () => {
    const p = new URLSearchParams();
    for (const name of FILTERS) if (form.elements[name]?.value) p.set(name, form.elements[name].value);
    const filtered = p.size > 0;
    const view = form.querySelector('[data-view][aria-pressed="true"]').dataset.view;
    if (view !== "cards") p.set("view", view);
    history.replaceState(null, "", withParams(location.pathname, p));

    const shown = new Set(index.filter(a => matches(a, p)).map(a => a.dataset.code));
    for (const item of items) {
      item.hidden = !shown.has(item.dataset.code);
      const link = item.matches("a") ? item : item.querySelector("a");
      link.href = withParams(link.href, p);
    }
    for (const branch of document.querySelectorAll(".branch"))
      branch.hidden = p.get("theme") ? branch.dataset.theme !== p.get("theme") : !branch.querySelector(".item:not([hidden])");
    for (const section of document.querySelectorAll(".view")) section.hidden = section.id !== "view-" + view || !shown.size;
    $("count").textContent = filtered ? `${shown.size} of ${index.length} insights` : `${index.length} insights`;
    $("clear").hidden = !filtered;
    $("none").hidden = shown.size > 0;
  };
  const setView = name => form.querySelectorAll("[data-view]").forEach(b => b.setAttribute("aria-pressed", b.dataset.view === name));

  for (const name of FILTERS) {
    const select = form.elements[name], value = params.get(name);
    if (select && [...select.options].some(o => o.value === value)) select.value = value;
  }
  if (["tree", "matrix"].includes(params.get("view"))) setView(params.get("view"));
  form.addEventListener("change", update);
  form.addEventListener("submit", e => e.preventDefault());
  form.addEventListener("reset", () => setTimeout(() => { update(); form.elements.strength.focus(); }));
  form.querySelectorAll("[data-view]").forEach(b => b.addEventListener("click", () => { setView(b.dataset.view); update(); }));
  form.hidden = false;
  update();
}

/* Previous, next and the way back, inside the list the insight was opened from */
if ($("steps")) {
  const code = $("steps").dataset.code;
  let list = index.filter(a => matches(a, params)), p = params;
  if (!list.some(a => a.dataset.code === code)) { list = index; p = new URLSearchParams(); }
  const at = list.findIndex(a => a.dataset.code === code);
  const used = FILTERS.filter(name => p.get(name));

  $("back").href = withParams($("back").href, p);
  if (used.length) {
    const only = used.length === 1 && used[0] === "strength" && p.get("strength");
    $("back").querySelector("span").textContent = only ? `${only[0].toUpperCase()}${only.slice(1)} insights` : "Filtered insights";
  }
  $("place").textContent = `${at + 1} of ${list.length}`;
  for (const [id, target, label] of [["prev", list[at - 1], "Previous"], ["next", list[at + 1], "Next"]]) {
    if (!target) continue;
    const name = target.children[1].textContent;
    $(id).href = withParams(target.href, p);
    $(id).title = name;
    $(id).setAttribute("aria-label", `${label}: ${target.dataset.code}, ${name}`);
    $(id).querySelector("span").textContent = target.dataset.code;
    $(id).hidden = false;
  }
}

/* Search: "/" or the button, then type an ID, a name, a tag, a source or any word from the statement or quotes */
const dialog = $("goto"), query = $("query");
const found = () => index.filter(a => !a.parentElement.hidden);
// Accents don't matter: "tien mat" finds "tiền mặt". One letter stays one letter, so positions still match the original.
const fold = s => s.normalize("NFC").toLowerCase().replace(/[^\x00-\x7f]/g, c => c === "đ" ? "d" : c.normalize("NFD")[0]);
let texts;
const search = () => {
  const words = fold(query.value).split(/\s+/).filter(Boolean);
  for (const a of index) {
    const { code, sources, tags } = a.dataset;
    const short = fold(`${code} ${a.children[1].textContent} ${sources} ${tags}`), full = (texts?.[code] || "").normalize("NFC"), long = fold(full);
    // Words the name, tags and sources don't have must be in the text, as one phrase. Then show where.
    const phrase = words.filter(w => !short.includes(w)).join(" "), at = phrase ? long.indexOf(phrase) : -1;
    a.parentElement.hidden = phrase !== "" && at < 0;
    a.lastElementChild.textContent = at < 0 ? "" : (at > 30 ? "…" + full.slice(at - 30, at + 60).replace(/^\S*\s/, "") : full.slice(0, at + 60)) + "…";
  }
  $("no-match").textContent = found().length ? "" : "No insight matches. Try an ID like IN-07, or one word from a name or quote.";
};
const openSearch = () => {
  query.value = "";
  search();
  dialog.showModal();
  texts ??= fetch(dialog.dataset.text).then(r => r.json()).then(t => { texts = t; search(); }).catch(() => { texts = undefined; });
};

$("find").hidden = false;
$("find").addEventListener("click", openSearch);
query.addEventListener("input", search);
addEventListener("keydown", e => {
  if (e.key === "/" && !dialog.open && !e.metaKey && !e.ctrlKey && !e.altKey && !e.target.closest("input, select, textarea")) {
    e.preventDefault();
    openSearch();
  }
});
dialog.addEventListener("keydown", e => {
  const stops = [query, ...found()], at = stops.indexOf(document.activeElement);
  if (e.key === "Enter" && at === 0 && !e.isComposing) { e.preventDefault(); if (query.value.trim()) stops[1]?.click(); }
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    stops[Math.min(stops.length - 1, Math.max(0, at + (e.key === "ArrowDown" ? 1 : -1)))].focus();
  }
});
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
