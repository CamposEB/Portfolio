# Campos Web

Portfólio de Rafael Campos, desenvolvido com React, TypeScript, Vite e Tailwind CSS.

Tema visual: fundo `#05070d`, destaque azul `#4d8dff` e ícones minimalistas.

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Build e publicação

O build de produção é gerado em `dist/`. Para publicar no Worker Cloudflare já existente:

```bash
npx wrangler login
npm run deploy
```

O `wrangler.jsonc` mantém o nome do Worker `portfolio`, entrega os arquivos de `dist/` e configura o fallback SPA para `index.html`. A autenticação da conta Cloudflare deve estar disponível no Wrangler.

## Conteúdo

- Perfil, links e destaques: `src/data/config.json`
- Projetos e páginas informativas: `src/data/pages.json`
- Textos em português: `src/i18n/locales/pt.json`
- Metadados e SEO: `index.html`
- Arquivos do site: `public/`

Foto de perfil: `public/perfil.png`, configurada em `src/data/config.json`.
