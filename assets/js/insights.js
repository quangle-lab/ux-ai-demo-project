// Navigation for the insight hub. The filters and the view live in the address
// (?strength=medium&view=tree), so a list can be shared and an insight page knows which list it was opened from.
const $ = id => document.getElementById(id);
const index = [...document.querySelectorAll("#index a")];
const FILTERS = ["strength", "theme", "round"];
const params = new URLSearchParams(location.search);

const matches = ({ dataset: d }, p) =>
  (!p.get("strength") || d.strength === p.get("strength")) &&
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
    const name = target.lastElementChild.textContent;
    $(id).href = withParams(target.href, p);
    $(id).title = name;
    $(id).setAttribute("aria-label", `${label}: ${target.dataset.code}, ${name}`);
    $(id).querySelector("span").textContent = target.dataset.code;
    $(id).hidden = false;
  }
}

/* Go to an insight: "/" or the button, then type an ID, a name or a source */
const dialog = $("goto"), query = $("query");
const found = () => index.filter(a => !a.parentElement.hidden);
const search = () => {
  const words = query.value.toLowerCase().split(/\s+/).filter(Boolean);
  for (const a of index) {
    const text = `${a.dataset.code} ${a.lastElementChild.textContent} ${a.dataset.sources}`.toLowerCase();
    a.parentElement.hidden = !words.every(w => text.includes(w));
  }
  $("no-match").textContent = found().length ? "" : "No insight matches. Try an ID like IN-07, or one word from the name.";
};
const openSearch = () => { query.value = ""; search(); dialog.showModal(); };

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
