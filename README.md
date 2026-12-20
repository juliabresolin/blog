# juliabresolin.com

Site pessoal da Julia Bresolin. Uma página só, feita com **Vite + React + TypeScript + Tailwind CSS 4**.
O HTML é gerado no build (pré-renderizado), então o site funciona como arquivos estáticos e aparece completo mesmo antes do JavaScript carregar.

## Rodando

Precisa de Node 20.19+ ou 22.12+ (exigência do Vite 8).

```bash
npm install
npm run dev        # servidor local com recarregamento automático
npm run build      # gera a pasta dist/ pronta para publicar
npm run preview    # serve a dist/ localmente para conferir o build
npm run typecheck  # só verifica os tipos
```

## Onde editar

| O quê | Arquivo |
|---|---|
| Nome, cargo, status, e-mail, links das redes | `src/content.ts` |
| Projetos de "Coisas que faço por fora" e a legenda | `src/content.ts` (`sideProjects`, `sideCaption`) |
| Textos da apresentação | `src/App.tsx` |
| Cores, fontes, espaçamentos, fundo granulado | `src/index.css` |
| Rabiscos (onda, círculo, risco) | `src/components/Doodles.tsx` |
| Assinatura "Julia B." e a animação de escrita | `src/components/Signature.tsx` e `.sig-*` em `src/index.css` |
| Seleção estilo Figma no nome | `src/components/FigmaSelection.tsx` e `.figma-*` em `src/index.css` |
| Sons (cliques ao passar o mouse e clicar) e o botão de som | `src/sound.ts` e `src/components/SoundToggle.tsx` |
| Título, descrição e imagem de compartilhamento | `index.html` |

Decisões de visual (cores, tipografia, rabiscos, leque de cartões) estão em [`DESIGN.md`](DESIGN.md). Convenções de código e o que não quebrar estão em [`CLAUDE.md`](CLAUDE.md).

A saudação ("Bom sábado!", "Boa segunda!") é calculada no navegador de quem visita, então sempre mostra o dia certo.

## Imagens e currículo

Tudo que fica em `public/` é publicado na raiz do site:

- **Currículo:** `public/curriculo.pdf` (o botão "currículo" aponta para ele). Para atualizar, substitua o arquivo mantendo o nome.
- **Capas dos projetos:** coloque as imagens em `public/projetos/` (de preferência `.webp`, proporção 16:10, 800×500, qualidade ~80; o cartão aparece com uns 330×206 px, então 800×500 fica nítido em telas de alta densidade) e preencha o campo `image` do projeto em `src/content.ts`, por exemplo `image: '/projetos/arkanis.webp'`. Sem imagem, o cartão mostra o nome do projeto.
- **Imagem de compartilhamento:** `public/og.jpg` (1200×630), gerada a partir de `scripts/og-image.html` (o passo a passo está no começo desse arquivo). Ao trocá-la, aumente o `?v=` do `og:image` e do `twitter:image` no `index.html`, senão as redes continuam mostrando a antiga.
- **Favicon:** `public/favicon.svg` e `public/apple-touch-icon.png` (180×180, para a tela inicial do iPhone).

## Publicando

Qualquer hospedagem estática serve. Em todas: comando de build `npm run build`, pasta de saída `dist`.

- **Vercel:** o `vercel.json` na raiz fixa o framework (Vite), o build e a pasta `dist`, e vale mais que o que estiver no painel. Isso importa porque o projeto na Vercel vinha da versão antiga em Next.js: sem esse arquivo, o build falha com `NEXT_NO_VERSION`.
- **Netlify:** "Add new site" → importe o repositório → build `npm run build`, publish `dist`.
- **Cloudflare Pages:** framework "Vite" (ou nenhum) → build `npm run build`, saída `dist`.

Depois aponte o domínio `juliabresolin.com` nas configurações de domínio da hospedagem.

Se o domínio for outro, troque `https://juliabresolin.com` em `index.html`, `public/robots.txt` e `public/sitemap.xml`.

## Como o build funciona

1. `tsc --noEmit` verifica os tipos.
2. `vite build` gera o JavaScript e o CSS do navegador em `dist/`.
3. `vite build --ssr` gera uma versão do app que roda no Node.
4. `scripts/prerender.mjs` usa essa versão para escrever o HTML da página dentro de `dist/index.html`, adiciona o pré-carregamento das fontes e apaga a pasta temporária.

No navegador, o React só "hidrata" esse HTML (liga os eventos), sem redesenhar a página.
