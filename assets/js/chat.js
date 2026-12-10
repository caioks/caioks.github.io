/* Chatbot local: responde a partir do currículo (data.js), sem servidor e sem chave de API.
   Busca por intenções com palavras-chave normalizadas (sem acento) e pontuação simples. */
(function () {
  "use strict";
  const CV = window.CV;
  const $ = (s) => document.querySelector(s);
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9+ ]/g, " ");
  const lang = () => (window.CVApp ? window.CVApp.state.lang : "pt");
  const D = () => CV[lang()];
  const list = (arr) => "<ul>" + arr.map((x) => `<li>${x}</li>`).join("") + "</ul>";
  const go = (id, label) => `<a href="#${id}" data-go="${id}">${label}</a>`;

  // Cada intenção: palavras-chave (PT + EN) e função que monta a resposta no idioma atual.
  const INTENTS = [
    {
      id: "hello", keys: ["oi", "ola", "hello", "hi", "hey", "bom dia", "boa tarde", "boa noite", "e ai", "tudo bem"],
      a: () => lang() === "pt"
        ? "Olá. Sou o assistente do Caio. Posso contar sobre a experiência dele em OutSystems, o trabalho atual na Smart Coding Lab, como ele usa IA e os apps que criou. Por onde quer começar?"
        : "Hi. I'm Caio's assistant. I can tell you about his OutSystems experience, his current role at Smart Coding Lab, how he uses AI and the apps he has built. Where would you like to start?"
    },
    {
      id: "current", keys: ["smart coding", "smart", "scl", "atual", "atualmente", "hoje", "agora", "current", "currently", "now", "emprego", "trabalha onde", "where does he work", "cooperativa", "reembolso", "unimed", "saude", "health"],
      a: () => {
        const j = D().experience[0];
        return lang() === "pt"
          ? `Desde <b>novembro de 2026</b> o Caio é <b>${j.role}</b> na <b>Smart Coding Lab</b>. ${j.summary}${list(j.bullets.slice(0, 3))}${go("experience", "Ver experiência completa")}`
          : `Since <b>November 2026</b> Caio has been an <b>${j.role}</b> at <b>Smart Coding Lab</b>. ${j.summary}${list(j.bullets.slice(0, 3))}${go("experience", "See full experience")}`;
      }
    },
    {
      id: "outsystems", keys: ["outsystems", "low code", "lowcode", "odc", "o11", "reactive", "traditional", "service studio", "mentor", "plataforma"],
      a: () => lang() === "pt"
        ? `O Caio trabalha com OutSystems desde <b>2019</b>: 5 anos e meio na Moxie Lead (O11, Traditional, Reactive e Mobile) e agora em <b>ODC</b> na Smart Coding Lab. Tem <b>5 certificações</b>, incluindo as duas de especialista web: <b>Web Developer Specialist (ODC)</b> e <b>Specialist Web Developer (O11)</b>. Projetos de destaque: plataforma Red Cross, automação de RH (100+ h/mês economizadas) e o ecossistema Kings III.`
        : `Caio has worked with OutSystems since <b>2019</b>: five and a half years at Moxie Lead (O11, Traditional, Reactive and Mobile) and now <b>ODC</b> at Smart Coding Lab. He holds <b>5 certifications</b>, including both web specialist exams: <b>Web Developer Specialist (ODC)</b> and <b>Specialist Web Developer (O11)</b>. Highlights: the Red Cross platform, HR automation (100+ h/month saved) and the Kings III ecosystem.`
    },
    {
      id: "ai", keys: ["governanca", "governance", "supervisao", "oversight", "seguranca", "security", "ia", "ai", "claude", "inteligencia artificial", "artificial", "llm", "gpt", "agente", "agentes", "agent", "mcp", "prompt", "skills", "skill", "automacao", "automation", "generativa", "generative", "copilot"],
      a: () => {
        const a = D().ai;
        return (lang() === "pt"
          ? `O Caio usa agentes de IA como ferramenta de engenharia, com <b>supervisão humana</b>, <b>governança</b> e <b>evidência de teste</b>: especificar, planejar, aprovar, construir e validar. Na prática:`
          : `Caio uses AI agents as an engineering tool, with <b>human oversight</b>, <b>governance</b> and <b>test evidence</b>: specify, plan, approve, build and validate. In practice:`)
          + list(a.cards.map((c) => `<b>${c.title}:</b> ${c.text}`).slice(0, 5))
          + go("ai", lang() === "pt" ? "Ver como ele trabalha com IA" : "See the AI section");
      }
    },
    {
      id: "apps", keys: ["app", "apps", "aplicativo", "aplicativos", "mobile", "celular", "android", "ios", "play store", "google play", "jogo", "game", "react native", "expo", "phaser", "projetos pessoais", "personal projects", "side project"],
      a: () => lang() === "pt"
        ? `O Caio criou dois apps Android com o Claude Code, da especificação ao pacote para a Google Play:${list([
            "<b>Skore: Jurado de Batalha</b>: React Native + Expo + SQLite, 100% offline, três sistemas de nota e relatório em PDF.",
            "<b>Juntaí: Merge Brasileiro</b>: jogo de física com Phaser 3 + Matter.js + Capacitor, ranking global no Firebase, AdMob e trilha sintetizada em tempo real."
          ])}${go("ai", "Ver projetos com IA")}`
        : `Caio built two Android apps with Claude Code, from spec to Google Play bundle:${list([
            "<b>Skore: Rap Battle Judge</b>: React Native + Expo + SQLite, 100% offline, three scoring systems and PDF reports.",
            "<b>Juntaí: Brazilian Merge</b>: physics game with Phaser 3 + Matter.js + Capacitor, Firebase global leaderboard, AdMob and a real-time synthesized soundtrack."
          ])}${go("ai", "See AI projects")}`
    },
    {
      id: "skore", keys: ["skore", "jurado", "judge", "batalha", "battle", "rima", "rap", "freestyle"],
      a: () => projectAnswer("skore")
    },
    {
      id: "juntai", keys: ["juntai", "merge", "folclore", "folklore", "fauna", "capivara", "drop"],
      a: () => projectAnswer("juntai")
    },
    {
      id: "arquivo", keys: ["arquivo proibido", "youtube", "shorts", "video", "videos", "canal", "channel", "elevenlabs", "conteudo", "content"],
      a: () => projectAnswer("arquivo")
    },
    {
      id: "db", keys: ["banco", "database", "sql", "mysql", "oracle", "query", "queries", "dados", "data", "otimizacao", "performance", "desempenho"],
      a: () => lang() === "pt"
        ? "Na Moxie Lead o Caio otimizou queries e estruturas de banco em <b>MySQL e Oracle</b>, reduzindo o tempo de resposta das aplicações em <b>40%</b>. Também trabalha com SQLite (Skore) e Firestore (Juntaí), e na Smart Coding Lab analisa caminhos de escrita de dados e desempenho de geração de PDF."
        : "At Moxie Lead Caio optimized queries and database structures in <b>MySQL and Oracle</b>, cutting response times by <b>40%</b>. He also works with SQLite (Skore) and Firestore (Juntaí), and at Smart Coding Lab analyzes data write paths and PDF generation performance."
    },
    {
      id: "api", keys: ["api", "apis", "rest", "soap", "integracao", "integracoes", "integration", "integrations", "postman", "legado", "legacy"],
      a: () => lang() === "pt"
        ? "Integrações são um ponto forte: na Moxie Lead implementou APIs <b>REST e SOAP</b> que aumentaram em <b>30%</b> a estabilidade da troca de dados com sistemas legados. Hoje trabalha com integrações REST de CRM, autenticação e geração de PDF em ODC, testando com Postman."
        : "Integrations are a strength: at Moxie Lead he built <b>REST and SOAP</b> integrations that improved data-exchange stability with legacy systems by <b>30%</b>. Today he works with CRM, authentication and PDF-generation REST integrations in ODC, testing with Postman."
    },
    {
      id: "experience", weak: ["experiencia", "experience", "anos", "years", "trabalhou", "worked"], keys: ["carreira", "career", "historico", "background", "trajetoria", "moxie", "netflix", "gopro", "lisboa", "lisbon", "portugal"],
      a: () => {
        const ex = D().experience;
        return (lang() === "pt" ? "Resumo da trajetória do Caio:" : "Caio's career at a glance:")
          + list(ex.map((j) => `<b>${j.role}</b>, ${j.company} (${j.period})`))
          + go("experience", lang() === "pt" ? "Ver detalhes" : "See details");
      }
    },
    {
      id: "results", keys: ["resultado", "resultados", "results", "metricas", "metrics", "conquista", "conquistas", "achievement", "achievements", "impacto", "impact", "numeros", "numbers"],
      a: () => lang() === "pt"
        ? "Alguns resultados mensuráveis:" + list(["<b>95%</b> de satisfação dos usuários em plataformas globais", "<b>−40%</b> no tempo de resposta após otimização de banco", "<b>+30%</b> de estabilidade em integrações com legados", "<b>100+ horas/mês</b> economizadas com automação de RH", "<b>−25%</b> de rechamadas na GoPro e CSAT do time <b>acima de 90%</b> na Netflix", "<b>200+</b> vídeos produzidos com um pipeline de IA próprio"])
        : "Some measurable results:" + list(["<b>95%</b> user satisfaction on global platforms", "<b>−40%</b> response time after database optimization", "<b>+30%</b> stability in legacy integrations", "<b>100+ hours/month</b> saved with HR automation", "<b>−25%</b> call-backs at GoPro and team CSAT <b>above 90%</b> at Netflix", "<b>200+</b> videos produced with his own AI pipeline"])
    },
    {
      id: "skills", keys: ["competencias", "competencia", "skills", "stack", "tecnologias", "technologies", "ferramentas", "tools", "linguagens", "typescript", "javascript", "python", "sabe", "knows"],
      a: () => D().skills.map((g) => `<b>${g.group}:</b> ${g.items.join(", ")}`).join("<br>") + "<br>" + go("skills", lang() === "pt" ? "Ver competências" : "See skills")
    },
    {
      id: "certs", keys: ["certificacao", "certificacoes", "certification", "certifications", "certificado", "certified", "formacao", "education", "bootcamp", "faculdade", "degree", "curso", "estudou"],
      a: () => (lang() === "pt" ? "Certificações:" : "Certifications:") + list(D().certs.map((c) => `${c.t}, ${c.d}`))
        + (lang() === "pt" ? "Formação: " : "Education: ") + D().education.map((e) => `${e.t}, ${e.d}`).join("; ") + "."
    },
    {
      id: "languages", keys: ["idioma", "idiomas", "language", "languages", "ingles", "english", "portugues", "portuguese", "fala"],
      a: () => lang() === "pt"
        ? "O Caio fala <b>português (nativo)</b> e <b>inglês fluente (C1)</b>. Morou e trabalhou anos em Lisboa com clientes internacionais."
        : "Caio speaks <b>Portuguese (native)</b> and <b>fluent English (C1)</b>. He lived and worked in Lisbon for years with international clients."
    },
    {
      id: "contact", keys: ["contato", "contact", "email", "e mail", "telefone", "phone", "whatsapp", "linkedin", "github", "falar com", "falo com", "falar", "contatar", "ligar", "reach", "call", "entrevista", "interview"],
      a: () => {
        const c = CV.contact;
        return (lang() === "pt" ? "Você pode falar com o Caio por:" : "You can reach Caio at:")
          + list([`<a href="mailto:${c.email}">${c.email}</a>`, `<a href="https://${c.linkedin}" target="_blank" rel="noopener">LinkedIn</a>`, `<a href="https://wa.me/${c.phoneHref.replace("+", "")}" target="_blank" rel="noopener">WhatsApp ${c.phone}</a>`, `<a href="https://${c.github}" target="_blank" rel="noopener">GitHub</a>`]);
      }
    },
    {
      id: "cv", keys: ["cv", "curriculo", "resume", "pdf", "docx", "word", "baixar", "download", "imprimir", "print"],
      a: () => (lang() === "pt" ? "Claro! Escolha o formato:" : "Sure! Pick a format:"),
      actions: () => [["PDF", "pdf"], ["DOCX", "docx"]]
    },
    {
      id: "location", keys: ["onde mora", "localizacao", "location", "cidade", "city", "remoto", "remote", "presencial", "hibrido", "hybrid", "mudar", "relocate", "relocation", "sao paulo", "based"],
      a: () => lang() === "pt"
        ? "O Caio mora em <b>São Paulo, SP</b> e trabalha remoto hoje. Já viveu e trabalhou em Lisboa, então tem experiência com times internacionais e fusos diferentes."
        : "Caio is based in <b>São Paulo, Brazil</b> and currently works remotely. He has lived and worked in Lisbon, so he's used to international teams and time zones."
    },
    {
      id: "soft", keys: ["lideranca", "leadership", "lider", "leader", "equipe", "team", "soft", "perfil", "personalidade", "personality", "pontos fortes", "strengths", "por que", "why", "contratar", "hire"],
      a: () => lang() === "pt"
        ? "Por que o Caio? Ele une <b>visão de negócio</b> (anos medindo CSAT e qualidade em suporte e liderança de equipe), <b>engenharia sólida</b> em OutSystems e <b>uso maduro de IA</b>: plano antes de editar, decisões documentadas, testes e evidências. Entrega rápido sem abrir mão de qualidade."
        : "Why Caio? He combines <b>business sense</b> (years measuring CSAT and quality in support and team leadership), <b>solid engineering</b> in OutSystems and a <b>mature use of AI</b>: plan before editing, documented decisions, tests and evidence. He ships fast without cutting quality."
    },
    {
      id: "hobbies", keys: ["hobby", "hobbies", "gigantes", "margem", "hip hop", "artes marciais", "martial", "fora do trabalho", "outside work", "interesses", "interests", "cerveja", "maker"],
      a: () => lang() === "pt"
        ? "Fora do código: artes marciais, cultura maker e hip-hop. O Caio organiza a batalha de rima <b>Gigantes à Margem</b>, e foi daí que nasceu o app Skore."
        : "Outside of code: martial arts, maker culture and hip-hop. Caio organizes the <b>Gigantes à Margem</b> rap battle, which is where the Skore app came from."
    },
    {
      id: "salary", keys: ["salario", "salary", "pretensao", "remuneracao", "compensation", "valor", "rate", "disponibilidade", "availability", "disponivel", "available"],
      a: () => lang() === "pt"
        ? "Pretensão e disponibilidade é melhor conversar direto com o Caio. Ele responde rápido por e-mail ou WhatsApp. Quer os contatos?"
        : "Compensation and availability are best discussed with Caio directly. He replies quickly by email or WhatsApp. Want his contacts?",
      actions: () => [[lang() === "pt" ? "Contatos" : "Contacts", "ask:contato"]]
    },
    {
      id: "thanks", keys: ["obrigado", "obrigada", "valeu", "thanks", "thank you", "thx", "brigado"],
      a: () => lang() === "pt" ? "Por nada! Se quiser, baixe o currículo ou fale com o Caio direto." : "You're welcome! Feel free to download the résumé or reach Caio directly.",
      actions: () => [["PDF", "pdf"], [lang() === "pt" ? "Contatos" : "Contacts", "ask:contact"]]
    }
  ];

  function projectAnswer(id) {
    const p = D().projects.find((x) => x.id === id);
    return `<b>${p.title}</b> (${p.status}). ${p.description}${list(p.highlights.slice(0, 3))}<b>Stack:</b> ${p.stack.join(", ")}<br><a href="#" data-proj="${p.id}">${lang() === "pt" ? "Abrir projeto" : "Open project"}</a>`;
  }

  // Índice de busca: palavras-chave + termos do próprio currículo.
  function score(q) {
    const nq = " " + norm(q) + " ";
    const words = nq.trim().split(/\s+/).filter((w) => w.length > 1);
    let best = null, bestScore = 0;
    for (const it of INTENTS) {
      let s = 0;
      for (const k of it.keys) {
        const nk = norm(k).trim();
        if (nk.includes(" ")) { if (nq.includes(" " + nk + " ") || nq.includes(nk)) s += 3; }
        else if (words.includes(nk)) s += 2;
        else if (nk.length > 4 && words.some((w) => w.length > 4 && (w.startsWith(nk.slice(0, 5)) || nk.startsWith(w.slice(0, 5))))) s += 1;
      }
      for (const k of it.weak || []) if (words.includes(norm(k).trim())) s += 1;
      if (it.id === "hello" && words.length > 3) s -= 1;
      if (s > bestScore) { bestScore = s; best = it; }
    }
    return bestScore > 0 ? best : null;
  }

  function fallback() {
    return lang() === "pt"
      ? "Não tenho essa resposta exata, mas posso falar sobre: trabalho atual, OutSystems, IA e Claude, apps mobile, resultados, competências ou contato. Se preferir, fale com o Caio direto em <a href=\"mailto:" + CV.contact.email + "\">" + CV.contact.email + "</a>."
      : "I don't have that exact answer, but I can talk about: current role, OutSystems, AI and Claude, mobile apps, results, skills or contact. Or reach Caio directly at <a href=\"mailto:" + CV.contact.email + "\">" + CV.contact.email + "</a>.";
  }

  const CHIPS = {
    pt: ["O que ele faz hoje?", "Como usa IA?", "Apps mobile", "Experiência OutSystems", "Resultados", "Baixar CV", "Contato"],
    en: ["What does he do now?", "How does he use AI?", "Mobile apps", "OutSystems experience", "Results", "Download résumé", "Contact"]
  };

  /* ---------- UI ---------- */
  const chat = $("#chat"), log = $("#chatLog"), input = $("#chatInput");
  let greeted = false;

  function add(html, who, actions) {
    const m = document.createElement("div");
    m.className = "msg " + who;
    if (who === "user") m.textContent = html; else m.innerHTML = html;
    if (actions && actions.length) {
      const a = document.createElement("div");
      a.className = "msg-actions";
      a.innerHTML = actions.map(([t, v]) => `<button type="button" data-act="${v}">${t}</button>`).join("");
      m.appendChild(a);
    }
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
  }

  function reply(q) {
    const typing = document.createElement("div");
    typing.className = "msg bot typing";
    typing.innerHTML = "<i></i><i></i><i></i>";
    log.appendChild(typing);
    log.scrollTop = log.scrollHeight;
    const it = score(q);
    setTimeout(() => {
      typing.remove();
      if (it) add(it.a(), "bot", it.actions ? it.actions() : null);
      else add(fallback(), "bot");
    }, 450 + Math.random() * 450);
  }

  function ask(q) {
    open();
    add(q, "user");
    reply(q);
  }

  function renderChips() {
    $("#chatChips").innerHTML = CHIPS[lang()].map((c) => `<button type="button">${c}</button>`).join("");
  }

  function open() {
    chat.hidden = false;
    document.body.classList.add("chat-open");
    if (!greeted) { greeted = true; add(INTENTS[0].a(), "bot"); }
    setTimeout(() => input.focus(), 50);
  }
  function close() { chat.hidden = true; document.body.classList.remove("chat-open"); }

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-chat]")) { open(); return; }
    const chip = e.target.closest("#chatChips button");
    if (chip) { ask(chip.textContent); return; }
    const act = e.target.closest("[data-act]");
    if (act) {
      const v = act.dataset.act;
      if (v.startsWith("ask:")) ask(v.slice(4));
      else window.CVExport && window.CVExport.run(v, lang(), window.CVApp.toast);
      return;
    }
    const pr = e.target.closest("[data-proj]");
    if (pr) { e.preventDefault(); window.CVApp.openProject(pr.dataset.proj); return; }
    const g = e.target.closest("[data-go]");
    if (g && innerWidth < 760) close();
  });
  $("#chatClose").addEventListener("click", close);
  $("#chatForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    input.value = "";
    add(q, "user");
    reply(q);
  });
  document.addEventListener("cv:lang", () => {
    renderChips();
    if (greeted) { log.innerHTML = ""; greeted = false; if (!chat.hidden) open(); }
  });
  renderChips();

  window.CVChat = { ask, open, close, score };
})();
