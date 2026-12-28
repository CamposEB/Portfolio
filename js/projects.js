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
    imagem: "https://camposeb.github.io/Nix-downloader/assets/og-nix.jpg",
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
    imagem: "assetshttps://solarvivaviva.com.br/assets/fachada-castelo.webp",
    url: "https://solarvivaviva.com.br",
    acao: "Visitar o site",
    pedido: "Quero um site com painel próprio"
  },
  {
    nome: "Espaço Branco Eventos",
    tipo: "site",
    categoria: "Site para espaço de eventos",
    resumo: "Site em domínio próprio para espaço de eventos em Itaipuaçu, com galeria, mapa e orçamento pelo WhatsApp.",
    descricao: "Site para o Espaço Branco, em Itaipuaçu, Maricá–RJ, publicado no domínio próprio espacobrancoeventos.com.br. Seções para casamentos, 15 anos, aniversários e confraternizações com fotos reais do espaço, galeria organizada, localização no mapa e formulário de orçamento que chega direto no WhatsApp.",
    desafio: "O espaço só era encontrado pelo Instagram, sem site nem domínio próprio para passar confiança e aparecer nas buscas do Google.",
    solucao: "Site rápido hospedado na Cloudflare, com domínio próprio, SEO, ficha do Google trabalhada e botão de WhatsApp em destaque no celular.",
    tech: ["HTML", "CSS", "JavaScript", "Cloudflare Pages", "SEO"],
    imagem: "https://espacobrancoeventos.com.br/assets/og-capa.jpg",
    url: "https://espacobrancoeventos.com.br/",
    acao: "Visitar o site",
    pedido: "Quero um site parecido"
  },
  {
    nome: "Sítio da Paz Itaguaí",
    tipo: "site",
    categoria: "Site para retiros de igrejas",
    resumo: "Site em domínio próprio para retiros, encontros e congressos de igrejas em Itaguaí, com pacotes, galeria e orçamento pelo WhatsApp.",
    descricao: "Site para o Sítio da Paz, em Itaguaí–RJ, espaço de retiros, encontros, congressos e acampamentos para igrejas, publicado no domínio próprio sitiodapazitaguai.com.br. Apresenta estrutura, dormitórios, suítes pastorais, pacotes de 1 dia e final de semana, galeria com fotos reais e orçamento direto pelo WhatsApp.",
    desafio: "O sítio recebia pedidos só pelo Instagram, sem uma página completa para as igrejas conhecerem estrutura, pacotes e capacidade antes de chamar.",
    solucao: "Site rápido na Cloudflare com domínio próprio, pacotes detalhados, galeria organizada, localização no mapa, SEO e botão de WhatsApp em destaque no celular.",
    tech: ["HTML", "CSS", "JavaScript", "Cloudflare Pages", "SEO"],
    imagem: "https://sitiodapazitaguai.com.br/img/og-capa.jpg",
    url: "https://sitiodapazitaguai.com.br/",
    acao: "Visitar o site",
    pedido: "Quero um site parecido"
  },
  {
    nome: "Beach 53 Eventos",
    tipo: "site",
    categoria: "Site para espaço de eventos",
    resumo: "Site em domínio próprio para espaço de eventos em Itaipuaçu, com galeria, mapa e orçamento pelo WhatsApp.",
    descricao: "Site para o Beach 53 Eventos, em Itaipuaçu, Maricá–RJ, publicado no domínio próprio beach53eventos.com.br. Apresenta salão coberto para até 80 pessoas, piscina, área kids, galeria com fotos reais, aluguel de equipamentos, localização no mapa e orçamento direto pelo WhatsApp.",
    desafio: "O espaço dependia só do Instagram e do Google, sem site nem domínio próprio para apresentar estrutura, fotos e localização.",
    solucao: "Site rápido na Cloudflare com domínio próprio, galeria organizada, localização precisa no mapa, SEO e botão de WhatsApp em destaque no celular.",
    tech: ["HTML", "CSS", "JavaScript", "Cloudflare Pages", "SEO"],
    imagem: "https://beach53eventos.com.br/og-capa.jpg",
    url: "https://beach53eventos.com.br/",
    acao: "Visitar o site",
    pedido: "Quero um site parecido"
  },
  {
    nome: "Guia Leonida BR",
    tipo: "site",
    categoria: "Portal de conteúdo · GTA VI",
    resumo: "Portal de informações do GTA VI: dicas, códigos interativos, finais, 100% com progresso salvo e curiosidades, em português e inglês.",
    descricao: "Portal de informações do GTA VI em português e inglês: dicas, códigos com busca e filtro, os 8 finais, checklist de 100% com progresso salvo no navegador, curiosidades, capturas e enciclopédia. Site rápido, feito à mão, com SEO trabalhado para aparecer nas buscas do Google.",
    desafio: "Organizar um volume grande de informações do jogo em um site leve, fácil de navegar no celular e que o Google consiga encontrar.",
    solucao: "Páginas estáticas rápidas com busca global, códigos filtráveis, progresso do 100% salvo localmente e versão completa em inglês com seletor de idioma.",
    tech: ["HTML", "CSS", "JavaScript", "SEO", "Cloudflare"],
    imagem: "assets/guialeonida.webp",
    url: "https://guialeonida.com.br/",
    acao: "Visitar o site",
    pedido: "Quero um portal parecido"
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