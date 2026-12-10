# caioks.github.io

Portfolio e currículo interativo de Caio Kellermann Sabino.

- **Conteúdo:** tudo vem de `assets/js/data.js` (PT e EN). O site, o PDF, o DOCX e o chatbot leem desse arquivo, então basta editar ali.
- **Tema claro/escuro e idioma:** botões no topo; a escolha fica salva no navegador.
- **Exportar:** botão "Currículo" → PDF (pdfmake, texto selecionável), DOCX (docx) ou Imprimir (layout A4). As bibliotecas são baixadas do jsDelivr só no clique.
- **Visual:** escala e base em `assets/css/tokens.css` e `base.css`, layout em `style.css`, e o tema (paleta Âmbar com Hanken Grotesk e IBM Plex Mono, claro e escuro) em `theme.css`, que sobrescreve os tokens. O modo claro é o padrão.
- **Sem JavaScript:** o conteúdo em português é pré-renderizado no `index.html`. Depois de editar `data.js` ou `render.js`, rode `node tools/prerender.mjs`.
- **Chatbot:** `assets/js/chat.js`, responde localmente a partir do currículo, sem servidor nem chave de API.

Rodar localmente:

```
python -m http.server 5500
```
