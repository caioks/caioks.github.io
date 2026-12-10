(function () {
  "use strict";
  const CV = window.CV, R = window.CVRender;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const html = document.documentElement;

  const state = { lang: html.lang === "en" ? "en" : "pt" };
  let V = R.make(CV, state.lang);
  const T = (k) => V.T(k);

  /* ---------- Content ---------- */
  function renderStatic() {
    $$("[data-i18n]").forEach((el) => (el.textContent = T(el.dataset.i18n)));
    $$("[data-i18n-ph]").forEach((el) => (el.placeholder = T(el.dataset.i18nPh)));
    $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", T(el.dataset.i18nAria)));
    document.title = T("title");
    updateThemeLabel();
  }

  function renderContent() {
    const openOS = $$("#osBody .row[open]").map((d) => d.dataset.projectRow)[0], openAI = $$("#aiBody .row[open]").map((d) => d.dataset.projectRow)[0];
    $("#heroLine").textContent = V.hero();
    $("#heroAside").innerHTML = V.timeline();
    $("#nowBody").innerHTML = V.now();
    $("#osBody").innerHTML = V.os(openOS || "");
    $("#aiBody").innerHTML = V.ai(openAI || "");
    $("#expBody").innerHTML = V.exp();
    $("#skillsBody").innerHTML = V.skills();
    $("#contactBody").innerHTML = V.contact();
    $("#printCv").innerHTML = V.print();
  }

  function setLang(lang) {
    state.lang = lang;
    V = R.make(CV, lang);
    html.lang = lang === "en" ? "en" : "pt-BR";
    localStorage.setItem("lang", lang);
    renderStatic();
    renderContent();
    document.dispatchEvent(new CustomEvent("cv:lang", { detail: lang }));
  }

  /* ---------- Theme ---------- */
  const mq = matchMedia("(prefers-color-scheme: dark)");
  const mode = () => html.dataset.mode || "light";
  function updateThemeLabel() { $("#themeBtn").setAttribute("aria-label", mode() === "dark" ? T("theme.toLight") : T("theme.toDark")); }

  /* ---------- Filters and the index ---------- */

  function openProject(id) {
    const row = $(`#p-${id}`);
    if (!row) return;
    row.open = true;
    row.scrollIntoView({ block: "start" });
    row.querySelector("summary").focus({ preventScroll: true });
  }

  /* ---------- Toast ---------- */
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- Events ---------- */
  function bind() {
    $("#langBtn").addEventListener("click", () => setLang(state.lang === "pt" ? "en" : "pt"));
    $("#themeBtn").addEventListener("click", () => {
      const next = mode() === "dark" ? "light" : "dark";
      html.dataset.mode = next;
      localStorage.setItem("theme", next);
      updateThemeLabel();
    });
    mq.addEventListener("change", updateThemeLabel);

    const dl = $("#dl"), dlBtn = $("#dlBtn");
    const setDl = (open) => { dl.classList.toggle("open", open); dlBtn.setAttribute("aria-expanded", open); };
    dlBtn.addEventListener("click", (e) => { e.stopPropagation(); setDl(!dl.classList.contains("open")); });

    const nav = $("#nav"), menuBtn = $("#menuBtn");
    const setMenu = (open) => { nav.classList.toggle("menu", open); menuBtn.setAttribute("aria-expanded", open); };
    menuBtn.addEventListener("click", (e) => { e.stopPropagation(); setMenu(!nav.classList.contains("menu")); });
    $$("#navLinks a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

    document.addEventListener("click", (e) => {
      if (!dl.contains(e.target)) setDl(false);
      if (!nav.contains(e.target)) setMenu(false);
      const ex = e.target.closest("[data-export]");
      if (ex) { setDl(false); window.CVExport && window.CVExport.run(ex.dataset.export, state.lang, toast); return; }
      const ask = e.target.closest("[data-ask]");
      if (ask) { window.CVChat && window.CVChat.ask(ask.dataset.ask); }
    });

    addEventListener("keydown", (e) => {
      if (e.key === "Escape") { setDl(false); setMenu(false); window.CVChat && window.CVChat.close(); }
      const typing = /input|textarea|select/i.test(document.activeElement.tagName);
      if (e.key === "/" && !typing) { e.preventDefault(); window.CVChat && window.CVChat.open(); }
    });

    addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });

  }

  window.CVApp = { state, toast, openProject, T: (k) => T(k) };
  $("#year").textContent = new Date().getFullYear();
  if (state.lang === "en") setLang("en");
  else { renderStatic(); $("#printCv").innerHTML = V.print(); }
  bind();
})();
