// ==== CONFIGURAÇÃO CENTRAL: edite aqui ====
const CONFIG = {
  whatsapp: "5521993267426", // só dígitos, com DDI e DDD
  github: "CamposEB"
};

// Campos de cada projeto:
//   nome, categoria, descricao  (obrigatórios)
//   tipo                        ("site", "catalogo", "app" ou "bot": define o filtro)
//   resumo                      (1 frase curta para o card; a descricao completa vai nos detalhes)
//   destaque: true              (card largo, em evidência; use em 1 projeto)
//   desafio, solucao            (opcionais; aparecem nos detalhes)
//   tech                        (lista de tecnologias)
//   imagem                      (print em assets/, WebP ~1280px; sem arquivo, aparece a inicial)
//   url, acao                   (link principal e texto do botão; padrão "Abrir projeto")
//   codigo                      (link do código-fonte; mostra "Ver código")
//   pedido                      (texto do botão de orçamento; padrão "Quero algo parecido")
//   formato: "app"              (a imagem não é cortada)
const PROJECTS = [
  {
    nome: "Nix",
    tipo: "app",
    destaque: true,
    categoria: "Software para Windows · Beta",
    formato: "app",
    resumo: "Gravador de partidas para coaches de esports: celular direto em qualidade total e call do Discord com uma trilha por jogador.",
    descricao: "Software para Windows que grava a partida direto do celular, em qualidade total, e a call do Discord com uma trilha de voz por jogador. No review, vídeo e vozes abrem sincronizados: dá para mutar, isolar um jogador, marcar momentos e desenhar sobre o vídeo. Também importa vídeo pronto, mesmo sem áudio, para analisar sem call.",
    desafio: "Coaches analisavam partidas com gravações de tela comprimidas e todas as vozes misturadas em um áudio só, sem conseguir isolar quem falou o quê em cada momento.",
    solucao: "Gravação direta do fluxo do celular (sem capturar a tela do PC), bot do Discord que grava cada voz em uma trilha separada com consentimento salvo localmente, e um player de review sincronizado com marcadores e anotações.",
    tech: ["Electron", "JavaScript", "Node.js", "Discord", "scrcpy", "FFmpeg"],
    imagem: "data:image/webp;base64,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",
    url: "https://camposeb.github.io/Nix-downloader/",
    acao: "Baixar o Nix",
    pedido: "Quero um software parecido"
  },
  {
    nome: "Solar Viva Viva",
    tipo: "site",
    categoria: "Site com Painel Administrativo",
    resumo: "Site para casa de festas com CMS próprio para gerenciar conteúdos, fotos, textos e temas sazonais.",
    descricao: "Site institucional para um castelo de festas em São Gonçalo. Inclui galeria dinâmica, comunicados, letreiro animado, promoções e um painel administrativo completo (CMS) para a proprietária atualizar o site sem precisar de programador.",
    desafio: "Criar uma presença online elegante que destacasse a arquitetura única (um castelo) e permitisse que a proprietária gerenciasse todo o conteúdo sozinha, sem custos mensais altos de plataformas de CMS prontas.",
    solucao: "Desenvolvimento de um site estático de alta performance na Cloudflare Pages, integrado com Workers, banco D1 e R2 para criar um CMS personalizado. Inclui troca de temas visuais (Natal, Ano Novo), galeria gerenciável e painel administrativo seguro.",
    tech: ["HTML", "CSS", "JavaScript", "Cloudflare Pages", "Cloudflare D1", "Cloudflare R2", "Cloudflare Workers"],
    imagem: "assets/solar-viva-viva.webp",
    url: "https://solarvivaviva.com.br",
    acao: "Visitar o site",
    pedido: "Quero um site com painel próprio"
  },
  {
    nome: "Destiny: baixador de vídeos e áudios",
    tipo: "app",
    categoria: "App Android",
    formato: "app",
    resumo: "App Android gratuito e de código aberto para baixar vídeos e áudios de mais de 1000 sites.",
    descricao: "Aplicativo Android gratuito e de código aberto para baixar vídeo ou só o áudio (MP3 ou M4A) de mais de 1000 sites, com o motor yt-dlp. Sem anúncios, sem conta e sem rastreamento. Use apenas para conteúdo que você tem direito de baixar.",
    desafio: "Entregar uma experiência simples (colar o link e baixar) sobre um motor poderoso, mantendo tudo privado, dentro do aparelho.",
    solucao: "Construído sobre o Seal, com visual próprio em Jetpack Compose, tema escuro, atualização dentro do app e um site de download com o APK para cada arquitetura.",
    tech: ["Kotlin", "Jetpack Compose", "yt-dlp", "Android 7.0+"],
    imagem: "assets/destiny-app.webp",
    url: "https://destiny.rafaelcamposcontato7.workers.dev/",
    acao: "Baixar o app",
    codigo: "https://github.com/CamposEB/app-downloader",
    pedido: "Quero um app parecido"
  },
  {
    nome: "Dominique Modas",
    tipo: "catalogo",
    categoria: "Catálogo para loja",
    resumo: "Catálogo de moda infantil com filtros, favoritos e pedido direto pelo WhatsApp.",
    descricao: "Vitrine digital de moda infantil no Rio de Janeiro, com atendimento e fechamento de pedido pelo WhatsApp.",
    desafio: "Vender moda infantil mantendo o atendimento próximo pelo WhatsApp, sem a complexidade de um e-commerce tradicional.",
    solucao: "Catálogo com filtros por categoria e tamanho e lista de favoritos. O cliente escolhe as peças e chama a loja com a conversa já encaminhada.",
    tech: ["HTML", "CSS", "JavaScript", "Cloudflare"],
    imagem: "assets/dominique.webp",
    url: "https://dominique.rafaelcamposcontato7.workers.dev/",
    pedido: "Quero um catálogo parecido"
  },
  {
    nome: "Página surpresa de aniversário",
    tipo: "site",
    categoria: "Demonstração",
    resumo: "Página interativa de aniversário, personalizada com nome, fotos e mensagens.",
    descricao: "Página interativa que abre com o nome da pessoa homenageada e revela a mensagem quando ela toca no selo. Eu personalizo com nome, fotos e mensagens.",
    tech: ["HTML", "CSS", "JavaScript"],
    imagem: "assets/aniversario.webp",
    url: "https://camposeb.github.io/Presente-Anivers-rio/",
    pedido: "Quero uma página surpresa"
  },
  {
    nome: "Destiny Bot",
    tipo: "bot",
    categoria: "Bot e automação",
    resumo: "Bot de WhatsApp com comandos interativos, jogos e ferramentas de administração de grupos.",
    descricao: "Bot para WhatsApp com comandos interativos, jogos, entretenimento, conteúdo de anime e ferramentas de administração de grupos.",
    tech: ["JavaScript", "Node.js"],
    imagem: "assets/destiny.webp",
    url: "https://github.com/CamposEB/Destiny-bot",
    acao: "Ver no GitHub",
    pedido: "Quero um bot parecido"
  }
];