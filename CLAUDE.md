# CLAUDE.md

Guia para quem for mexer no código deste repositório (pessoas ou agentes de IA). Como rodar e publicar está no [`README.md`](README.md); o visual está em [`DESIGN.md`](DESIGN.md).

## O projeto

Site pessoal de uma página só da Julia Bresolin (juliabresolin.com), em **português (pt-BR)**. Vite 8 + React 19 + TypeScript + Tailwind CSS 4, sem roteador, sem backend e sem funções serverless. O HTML é pré-renderizado no build e publicado como arquivos estáticos.

## Comandos

```bash
npm run dev        # desenvolvimento (renderiza no navegador, sem pré-renderização)
npm run typecheck  # tsc --noEmit
npm run build      # typecheck + build do cliente + build SSR + pré-renderização
npm run preview    # serve dist/ em http://localhost:4173
```

Não há testes automatizados nem linter. Para validar uma mudança: `npm run build` sem erros e conferir o resultado no `npm run preview` (não só no `dev`, que não passa pela pré-renderização).

## Mapa dos arquivos

| Arquivo | Papel |
|---|---|
| `index.html` | Modelo da página: `<head>` com SEO/Open Graph, o script que põe a classe `js` no `<html>` e os marcadores `<!--app-html-->` e `<!--greeting-script-->` |
| `src/main.tsx` | Entrada do navegador: `hydrateRoot` se o HTML já veio pronto, senão `createRoot` (modo dev) |
| `src/entry-server.tsx` | Entrada do build SSR: `render()` com `renderToString` e reexporta `greetingInlineScript` |
| `scripts/prerender.mjs` | Junta tudo no build: injeta o HTML renderizado, o script da saudação e os `preload` das fontes em `dist/index.html`, depois apaga `dist-ssr/` |
| `scripts/og-image.html` | Modelo da miniatura de compartilhamento (`public/og.jpg`); o passo a passo para gerar de novo está no começo do arquivo |
| `vercel.json` | Build na Vercel: framework Vite, `npm run build` e saída `dist` (o projeto lá era Next.js; sem ele o deploy falha) |
| `src/App.tsx` | A página inteira (cabeçalho, apresentação, projetos paralelos, assinatura, rodapé) e os textos longos |
| `src/content.ts` | Dados editáveis: nome, cargo, status, e-mail, links, projetos paralelos e legenda |
| `src/greeting.ts` | Saudação do dia ("Bom sábado!", "Boa segunda!") e a versão dela como script inline |
| `src/components/FigmaSelection.tsx` | Seleção estilo Figma no hover do nome, com as dimensões medidas no navegador |
| `src/components/SideProjectFan.tsx` | Os três cartões em leque de "Coisas que faço por fora", distribuídos quando entram na tela |
| `src/components/Doodles.tsx` | SVGs "feitos à mão": onda, círculo e risco sob o status |
| `src/components/Signature.tsx` | Assinatura "Julia B.", escrita traço a traço quando entra na tela (ordem e tempos em `STROKES` e `DOTS`, velocidade em `SPEED`) |
| `src/components/Icons.tsx` | Ícones de traço (seta diagonal, envelope, alto-falante ligado/desligado) |
| `src/sound.ts` | Sons de interface gerados com Web Audio (sem arquivos): hover em links e no nome, clique, e a preferência salva em `localStorage` |
| `src/components/SoundToggle.tsx` | Botão de som do cabeçalho e o aviso "desativar os sons"; também liga os listeners de som da página |
| `src/index.css` | Tokens do `@theme`, fontes e todos os estilos da página |

## Coisas fáceis de quebrar

- **Marcadores do `index.html`.** `scripts/prerender.mjs` substitui `<!--app-html-->` (e dá erro se ele sumir) e `<!--greeting-script-->`. Não remova nem renomeie.
- **Saudação e ano.** O HTML é gerado no dia do build, então o dia da semana é corrigido no navegador por um script inline antes da primeira pintura, usando os ids `g-sal` e `g-day`. Se mudar a saudação, mude `greetingFor` **e** `greetingInlineScript` em `src/greeting.ts`, mantenha os ids e o `suppressHydrationWarning` nos elementos que dependem da data (saudação e ano do rodapé).
- **Hidratação.** Tudo que o `App` renderiza precisa sair igual no Node e no navegador. Nada de `Math.random()`, `window` ou `localStorage` durante a renderização; use `useEffect` para isso.
- **Pré-carregamento das fontes.** `prerender.mjs` escolhe os arquivos por um regex sobre os nomes do `@fontsource` (`geist-latin-400`, `geist-latin-600`, `geist-mono-latin-400`). Se trocar fonte ou peso em `src/index.css`, atualize esse regex.
- **`assetsInlineLimit: 0`** no `vite.config.ts` é de propósito: fontes e imagens ficam como arquivos cacheáveis, não em base64 dentro do CSS.
- **Sons.** Ficam todos em `src/sound.ts`, ligados por listeners no `document` (não em cada componente). Um link ou botão novo já ganha som sozinho; para outro elemento ter o som de "seleção", use o seletor `SELECT_TARGET`. O `AudioContext` só pode ser criado num gesto da pessoa, então não o crie durante a renderização nem no carregamento.
- **Classe `js` e animações de entrada.** O script inline no `<head>` do `index.html` (`classList.add('js')`) esconde os cartões do leque até `SideProjectFan` pôr `.fan-dealt`. Não remova esse script nem a regra `fan-fallback` (que mostra os cartões em 3s se o JavaScript falhar). Animação de entrada nova: use `animation-fill-mode: backwards`, para as transições de hover voltarem a funcionar no fim, e inclua-a no bloco de movimento reduzido.
- **Domínio.** `https://juliabresolin.com` aparece em `index.html`, `public/robots.txt` e `public/sitemap.xml`.

## Convenções

- **Textos** em português do Brasil, tom pessoal e direto. Dados curtos (links, nomes, status) vão em `src/content.ts`; parágrafos ficam em `src/App.tsx`.
- **Estilos:** classes semânticas em `src/index.css` (`.hero`, `.fan-card`, `.live`...) usando os tokens do `@theme` (`var(--color-ink)` etc.). Utilitários do Tailwind só para layout pontual no JSX (`flex`, `items-center`...). Lembre que no Tailwind 4 os utilitários ganham das regras de componente na cascata.
- **Sem dependências externas em tempo de execução:** nada de Google Fonts por link, CDN de ícones ou scripts de terceiros. Fontes vêm do `@fontsource`, só o subconjunto latino.
- **Imagens** em `public/`, de preferência WebP/AVIF, com tamanho definido para não causar layout shift.
- **Componentes** pequenos, funções nomeadas, sem estado global. SVGs decorativos levam `aria-hidden="true"`.

## Qualidade que o site precisa manter

- Lighthouse acima de 95 em Performance, Acessibilidade, Boas práticas e SEO. Anime só `transform` e `opacity`.
- `prefers-reduced-motion`: toda transição ou animação nova entra no bloco de movimento reduzido no fim de `src/index.css`.
- Foco visível no teclado (`:focus-visible` em lilás), alvos de toque com pelo menos 40px de altura e contraste AA em todo texto.
- Responsivo em telas estreitas; o ponto de quebra atual é 600px.

