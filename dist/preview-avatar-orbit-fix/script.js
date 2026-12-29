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
function setImage(image, src, alt) {
  image.src = src;
  image.alt = alt;
  image.addEventListener("error", () => image.remove(), { once: true });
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
    if (project.cover) {
      const cover = createElement("img", "project-cover");
      setImage(cover, project.cover, project.title + "封面");
      visual.append(cover);
    }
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
    body.append(link);
    const detailButton = createElement("button", "project-detail-button", "查看项目详情");
    detailButton.type = "button";
    detailButton.addEventListener("click", () => openProjectDialog(project));
    body.append(detailButton);
    card.append(body);
    target.append(card);
  });
}
const projectDialog = document.querySelector("#project-dialog");
const projectDialogClose = projectDialog?.querySelector(".project-dialog-close");
let lastProjectTrigger;
function openProjectDialog(project, trigger) {
  if (!projectDialog) return;
  lastProjectTrigger = trigger || document.activeElement;
  document.querySelector("#project-dialog-title").textContent = project.title;
  document.querySelector("#project-dialog-detail").textContent = project.detail || project.description;
  const coverTarget = document.querySelector("#project-dialog-cover");
  coverTarget.textContent = "";
  coverTarget.className = "project-dialog-cover " + (project.visualClass || "");
  if (project.cover) {
    const cover = createElement("img");
    setImage(cover, project.cover, project.title + "封面");
    coverTarget.append(cover);
  } else {
    coverTarget.append(createElement("span", "", project.visualText));
  }
  const gallery = document.querySelector("#project-dialog-gallery");
  gallery.textContent = "";
  (project.screenshots || []).forEach((screenshot, index) => {
    const image = createElement("img");
    setImage(image, screenshot.src || screenshot, screenshot.alt || project.title + "截图 " + (index + 1));
    gallery.append(image);
  });
  const link = document.querySelector("#project-dialog-link");
  link.textContent = project.linkLabel || "打开项目链接";
  setExternalLink(link, project.link);
  projectDialog.hidden = false;
  projectDialogClose?.focus();
}
function closeProjectDialog() {
  if (!projectDialog || projectDialog.hidden) return;
  projectDialog.hidden = true;
  lastProjectTrigger?.focus?.();
}
projectDialog?.addEventListener("click", (event) => {
  if (event.target.matches("[data-dialog-close]")) closeProjectDialog();
});
projectDialogClose?.addEventListener("click", closeProjectDialog);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProjectDialog();
});
function renderMusic() {
  const link = document.querySelector("#music-link");
  link.textContent = "";
  link.append(document.createTextNode(config.music?.linkLabel || "打开音乐页面"));
  link.append(createElement("span", "", "↗"));
  setExternalLink(link, config.music?.link);
}
function renderNotes() {
  const target = document.querySelector("#notes-list");
  (config.notes?.items || []).forEach((note) => {
    const link = createElement("a", "note-row");
    setExternalLink(link, note.link);
    link.append(createElement("span", "note-type", note.type));
    link.append(createElement("span", "note-title", note.title));
    link.append(createElement("span", "note-date", note.date));
    link.append(createElement("span", "note-arrow", "↗"));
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
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id));
  });
}, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
sections.forEach((section) => observer.observe(section));
