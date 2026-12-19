# DESIGN.md

As decisões de visual do site. Os valores vivem em `src/index.css`; este arquivo explica o que cada um é e por quê.

## Direção

Minimalista, escuro e pessoal: muito espaço, pouca cor e alguns traços "feitos à mão" (onda, círculo, risco, assinatura) que dão personalidade sem enfeitar demais. A paleta vem dos overlays da Twitch da Julia. Sem fotos e sem animações de fundo; o único movimento maior é a assinatura sendo escrita.

## Cores

Tokens do `@theme` em `src/index.css`:

| Token | Cor | Uso |
|---|---|---|
| `--color-bg` | `#0e0d18` | Fundo da página (também `theme-color` e favicon) |
| `--color-ink` | `#f3eef7` | Texto principal, nome, links no texto |
| `--color-muted` | `#a29dbd` | Texto secundário, links do cabeçalho e do rodapé, legenda |
| `--color-dim` | `#7d7898` | Texto apagado (espaço reservado dos cartões) e risco do "fazendo live" em repouso |
| `--color-line` | `#2a2740` | Linhas e bordas (rodapé, pílula do currículo) |
| `--color-lav` | `#a79fe0` | Contorno de foco do teclado e seleção estilo Figma no nome |
| `--color-yel` | `#ffd25a` | Destaque de interação: risco do "fazendo live" no hover, círculo do "Fale comigo", favicon |
| `--color-green` | `#7bd88f` | Status "aberta a novas oportunidades" e o risco sob ele |

Cores fora dos tokens: degradê do nome até `#b9b2da`, fundo dos cartões `#1A1830` com a cor `tint` de cada projeto (rosa `#F4B8C8`, lilás `#A79FE0`, azul-claro `#A6E6EA`).

**Fundo:** duas texturas de ruído SVG (`feTurbulence`), uma fina (grão) e uma larga (manchas de "fumaça"), mais um brilho roxo radial no topo. Tudo é estático, no próprio `background` de `.page`. Já testamos fazer a fumaça derivar devagar e uma versão em WebGL que se dispersava com o mouse (em manchas, blocos pixelados e grade de pontos), e ficamos com as manchas paradas. Por isso a intensidade máxima é 24%: acima disso o contraste cai abaixo de 4,5:1.

## Tipografia

Geist e Geist Mono, hospedadas pelo `@fontsource` (só latino).

| Elemento | Estilo |
|---|---|
| Nome ("Eu sou a Julia Bresolin") | Geist 600, 48px / 1.05, letter-spacing -1.2px, degradê e sombra leve (38px no celular) |
| Cargo e status | Geist 400, 16px / 24px |
| Parágrafos | Geist 400, 16px / 26px (tamanho padrão do texto, igual no celular) |
| Legenda dos projetos | Geist 400, 16px / 24px |
| Rodapé (links) | Geist 400, 15px |
| Saudação, cabeçalho, títulos de seção | Geist Mono 400, 14px / 20px |
| Copyright | Geist Mono 400, 15px |

Palavras de destaque no texto (`.em`) usam peso 500 na cor principal, sem fundo.

## Layout

Coluna centralizada de até 748px com 24px de margem lateral. De cima para baixo:

1. **Cabeçalho:** `@juliabresolin` (GitHub) à esquerda e a pílula "currículo ↗" à direita.
2. **Apresentação:** saudação do dia com a onda por cima, nome, cargo com o status em verde sublinhado por um risco feito à mão (mesmo traço do círculo, passando um pouco do fim da palavra), e dois parágrafos. No segundo, "fazendo live" (link da Twitch) leva o mesmo risco, discreto e amarelo no hover, e o parágrafo termina em "Fale comigo", sozinho na última linha e circulado em amarelo.
3. **Coisas que faço por fora:** título em mono, três cartões 16:10 em leque (inclinados -5°, 1° e 5°; o do meio fica na frente). No hover o leque abre.
4. **Assinatura** "Julia B." em SVG, escrita traço a traço quando entra na tela.
5. **Rodapé:** ano e nome à esquerda; LinkedIn, GitHub, Twitch, X e "Me mande um e-mail" à direita.

Abaixo de 600px: menos espaço no topo, nome menor e cartões mais largos e baixos.

## Seleção estilo Figma no nome

Ao passar o mouse em "Julia Bresolin", o nome aparece como uma camada de texto selecionada no Figma: contorno de 1.5px em `--color-lav`, quadradinhos de 7px em `--color-ink` nos cantos e, acima do nome, a etiqueta com as dimensões reais (medidas no navegador, por exemplo `296 × 50`), em lilás com texto em `--color-bg`.

- Lilás em vez do azul do Figma, para ficar dentro da paleta. O formato (contorno, alças e etiqueta) já basta para lembrar o Figma.
- A etiqueta fica acima porque abaixo do nome só há 16px até a linha do cargo; acima há 19px, e ela fica centralizada, longe da saudação.
- Só em telas com mouse e acima de 600px. No toque o hover ficaria "grudado", e no celular o nome pode quebrar linha.
- Aparece com transição de 0,15s (sem transição para movimento reduzido) e é invisível para leitores de tela.

## Cursor

Seta pequena e fina em SVG (13 × 18 px, menor que a do sistema), com contorno fino na cor do fundo para não sumir sobre áreas claras:

- **Geral:** preenchida em `--color-ink`. Vale também sobre o texto (não vira o "I" de seleção), para manter o visual limpo.
- **Clicáveis** (links, botões): a mesma seta branca, no lugar da mãozinha. Ela fica numa variável (`--cursor`) para não repetir o SVG.

Feito só com `cursor: url(...)` em `src/index.css`, sem JavaScript, então não custa nada na performance. Em telas de toque não aparece e, se a imagem falhar, o navegador usa o cursor padrão.

## Movimento e acessibilidade

- Transições curtas: abertura do leque (0,35s), cor do risco do "fazendo live" (0,2s) e seleção do nome (0,15s). A única animação mais longa é a escrita da assinatura (veja abaixo). Com `prefers-reduced-motion` tudo isso é desligado.
- Foco visível em lilás e alvos clicáveis com pelo menos 40px de altura.
- Contraste sobre o fundo: texto principal 16,9:1, secundário 7,4:1, apagado 4,6:1. Exceção: o nome no cartão sem imagem (`--color-dim` sobre o fundo do cartão) fica em 4,4:1, logo abaixo do AA (4,5:1). Some quando os cartões ganharem capas; se não, clareie `--color-dim`.
- Rabiscos decorativos ficam escondidos dos leitores de tela; a assinatura tem `aria-label`.

## Animação da assinatura

Quando a assinatura entra na tela, ela é escrita na ordem de quem escreve à mão: o J, "ulia", o pingo do i, o B e o ponto. Leva uns 2,5s no total (constante `SPEED` em `Signature.tsx`), com pequenas pausas entre os traços, como a caneta sendo levantada.

- Cada traço é desenhado com `stroke-dashoffset` (só CSS, sem biblioteca); os pontos aparecem com um leve crescimento.
- Roda uma vez só, ao aparecer na tela, não ao carregar a página (ela fica no fim).
- Sem JavaScript ou com movimento reduzido, a assinatura aparece pronta, sem animação.
