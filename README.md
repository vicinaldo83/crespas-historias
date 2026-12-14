# História do Cabelo Afro — Mestrado em História (Unicamp)

Site de apresentação da pesquisa de mestrado em História na **Unicamp** de **Silvia Regina Matos Pereira da Silva**, com foco em **História do Cabelo Afro**.

Construído com **Astro** em modo estático para hospedagem direta no **GitHub Pages**, incluindo:
- **Página inicial** com abertura fullscreen em enquadramento cinema, animação tipográfica no título, scroll snap suave no desktop e entrada lateral das fotografias na seção **Projeto**;
- **Planos de Aulas** em lista vertical com transição lateral para o artigo completo;
- **Galeria** com filtro por acervo, expansão FLIP das fotografias e visualizador nativo com zoom e arraste (pan/pinch);
- **Tela de loading** em Charcoal Blue com a letra **H** em Monoton aguardando o carregamento das imagens e fontes, conectada à cortina de transição entre páginas.

## Estrutura do projeto

```text
.
├── .github/workflows/deploy.yml   # Deploy automático para o GitHub Pages
├── astro.config.mjs               # Configuração estática + suporte a base path
├── public/
│   ├── .nojekyll                  # Evita processamento pelo Jekyll no GitHub Pages
│   └── favicon.svg
└── src/
    ├── assets/
    │   ├── home/                  # Imagens da capa e retrato da pesquisadora
    │   ├── projeto/               # Retratos laterais da seção Projeto
    │   └── galeria/               # Acervos (zumvi, luisa, amanda) otimizados no build
    ├── components/
    │   ├── Header.astro           # Cabeçalho fixo com navegação responsiva
    │   ├── Footer.astro           # Rodapé com créditos acadêmicos
    │   ├── PageLoader.astro       # Tela de loading aguardando imagens e fontes
    │   ├── ImageViewer.astro      # Visualizador fullscreen com zoom e pan
    │   ├── HomeSection.astro      # Seção Home (#home) com faixa de cinema
    │   ├── ProjetoSection.astro   # Seção Projeto (#projeto) com imagens laterais
    │   ├── SobreSection.astro     # Seção Sobre (#sobre)
    │   ├── PlanosSection.astro    # Lista vertical de Planos de Aulas
    │   └── GaleriaSection.astro   # Grade filtrável da Galeria
    ├── content/
    │   ├── galeria/               # 1 arquivo .md por foto da galeria
    │   └── planos-de-aulas/       # 1 arquivo .md por plano de aula
    ├── content.config.ts          # Esquema tipado das coleções
    ├── layouts/BaseLayout.astro   # Layout base, scroll snap e transições entre páginas
    ├── pages/
    │   ├── index.astro            # Página inicial (Home, Projeto e Sobre)
    │   ├── aulas.astro            # Página de Planos de Aulas (/aulas/)
    │   ├── aulas/[slug].astro     # Artigo expandido de cada plano (/aulas/<slug>/)
    │   ├── galeria.astro          # Página da Galeria (/galeria/)
    │   ├── galeria/[slug].astro   # Detalhe expandido de cada foto (/galeria/<slug>/)
    │   └── 404.astro              # Página 404 personalizada
    ├── styles/global.css          # Paleta (Charcoal Blue, Terracotta, Amber Flame) e tipografia
    └── utils/paths.ts             # Helper para rotas compatíveis com subdiretórios no GitHub Pages
```

## Comandos locais

```bash
npm install      # Instala as dependências
npm run dev      # Inicia o servidor local (http://localhost:4321)
npm run build    # Gera a versão estática em ./dist
npm run preview  # Pré-visualiza o build final localmente
```

## Como atualizar conteúdo e cores

- **Paleta de cores:** centralizada no topo de `src/styles/global.css` (`:root`).
- **Adicionar foto na galeria:** salve a imagem em `src/assets/galeria/` e crie um novo `.md` em `src/content/galeria/`.
- **Adicionar plano de aula:** crie um novo `.md` em `src/content/planos-de-aulas/`.

## Como publicar no GitHub Pages

1. Suba o repositório para o GitHub na branch `main`.
2. Acesse **Settings → Pages** no repositório.
3. Em **Build and deployment → Source**, selecione **GitHub Actions**.
4. A cada push na branch `main`, o workflow `.github/workflows/deploy.yml` faz o build do Astro e publica automaticamente, configurando `SITE_URL` e `BASE_PATH` sozinho.
