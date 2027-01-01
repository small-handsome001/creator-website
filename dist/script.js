const config = window.SITE_CONFIG || {};
const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const themeLabel = document.querySelector(".theme-label");
const year = document.querySelector("#year");
const navLinks = [...document.querySelectorAll(".main-nav a")];
const sections = [...document.querySelectorAll("main section[id]")];

function getPath(path) { return path.split(".").reduce((value, key) => value && value[key], config); }
function bindText() {
  document.querySelectorAll("[data-bind]").forEach((element) => {
    const value = getPath(element.dataset.bind);
    if (value !== undefined && value !== null) element.textContent = value;
  });
}
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}
function setExternalLink(link, href) {
  link.href = href || "#";
  if (href && /^https?:/i.test(href)) { link.target = "_blank"; link.rel = "noreferrer"; }
}
function renderTags() {
  const target = document.querySelector("#hero-tags");
  (config.hero?.tags || []).forEach((tag) => target.append(createElement("span", "", tag)));
}
function renderEntries() {
  const target = document.querySelector("#entry-grid");
  (config.entries || []).forEach((entry) => {
    const link = createElement("a", "entry-card " + (entry.className || ""));
    setExternalLink(link, entry.href);
    const top = createElement("div", "entry-topline");
    top.append(createElement("span", "entry-number", entry.number));
    top.append(createElement("span", "entry-arrow", "↗"));
    link.append(top);
    link.append(createElement("h3", "", entry.title));
    link.append(createElement("p", "", entry.text));
    link.append(createElement("span", "entry-link", entry.linkLabel));
    target.append(link);
  });
}
function renderProjects() {
  const target = document.querySelector("#project-grid");
  (config.projects?.items || []).forEach((project) => {
    const card = createElement("article", "project-card");
    const visual = createElement("div", "project-visual " + (project.visualClass || ""));
    visual.append(createElement("span", "", project.number));
    visual.append(createElement("i", "", project.visualText));
    card.append(visual);
    const body = createElement("div", "project-body");
    const head = createElement("div", "project-head");
    head.append(createElement("span", "status-pill " + (project.statusClass || ""), project.status));
    head.append(createElement("span", "", project.tech));
    body.append(head);
    body.append(createElement("h3", "", project.title));
    body.append(createElement("p", "", project.description));
    const link = createElement("a", "", project.linkLabel);
    setExternalLink(link, project.link);
    const actions = createElement("div", "project-actions");
    if (project.detail) {
      const detail = createElement("a", "", "项目详情 →");
      detail.href = "#read/" + project.detail;
      actions.append(detail);
    }
    actions.append(link);
    body.append(actions);
    card.append(body);
    target.append(card);
  });
}
function renderMusic() {
  const link = document.querySelector("#music-link");
  link.textContent = "";
  link.append(document.createTextNode(config.music?.linkLabel || "打开音乐页面"));
  link.append(createElement("span", "", "↗"));
  setExternalLink(link, config.music?.link);
  const player = document.querySelector("#player");
  if (!config.music?.audioFile) return;
  player.src = config.music.audioFile;
  player.hidden = false;
  player.addEventListener("error", () => {
    document.querySelector("#play-error").hidden = false;
  });
  for (const event of ["playing", "pause", "ended", "error"]) {
    player.addEventListener(event, () => {
      document.querySelector(".vinyl").classList.toggle("playing", event === "playing");
    });
  }
}
function renderNotes() {
  const target = document.querySelector("#notes-list");
  const filters = document.querySelector("#filters");
  const notes = config.notes?.items || [];
  for (const type of ["全部", ...new Set(notes.map(note => note.type))]) {
    const button = createElement("button", "contact-link", type);
    button.setAttribute("aria-pressed", String(type === "全部"));
    button.addEventListener("click", () => {
      for (const item of filters.children) item.setAttribute("aria-pressed", String(item === button));
      for (const row of target.children) row.hidden = type !== "全部" && row.dataset.type !== type;
    });
    filters.append(button);
  }
  notes.forEach((note) => {
    const link = createElement("a", "note-row");
    link.dataset.type = note.type;
    setExternalLink(link, note.link);
    link.append(createElement("span", "note-type", note.type));
    link.append(createElement("span", "note-title", note.title));
    link.append(createElement("span", "note-date", note.date));
    link.append(createElement("span", "note-arrow", note.link === "#music" ? "♫" : "→"));
    target.append(link);
  });
}
function renderSkills() {
  const target = document.querySelector("#skills-list");
  (config.about?.skills || []).forEach((skill) => {
    const item = createElement("div", "learning-item");
    const label = createElement("div");
    label.append(createElement("strong", "", skill.name));
    label.append(createElement("span", "", skill.detail));
    item.append(label);
    const progress = createElement("div", "progress");
    const bar = createElement("i");
    bar.style.width = (Math.max(0, Math.min(100, Number(skill.progress) || 0)) + "%");
    progress.append(bar);
    item.append(progress);
    target.append(item);
  });
}
function renderContacts() {
  const target = document.querySelector("#contact-links");
  (config.about?.contacts || []).forEach((contact) => {
    const link = createElement("a", "contact-link", contact.label);
    setExternalLink(link, contact.href);
    target.append(link);
  });
}
function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("yorin-theme", theme);
  const dark = theme === "dark";
  themeToggle?.setAttribute("aria-pressed", String(dark));
  themeToggle?.setAttribute("aria-label", dark ? "切换到浅色模式" : "切换到暗色模式");
  if (themeIcon) themeIcon.textContent = dark ? "☾" : "☼";
  if (themeLabel) themeLabel.textContent = dark ? "暗色" : "主题";
}
document.title = config.brand?.title || document.title;
const metaDescription = document.querySelector('meta[name="description"]');
if (metaDescription && config.brand?.description) metaDescription.content = config.brand.description;
const avatar = document.querySelector("#hero-avatar");
if (avatar) { avatar.src = config.hero?.avatar || ""; avatar.alt = config.hero?.avatarAlt || config.brand?.name || "个人头像"; }
bindText(); renderTags(); renderEntries(); renderProjects(); renderMusic(); renderNotes(); renderSkills(); renderContacts();
setTheme(root.dataset.theme || "light");
themeToggle?.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));
if (year) year.textContent = new Date().getFullYear();

