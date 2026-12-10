/* Exportação do currículo: PDF (pdfmake, texto selecionável e legível por ATS), DOCX (docx) e impressão.
   As bibliotecas só são baixadas no primeiro clique. */
(function () {
  "use strict";
  const CV = window.CV;
  const LIBS = {
    pdf: ["https://cdn.jsdelivr.net/npm/pdfmake@0.2.20/build/pdfmake.min.js", "https://cdn.jsdelivr.net/npm/pdfmake@0.2.20/build/vfs_fonts.js"],
    docx: ["https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js"]
  };
  const loaded = {};
  function load(src) {
    if (loaded[src]) return loaded[src];
    loaded[src] = new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = src; s.onload = res; s.onerror = () => { delete loaded[src]; rej(new Error("load " + src)); };
      document.head.appendChild(s);
    });
    return loaded[src];
  }
  const loadAll = async (k) => { for (const s of LIBS[k]) await load(s); };

  const ACCENT = "#E8552A", INK = "#1A1D24", MUTED = "#5A6170";

  function labels(lang) {
    return lang === "pt"
      ? { sum: "Resumo", exp: "Experiência", proj: "Projetos em destaque", skills: "Competências", certs: "Certificações", projOS: "Projetos OutSystems", projAI: "Projetos com IA", edu: "Formação", lang: "Idiomas", file: "Caio_Sabino_CV_PT" }
      : { sum: "Summary", exp: "Experience", proj: "Selected projects", skills: "Skills", certs: "Certifications", projOS: "OutSystems projects", projAI: "AI projects", edu: "Education", lang: "Languages", file: "Caio_Sabino_CV_EN" };
  }

  /* ---------- PDF ---------- */
  function pdfDoc(lang) {
    const d = CV[lang], c = CV.contact, L = labels(lang);
    const h = (t) => ({ text: t.toUpperCase(), style: "h", margin: [0, 12, 0, 4] });
    const line = (w) => ({ canvas: [{ type: "line", x1: 0, y1: 0, x2: w, y2: 0, lineWidth: 0.6, lineColor: "#DDDDDD" }], margin: [0, 0, 0, 6] });
    const rule = () => line(515), half = () => line(248);
    const content = [
      { text: CV.name, style: "name" },
      { text: d.role, style: "role" },
      { text: [d.location, "  ·  ", c.phone, "  ·  ", { text: c.email, link: "mailto:" + c.email }, "  ·  ", { text: c.linkedin, link: "https://" + c.linkedin }, "  ·  ", { text: c.site, link: "https://" + c.site }], style: "contact" },
      { canvas: [{ type: "line", x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 1.6, lineColor: ACCENT }], margin: [0, 8, 0, 0] },
      h(L.sum), rule(), { text: d.summary, alignment: "justify" },
      h(L.exp), rule()
    ];
    d.experience.forEach((j) => {
      content.push({
        unbreakable: true, margin: [0, 0, 0, 8], stack: [
          { columns: [{ text: [{ text: j.role, bold: true }, { text: "  —  " + j.company, color: INK }], width: "*" }, { text: j.period, width: "auto", color: ACCENT, bold: true, fontSize: 8.5 }] },
          { text: j.place + (j.summary ? "  ·  " + j.summary : ""), italics: true, color: MUTED, fontSize: 8.5, margin: [0, 1, 0, 3] },
          { ul: j.bullets, markerColor: ACCENT }
        ]
      });
    });
    [["outsystems", L.projOS], ["ai", L.projAI]].forEach(([k, head]) => {
    content.push(h(head), rule());
    d.projects.filter((p) => p.kind === k && p.id !== "automacoes").forEach((p) => {
      content.push({
        unbreakable: true, margin: [0, 0, 0, 6], stack: [
          { columns: [{ text: p.title, bold: true, width: "*" }, { text: p.status, width: "auto", color: MUTED, fontSize: 8.5 }] },
          { text: p.description, alignment: "justify" },
          ...(p.impact ? [{ text: p.impact.join(". ") + ".", fontSize: 8.6, margin: [0, 1, 0, 0] }] : []),
          { text: p.stack.join(" · "), color: MUTED, fontSize: 8.3, margin: [0, 1, 0, 0] }
        ]
      });
    });
    });
    content.push(h(L.skills), rule());
    d.skills.forEach((g) => content.push({ text: [{ text: g.group + ": ", bold: true }, g.items.join(", ")], margin: [0, 0, 0, 2] }));
    content.push({
      columns: [
        { width: "*", stack: [h(L.certs), half(), { ul: d.certs.map((x) => ({ text: [{ text: x.t, bold: true }, "  " + x.d] })), markerColor: ACCENT }] },
        { width: 19, text: "" },
        { width: "*", stack: [h(L.edu), half(), ...d.education.map((x) => ({ text: [{ text: x.t, bold: true }, "\n", { text: x.d, color: MUTED }] })),
          h(L.lang), half(), { text: d.languages.map((x) => `${x.t}: ${x.d}`).join("   ·   ") }] }
      ]
    });
    return {
      pageSize: "A4", pageMargins: [40, 36, 40, 40],
      info: { title: CV.name + " — CV", author: CV.name },
      defaultStyle: { fontSize: 9.2, lineHeight: 1.22, color: INK },
      styles: {
        name: { fontSize: 22, bold: true },
        role: { fontSize: 11.5, color: ACCENT, bold: true, margin: [0, 2, 0, 4] },
        contact: { fontSize: 8.4, color: MUTED },
        h: { fontSize: 9.6, bold: true, color: ACCENT, characterSpacing: 1 }
      },
      footer: (cur, total) => ({ text: `${CV.contact.site}   ·   ${cur}/${total}`, alignment: "right", fontSize: 7.5, color: "#999999", margin: [0, 10, 40, 0] }),
      content
    };
  }

  /* ---------- DOCX ---------- */
  function docxDoc(lang) {
    const X = window.docx, d = CV[lang], c = CV.contact, L = labels(lang);
    const { Document, Paragraph, TextRun, HeadingLevel, BorderStyle, TabStopType, ExternalHyperlink, AlignmentType } = X;
    const A = "E8552A", M = "5A6170";
    const H = (t) => new Paragraph({
      heading: HeadingLevel.HEADING_2, spacing: { before: 240, after: 80 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "DDDDDD", space: 2 } },
      children: [new TextRun({ text: t.toUpperCase(), bold: true, color: A, size: 20, characterSpacing: 20 })]
    });
    const P = (runs, opt = {}) => new Paragraph({ spacing: { after: 60 }, ...opt, children: runs });
    const B = (t) => new Paragraph({ bullet: { level: 0 }, spacing: { after: 30 }, children: [new TextRun({ text: t, size: 19 })] });
    const link = (text, href) => new ExternalHyperlink({ link: href, children: [new TextRun({ text, style: "Hyperlink", size: 17 })] });
    const sep = () => new TextRun({ text: "  ·  ", color: M, size: 17 });
    const kids = [
      P([new TextRun({ text: CV.name, bold: true, size: 44, color: "1A1D24" })], { spacing: { after: 20 } }),
      P([new TextRun({ text: d.role, bold: true, size: 24, color: A })], { spacing: { after: 60 } }),
      new Paragraph({
        border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: A, space: 6 } }, spacing: { after: 120 },
        children: [new TextRun({ text: d.location, color: M, size: 17 }), sep(), new TextRun({ text: c.phone, color: M, size: 17 }), sep(),
          link(c.email, "mailto:" + c.email), sep(), link(c.linkedin, "https://" + c.linkedin), sep(), link(c.site, "https://" + c.site)]
      }),
      H(L.sum), P([new TextRun({ text: d.summary, size: 19 })], { alignment: AlignmentType.JUSTIFIED }),
      H(L.exp)
    ];
    d.experience.forEach((j) => {
      kids.push(new Paragraph({
        keepNext: true, spacing: { before: 120, after: 10 }, tabStops: [{ type: TabStopType.RIGHT, position: 9600 }],
        children: [new TextRun({ text: j.role, bold: true, size: 21 }), new TextRun({ text: "  —  " + j.company, size: 21 }), new TextRun({ text: "\t" + j.period, bold: true, color: A, size: 18 })]
      }));
      kids.push(P([new TextRun({ text: j.place + (j.summary ? "  ·  " + j.summary : ""), italics: true, color: M, size: 18 })], { keepNext: true }));
      j.bullets.forEach((b) => kids.push(B(b)));
    });
    [["outsystems", L.projOS], ["ai", L.projAI]].forEach(([k, head]) => {
    kids.push(H(head));
    d.projects.filter((p) => p.kind === k && p.id !== "automacoes").forEach((p) => {
      kids.push(new Paragraph({ keepNext: true, spacing: { before: 100, after: 10 }, tabStops: [{ type: TabStopType.RIGHT, position: 9600 }],
        children: [new TextRun({ text: p.title, bold: true, size: 20 }), new TextRun({ text: "\t" + p.status, color: M, size: 17 })] }));
      kids.push(P([new TextRun({ text: p.description, size: 19 })], { keepNext: true, spacing: { after: 10 } }));
      if (p.impact) kids.push(P([new TextRun({ text: p.impact.join(". ") + ".", size: 18 })], { keepNext: true, spacing: { after: 10 } }));
      kids.push(P([new TextRun({ text: p.stack.join(" · "), color: M, size: 17 })]));
    });
    });
    kids.push(H(L.skills));
    d.skills.forEach((g) => kids.push(P([new TextRun({ text: g.group + ": ", bold: true, size: 19 }), new TextRun({ text: g.items.join(", "), size: 19 })], { spacing: { after: 30 } })));
    kids.push(H(L.certs));
    d.certs.forEach((x) => kids.push(new Paragraph({ bullet: { level: 0 }, spacing: { after: 30 }, children: [new TextRun({ text: x.t, bold: true, size: 19 }), new TextRun({ text: "  " + x.d, color: M, size: 18 })] })));
    kids.push(H(L.edu));
    d.education.forEach((x) => kids.push(P([new TextRun({ text: x.t, bold: true, size: 19 }), new TextRun({ text: " — " + x.d, color: M, size: 18 })])));
    kids.push(H(L.lang));
    kids.push(P([new TextRun({ text: d.languages.map((x) => `${x.t}: ${x.d}`).join("   ·   "), size: 19 })]));

    return new Document({
      creator: CV.name, title: CV.name + " — CV",
      styles: { default: { document: { run: { font: "Calibri", color: "1A1D24" } } } },
      sections: [{ properties: { page: { margin: { top: 900, bottom: 900, left: 1000, right: 1000 } } }, children: kids }]
    });
  }

  function save(blob, name) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  async function run(kind, lang, toast) {
    const pt = lang === "pt", L = labels(lang);
    const say = toast || (() => {});
    try {
      if (kind === "print") { window.print(); return; }
      say(pt ? "Gerando " + kind.toUpperCase() + "…" : "Generating " + kind.toUpperCase() + "…");
      await loadAll(kind);
      if (kind === "pdf") {
        window.pdfMake.createPdf(pdfDoc(lang)).download(L.file + ".pdf");
      } else if (kind === "docx") {
        const blob = await window.docx.Packer.toBlob(docxDoc(lang));
        save(blob, L.file + ".docx");
      }
      say(pt ? "Download iniciado ✓" : "Download started ✓");
    } catch (err) {
      console.error(err);
      say(pt ? "Não deu para gerar o arquivo. Abrindo a impressão (Salvar como PDF)." : "Couldn't build the file. Opening print (Save as PDF).");
      setTimeout(() => window.print(), 900);
    }
  }

  window.CVExport = { run, pdfDoc, docxDoc };
})();
