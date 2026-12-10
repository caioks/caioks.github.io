/* Renderização do conteúdo em HTML a partir de data.js.
   Roda no navegador (troca de idioma) e no Node (tools/prerender.mjs), para a página funcionar sem JavaScript. */
(function (root) {
  "use strict";

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const UI = {
    pt: {
      "nav.os": "OutSystems", "nav.exp": "Carreira", "nav.ai": "IA", "nav.contact": "Contato", "nav.skills": "Ferramentas",
      "nav.ask": "Pergunte sobre meu trabalho", "nav.home": "Caio Sabino, início",
      "cv.download": "Currículo", "cv.pdf": "PDF, pronto para enviar", "cv.docx": "DOCX, editável no Word", "cv.print": "Imprimir em A4",
      "theme.toLight": "Usar tema claro", "theme.toDark": "Usar tema escuro", "lang.switch": "Read in English", "menu": "Menu",
      "hero.mail": "Escrever para mim", "hero.cv": "Baixar currículo",
      "now.title": "Smart Coding Lab",
      "now.sheet": "Registro de decisão", "now.caption": "Um registro do projeto, resumido. Toda mudança começa por um destes.",
      "now.ctx": "Contexto", "now.choice": "Escolha", "now.criteria": "Critério de aceite",
      "now.ctxText": "O filtro de protocolos mostrava os cinco status em qualquer card.",
      "now.choiceText": "Filtrar a lista pelo card selecionado e limpar o status quando o card muda.",
      "now.given": "Dado", "now.when": "Quando", "now.then": "Então",
      "now.givenText": "o card Finalizados", "now.whenText": "abro os filtros", "now.thenText": "vejo Deferido, Deferido parcialmente e Indeferido",
      "work.title": "Oito projetos, do celular ao ODC", "work.all": "Todos", "work.mobile": "Mobile", "work.ai": "IA", "work.outsystems": "OutSystems",
      "work.filter": "Filtrar projetos", "work.highlights": "Destaques", "work.stack": "Stack", "work.ask": "Perguntar sobre este projeto",
      "work.shots": "Telas reais, proporção 9:16",
      "os.title": "OutSystems desde 2019", "os.jobs": "Experiência OutSystems", "os.projects": "Projetos OutSystems", "os.certs": "certificações oficiais",
      "ai.title": "Desenvolvimento com IA", "ai.projects": "Projetos com IA", "ai.how": "Como foi feito", "ai.controls": "Controles e supervisão", "ai.impact": "Resultado",
      "ai.process": "Eu escrevo a especificação, o agente propõe um plano, eu reviso e aprovo, ele constrói, e eu valido com testes e evidências.",
      "exp.title": "Antes do desenvolvimento", "exp.more": "Ver o que fiz",
      "skills.title": "Ferramentas, formação e idiomas", "skills.certs": "Certificações", "skills.edu": "Formação", "skills.lang": "Idiomas", "skills.outside": "Fora do código",
      "contact.title": "Fale comigo", "contact.sub": "Aberto a projetos OutSystems, desenvolvimento com IA e boas conversas sobre tecnologia.",
      "contact.email": "E-mail", "contact.whatsapp": "WhatsApp", "contact.linkedin": "LinkedIn", "contact.github": "GitHub",
      "contact.pdf": "Currículo em PDF", "contact.docx": "Currículo em DOCX",
      "footer.made": "Feito com o Claude Code e hospedado no GitHub Pages.",
      "chat.title": "Assistente do Caio", "chat.sub": "Responde a partir do currículo, sem IA externa", "chat.ph": "Pergunte algo", "chat.close": "Fechar o assistente", "chat.send": "Enviar", "chat.fab": "Perguntar",
      title: "Caio Sabino, desenvolvedor OutSystems e IA"
    },
    en: {
      "nav.os": "OutSystems", "nav.exp": "Career", "nav.ai": "AI", "nav.contact": "Contact", "nav.skills": "Tools",
      "nav.ask": "Ask about my work", "nav.home": "Caio Sabino, home",
      "cv.download": "Résumé", "cv.pdf": "PDF, ready to send", "cv.docx": "DOCX, editable in Word", "cv.print": "Print on A4",
      "theme.toLight": "Use light theme", "theme.toDark": "Use dark theme", "lang.switch": "Ler em português", "menu": "Menu",
      "hero.mail": "Write to me", "hero.cv": "Download résumé",
      "now.title": "Smart Coding Lab",
      "now.sheet": "Decision record", "now.caption": "A record from the project, shortened. Every change starts with one.",
      "now.ctx": "Context", "now.choice": "Choice", "now.criteria": "Acceptance criterion",
      "now.ctxText": "The request filter listed all five statuses on every card.",
      "now.choiceText": "Filter the list by the selected card and clear the status when the card changes.",
      "now.given": "Given", "now.when": "When", "now.then": "Then",
      "now.givenText": "the Finished card", "now.whenText": "I open the filters", "now.thenText": "I see Approved, Partly approved and Denied",
      "work.title": "Eight projects, from phone to ODC", "work.all": "All", "work.mobile": "Mobile", "work.ai": "AI", "work.outsystems": "OutSystems",
      "work.filter": "Filter projects", "work.highlights": "Highlights", "work.stack": "Stack", "work.ask": "Ask about this project",
      "work.shots": "Real screens, 9:16",
      "os.title": "OutSystems since 2019", "os.jobs": "OutSystems experience", "os.projects": "OutSystems projects", "os.certs": "official certifications",
      "ai.title": "Development with AI", "ai.projects": "AI projects", "ai.how": "How it was built", "ai.controls": "Controls and oversight", "ai.impact": "Outcome",
      "ai.process": "I write the spec, the agent proposes a plan, I review and approve it, it builds, and I validate with tests and evidence.",
      "exp.title": "Before development", "exp.more": "See what I did",
      "skills.title": "Tools, education and languages", "skills.certs": "Certifications", "skills.edu": "Education", "skills.lang": "Languages", "skills.outside": "Outside code",
      "contact.title": "Talk to me", "contact.sub": "Open to OutSystems projects, AI-assisted development and good conversations about tech.",
      "contact.email": "Email", "contact.whatsapp": "WhatsApp", "contact.linkedin": "LinkedIn", "contact.github": "GitHub",
      "contact.pdf": "Résumé as PDF", "contact.docx": "Résumé as DOCX",
      "footer.made": "Built with Claude Code and hosted on GitHub Pages.",
      "chat.title": "Caio's assistant", "chat.sub": "Answers from the résumé, no external AI", "chat.ph": "Ask something", "chat.close": "Close the assistant", "chat.send": "Send", "chat.fab": "Ask",
      title: "Caio Sabino, OutSystems and AI developer"
    }
  };

  function make(CV, lang) {
    const d = CV[lang], c = CV.contact, T = (k) => UI[lang][k] || k;
    const pt = lang === "pt";

    const hero = () => (pt ? "Desenvolvedor OutSystems + Desenvolvedor IA" : "OutSystems Developer + AI Developer");

    const year = (v) => { const m = String(v).match(/(19|20)\d\d/); return m ? +m[0] : null; };
    const timeline = () => {
      const ev = [];
      d.experience.slice().reverse().forEach((j) => ev.push({ y: year(j.period), t: j.company, s: j.role, main: true }));
      d.certs.forEach((c) => ev.push({ y: year(c.d), t: c.t.replace(/ \((ODC|O11)\)/, " $1"), s: pt ? "Certificação" : "Certification" }));
      const apps = d.projects.filter((p) => /Google Play/.test(p.status));
      if (apps.length) ev.push({ y: year(apps[0].year), t: apps.map((p) => p.title.split(":")[0]).join(pt ? " e " : " and "), s: pt ? "Apps próprios" : "Own apps" });
      const lo = 2015, hi = 2027, pos = (y) => ((y - lo) / (hi - lo)) * 100;
      const ticks = [];
      for (let y = lo; y <= 2026; y++) ticks.push(`<span class="tl-tick${y % 5 === 0 ? " big" : ""}" style="--x:${pos(y).toFixed(2)}%"><span class="num">${y}</span></span>`);
      const byYear = {};
      ev.filter((e) => e.y).forEach((e) => { (byYear[e.y] = byYear[e.y] || []).push(e); });
      const last = [];
      const items = Object.keys(byYear).map(Number).sort((a, b) => a - b).map((y) => {
        const list = byYear[y].sort((m, n) => (n.main ? 1 : 0) - (m.main ? 1 : 0));
        const end = pos(y) > 80 ? " end" : "";
        let lane = last.findIndex((ly) => y - ly >= (end ? 4 : 2)); if (lane < 0) lane = last.length; last[lane] = y;
        return `<li class="tl-ev${list.some((e) => e.main) ? " main" : ""}${end}" style="--x:${pos(y).toFixed(2)}%;--lane:${lane}"><span class="visually-hidden">${y}: </span>${list.map((e) => `<b>${esc(e.t)}</b><span>${esc(e.s)}</span>`).join("")}</li>`;
      });
      return `<div class="timeline"><div class="tl-axis" aria-hidden="true">${ticks.join("")}</div><ol class="tl-events" style="--lanes:${last.length}" aria-label="${pt ? "Carreira de 2015 a 2026" : "Career from 2015 to 2026"}">${items.join("")}</ol></div>`;
    };

    const now = () => {
      const j = d.experience[0];
      return `
      <div class="split">
        <div class="split-text">
          <h2>${T("now.title")}</h2>
          <p class="lead">${esc(j.summary)}</p>
          <ul class="plain">${j.bullets.slice(0, 4).map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
        </div>
        <figure class="split-proof">
          <div class="sheet crop">
            <p class="sheet-title">${T("now.sheet")}</p>
            <dl class="record">
              <div><dt>${T("now.ctx")}</dt><dd>${T("now.ctxText")}</dd></div>
              <div><dt>${T("now.choice")}</dt><dd>${T("now.choiceText")}</dd></div>
              <div><dt>${T("now.criteria")}</dt><dd><span class="gwt"><b>${T("now.given")}</b> ${T("now.givenText")}</span><span class="gwt"><b>${T("now.when")}</b> ${T("now.whenText")}</span><span class="gwt"><b>${T("now.then")}</b> ${T("now.thenText")}</span></dd></div>
            </dl>
          </div>
          <figcaption>${T("now.caption")}</figcaption>
        </figure>
      </div>`;
    };

    const isOS = (j) => j.tags.some((t) => /OutSystems/.test(t));
    const ul = (xs) => `<ul class="plain">${xs.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    const job = (j, open) => `
          <details class="job"${open ? " open" : ""}>
            <summary>
              <span class="j-period num">${esc(j.period)}</span>
              <span class="j-role">${esc(j.role)}</span>
              <span class="j-co">${esc(j.company)}, ${esc(j.place)}</span>
            </summary>
            ${ul(j.bullets)}
            <p class="stack">${esc(j.tags.join(", "))}</p>
          </details>`;
    const rowHead = (p) => `
        <summary class="row-head">
          <span class="r-title">${esc(p.title)}</span>
          <span class="r-kind">${esc(p.kindLabel)}</span>
          <span class="r-status">${esc(p.status)}</span>
          <span class="r-year num">${esc(p.year)}</span>
          <span class="r-toggle" aria-hidden="true"></span>
        </summary>`;
    const stack = (p) => `<p class="stack"><span class="label">${T("work.stack")}</span> ${esc(p.stack.join(", "))}</p>
            <button type="button" class="btn btn-quiet" data-ask="${esc(p.title)}">${T("work.ask")}</button>`;

    const os = (open = "sinal") => {
      const jobs = d.experience.filter(isOS), projs = d.projects.filter((p) => p.kind === "outsystems");
      return `
      <div class="split">
        <div class="split-text">
          <h2>${T("os.title")}</h2>
          <p class="lead">${esc(d.osLead)}</p>
          <h3 class="case-h"><span class="num">${d.certs.length}</span> ${T("os.certs")}</h3>
          <ul class="plain list-tight">${d.certs.map((x) => `<li><b>${esc(x.t)}</b><span>${esc(x.d)}</span></li>`).join("")}</ul>
        </div>
        <div class="split-proof">
          <h3 class="sub-h">${T("os.jobs")}</h3>
          <div class="set">${jobs.map((j, i) => job(j, i === 1)).join("")}</div>
        </div>
      </div>
      <h3 class="sub-h sub-gap">${T("os.projects")}</h3>
      <div class="index set">${projs.map((p) => `
      <details class="row" data-kind="${p.kind}" data-project-row="${p.id}" id="p-${p.id}"${p.id === open ? " open" : ""}>${rowHead(p)}
        <div class="case case-text-only">
          <div class="case-text">
            <p class="lead">${esc(p.tagline)}</p>
            <p>${esc(p.description)}</p>
            <h4 class="case-h">${T("work.highlights")}</h4>
            ${ul(p.highlights)}
            ${stack(p)}
          </div>
        </div>
      </details>`).join("")}
      </div>`;
    };

    const ai = (open = "") => {
      const projs = d.projects.filter((p) => p.kind === "ai");
      return `
      <div class="split">
        <div class="split-text">
          <h2>${T("ai.title")}</h2>
          <p class="lead">${esc(d.ai.lead)}</p>
          <p>${esc(d.about[1])}</p>
        </div>
        <dl class="split-proof set ways">
          ${d.ai.cards.map((x) => `<div><dt>${esc(x.title)}</dt><dd>${esc(x.text)}</dd></div>`).join("")}
        </dl>
      </div>
      <h3 class="sub-h sub-gap">${T("ai.projects")}</h3>
      <div class="index set">${projs.map((p) => `
      <details class="row" data-kind="${p.kind}" data-project-row="${p.id}" id="p-${p.id}"${p.id === open ? " open" : ""}>${rowHead(p)}
        <div class="case case-text-only">
          <div class="case-text">
            <p class="lead">${esc(p.tagline)}</p>
            <p>${esc(p.description)}</p>
          </div>
          <dl class="pci">
            <div><dt class="case-h">${T("ai.how")}</dt><dd>${ul(p.process)}</dd></div>
            <div><dt class="case-h">${T("ai.controls")}</dt><dd>${ul(p.controls)}</dd></div>
            <div><dt class="case-h">${T("ai.impact")}</dt><dd>${ul(p.impact)}</dd></div>
          </dl>
          <div class="case-text">${stack(p)}</div>
        </div>
      </details>`).join("")}
      </div>`;
    };

    const exp = () => `
      <div class="split">
        <div class="split-text">
          <h2>${T("exp.title")}</h2>
          <p class="lead">${esc(d.about[0])}</p>
          <p>${esc(d.about[2])}</p>
        </div>
        <div class="split-proof set">
          ${d.experience.filter((j) => !isOS(j)).map((j) => job(j, true)).join("")}
        </div>
      </div>`;

    const skills = () => `
      <h2>${T("skills.title")}</h2>
      <div class="skills-grid">
        <dl class="set groups">${d.skills.map((g) => `<div><dt>${esc(g.group)}</dt><dd>${esc(g.items.join(", "))}</dd></div>`).join("")}</dl>
        <div class="creds">
          <h3 class="case-h">${T("skills.edu")}</h3>
          <ul class="plain list-tight">${d.education.map((x) => `<li><b>${esc(x.t)}</b><span>${esc(x.d)}</span></li>`).join("")}</ul>
          <h3 class="case-h">${T("skills.lang")}</h3>
          <ul class="plain list-tight">${d.languages.map((x) => `<li><b>${esc(x.t)}</b><span>${esc(x.d)}</span></li>`).join("")}</ul>
          <h3 class="case-h">${T("skills.outside")}</h3>
          <p>${esc(d.interests)}</p>
        </div>
      </div>`;

    const contact = () => `
      <div class="split">
        <div class="split-text">
          <h2>${T("contact.title")}</h2>
          <p class="lead">${T("contact.sub")}</p>
          <div class="actions">
            <button type="button" class="btn crop" data-export="pdf">${T("contact.pdf")}</button>
            <button type="button" class="btn crop" data-export="docx">${T("contact.docx")}</button>
          </div>
        </div>
        <dl class="split-proof set reach">
          <div><dt>${T("contact.email")}</dt><dd><a href="mailto:${c.email}">${c.email}</a></dd></div>
          <div><dt>${T("contact.whatsapp")}</dt><dd><a href="https://wa.me/${c.phoneHref.replace("+", "")}" target="_blank" rel="noopener">${c.phone}</a></dd></div>
          <div><dt>${T("contact.linkedin")}</dt><dd><a href="https://${c.linkedin}" target="_blank" rel="noopener">${c.linkedin}</a></dd></div>
          <div><dt>${T("contact.github")}</dt><dd><a href="https://${c.github}" target="_blank" rel="noopener">${c.github}</a></dd></div>
        </dl>
      </div>`;

    const print = () => {
      const L = pt;
      return `
      <div class="pc-head"><h1>${esc(CV.name)}</h1><div class="r">${esc(d.role)}</div>
        <div class="c">${esc(d.location)} | ${c.phone} | ${c.email} | ${c.linkedin} | ${c.site}</div></div>
      <h2>${L ? "Resumo" : "Summary"}</h2><p>${esc(d.summary)}</p>
      <h2>${L ? "Experiência" : "Experience"}</h2>
      ${d.experience.map((j) => `<div class="pc-job"><div class="t">${esc(j.role)}, ${esc(j.company)}<span>${esc(j.period)}</span></div>
        <div class="s">${esc(j.place)}${j.summary ? ". " + esc(j.summary) : ""}</div><ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>`).join("")}
      ${[["outsystems", L ? "Projetos OutSystems" : "OutSystems projects"], ["ai", L ? "Projetos com IA" : "AI projects"]].map(([k, h]) => `<h2>${h}</h2>
      ${d.projects.filter((p) => p.kind === k).map((p) => `<div class="pc-job"><div class="t">${esc(p.title)}<span>${esc(p.status)}</span></div>
        <div>${esc(p.description)}</div>${p.impact ? `<div class="s">${esc(p.impact.join(". "))}</div>` : ""}<div class="s">${esc(p.stack.join(", "))}</div></div>`).join("")}`).join("")}
      <h2>${L ? "Competências" : "Skills"}</h2>
      ${d.skills.map((g) => `<div><b>${esc(g.group)}:</b> ${esc(g.items.join(", "))}</div>`).join("")}
      <div class="pc-cols">
        <div><h2>${L ? "Certificações" : "Certifications"}</h2><ul>${d.certs.map((x) => `<li>${esc(x.t)}, ${esc(x.d)}</li>`).join("")}</ul></div>
        <div><h2>${L ? "Formação e idiomas" : "Education and languages"}</h2><ul>${d.education.map((x) => `<li>${esc(x.t)}, ${esc(x.d)}</li>`).join("")}
          ${d.languages.map((x) => `<li>${esc(x.t)}: ${esc(x.d)}</li>`).join("")}</ul></div>
      </div>`;
    };

    return { T, hero, timeline, now, os, ai, exp, skills, contact, print };
  }

  const api = { UI, make, esc };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CVRender = api;
})(typeof window !== "undefined" ? window : globalThis);