// Keep the active section accurate even when the last section is shorter than the viewport.
function updateNavigation() {
  const atEnd = Math.ceil(scrollY + innerHeight) >= root.scrollHeight;
  const current = atEnd ? sections.at(-1) :
    sections.filter(section => section.getBoundingClientRect().top <= innerHeight * 0.36).at(-1);
  for (const link of navLinks) {
    const active = link.hash === "#" + (current?.id || "home");
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
updateNavigation();

const latest = document.querySelector("#latest");
function addUpdate(label, title, href) {
  const link = createElement("a");
  setExternalLink(link, href);
  link.append(createElement("span", "", label), createElement("strong", "", title));
  latest.append(link);
}
const article = config.notes.items.find(note => note.link.startsWith("#read/") && note.link !== "#read/rank");
if (article) addUpdate("笔记", article.title, article.link);
addUpdate("音乐", config.music.trackTitle, "#music");
if (config.rank?.books.length) addUpdate("榜单", config.rank.books[0].title + " 领跑月票", "#read/rank");

function ranking({ books, fetched_at, source }) {
  const content = createElement("article");
  content.append(createElement("h1", "", "起点月票榜"),
    createElement("p", "meta", "共 " + books.length + " 本 · 抓取于 " + fetched_at));
  const list = createElement("ol", "ranking");
  const max = Math.max(...books.map(book => book.tickets));
  for (const book of books) {
    const row = createElement("li");
    const body = createElement("div");
    const progress = createElement("div", "progress");
    const bar = createElement("i");
    bar.style.width = (100 * book.tickets / max) + "%";
    progress.append(bar);
    body.append(createElement("span", "", book.title), progress);
    row.append(createElement("strong", "", book.rank), body,
      createElement("span", "", book.tickets.toLocaleString("zh-CN") + " 票"));
    list.append(row);
  }
  const link = createElement("a", "", "数据来源 · 起点");
  setExternalLink(link, source);
  content.append(list, link);
  return content;
}

// A hash can be shared directly. Back restores the previous card or reading position.
const reader = document.querySelector("#reader");
const readerBody = document.querySelector("#reader-body");
function showReader() {
  const id = location.hash.split("#read/")[1];
  const template = document.getElementById("read-" + id);
  if (!template && id !== "rank") {
    reader.close();
    return;
  }
  const content = template ? template.content.cloneNode(true) : ranking(config.rank);
  const heading = content.querySelector("h1");
  heading.id = "reader-title";
  const project = config.projects.items.find(item => item.detail === id);
  document.querySelector("#reader-kind").textContent = project ? "PROJECT / " + project.number :
    id === "rank" ? "RANKING" : ["about", "plans"].includes(id) ? "ABOUT YORIN" : "FIELD NOTES";
  readerBody.replaceChildren(content);
  readerBody.querySelectorAll('a[href^="https:"]').forEach(link => setExternalLink(link, link.href));
  if (!reader.open) reader.showModal();
  reader.scrollTop = 0;
}
document.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#read/"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.pushState({ reader: true }, "", link.hash);
  showReader();
});
function closeReader() {
  if (history.state?.reader) history.back();
  else {
    history.replaceState(null, "", location.pathname + location.search);
    reader.close();
  }
}
reader.querySelector("button").addEventListener("click", closeReader);
reader.addEventListener("cancel", event => {
  event.preventDefault();
  closeReader();
});
reader.addEventListener("click", event => {
  const box = reader.getBoundingClientRect();
  if (event.target === reader && (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom)) closeReader();
});
window.addEventListener("hashchange", showReader);
showReader();
