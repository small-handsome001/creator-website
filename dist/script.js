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
    if (project.featured) card.classList.add("project-featured");
    if (project.preview?.desktop && project.preview?.mobile) {
      visual.classList.add("project-preview");
      const desktop = createElement("img", "project-preview-desktop");
      desktop.src = project.preview.desktop;
      desktop.alt = project.title + "的电脑端实际界面";
      desktop.width = 1440; desktop.height = 900;
      desktop.loading = "lazy";
      const mobile = createElement("img", "project-preview-mobile");
      mobile.src = project.preview.mobile;
      mobile.alt = project.title + "的手机端实际界面";
      mobile.width = 390; mobile.height = 844;
      mobile.loading = "lazy";
      visual.append(desktop);
      if (project.preview.mobileLight) {
        visual.classList.add("project-preview-pair");
        const mobileLight = createElement("img", "project-preview-mobile-light");
        mobileLight.src = project.preview.mobileLight;
        mobileLight.alt = project.title + "手机端日间主题";
        mobileLight.width = 390; mobileLight.height = 844;
        mobileLight.loading = "lazy";
        visual.append(mobileLight);
      }
      visual.append(mobile);
    } else {
      visual.append(createElement("span", "", project.number));
      visual.append(createElement("i", "", project.visualText));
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
    if (project.extraLinks?.length) {
      const actions = createElement("div", "project-actions");
      link.classList.add("project-primary-link");
      actions.append(link);
      project.extraLinks.forEach((action) => {
        const extra = createElement("a", "project-secondary-link", action.label);
        setExternalLink(extra, action.href);
        actions.append(extra);
      });
      body.append(actions);
    } else {
      body.append(link);
    }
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
