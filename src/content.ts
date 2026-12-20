// Tudo o que aparece escrito no site fica aqui, para editar sem mexer nos componentes.

export const site = {
  name: 'Julia Bresolin',
  handle: '@juliabresolin',
  role: 'Engenheira de Software',
  status: 'aberta a novas oportunidades',
  email: 'juliabresolincontato@gmail.com',
  // PDF em public/curriculo.pdf: para atualizar, troque o arquivo mantendo o nome
  resumeUrl: '/curriculo.pdf',
}

export const links = {
  linkedin: 'https://www.linkedin.com/in/julia-bresolin',
  github: 'https://github.com/juliabresolin',
  twitch: 'https://twitch.tv/xuliiia',
  x: 'https://x.com/omgitsxulia',
  arkanis: 'https://bibliotecaarkanis.com.br',
}

export type SideProject = {
  name: string
  href?: string
  // Imagem em public/projetos/ (ex.: '/projetos/arkanis.webp'). Sem imagem, aparece um espaço reservado.
  image?: string
  tint: string
}

// Ordem dos cartões no leque: esquerda, centro (na frente) e direita.
export const sideProjects: SideProject[] = [
  {
    name: 'Overlays da Twitch',
    href: 'https://www.behance.net/gallery/260216531/Xulia-Twitch-ID',
    tint: '#F4B8C8',
    image: '/projetos/overlays.webp',
  },
  { name: 'Biblioteca Arkanis', href: links.arkanis, tint: '#A79FE0', image: '/projetos/arkanis.webp' },
  {
    name: 'upload.ai',
    href: 'https://github.com/juliabresolin/upload-ai',
    tint: '#A6E6EA',
    image: '/projetos/upload-ai.webp',
  },
]

export const sideCaption = 'Projetos fan-made, overlays e outros experimentos.'
