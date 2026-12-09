# Portfólio Pessoal — Luiz Gonzaga

**Portfólio publicado:** https://portfolio-luizgsn.vercel.app/

Portfólio pessoal de Luiz Gonzaga — Suporte Técnico na Emilio Ribas e Desenvolvedor Full Stack — com projetos, experiência, habilidades e contato. Visual escuro inspirado no [codewonders.dev](https://www.codewonders.dev/): fundo quase preto com grade sutil, tipografia em caixa alta e conteúdo direto.

## ✨ Funcionalidades
- **Tema escuro como padrão, com toggle claro/escuro:** persistência em `localStorage`, respeita `prefers-color-scheme` e carrega o tema certo antes do primeiro render (sem flash)
- **Hero estático:** título em caixa alta com efeito glitch sutil (desativado com `prefers-reduced-motion`)
- **Navegação suave:** scroll animado entre seções e highlight automático via Intersection Observer, com link para Experiência
- **Menu responsivo acessível:** `aria-label`, `aria-expanded`, fecha com `Escape` e sai da ordem de tabulação quando fechado
- **Projetos em grade:** 2 colunas com imagem, descrição, tecnologias e links sempre visíveis para a demo e o GitHub
- **Download de currículo:** botão para baixar o PDF do currículo atualizado
- **Analytics e Performance:** Vercel Analytics + Speed Insights integrados
- **SEO:** meta tags, Open Graph, JSON-LD (Person), `sitemap.xml` e `robots.txt`

## ⭐ Projetos em Destaque
- **FinanceTrack:** app financeiro minimalista fullstack com React, Node.js, Express, PostgreSQL, JWT, Tailwind CSS, Docker, dashboard financeiro, analytics, CRUD de receitas/despesas e controle de investimentos.
- **TaskTrack:** gerenciador de tarefas fullstack com React, Vite, Node.js, Express, PostgreSQL e Docker Compose.
- **Keeg Store:** loja virtual front-end com React, Styled Components e React Router.

Os projetos são pessoais, de desenvolvimento web, sem vínculo com o trabalho de suporte.

## 🛠️ Stack Tecnológica
| Frontend | Estilização | Infra/Deploy |
|---|---|---|
| React 19 | Styled Components 6 | Vercel |
| Vite 6 | | Vercel Analytics |
| React Router DOM 7 | React Icons 5 | Vite (build) |
| | | ESLint 9 |

## 📋 Pré-requisitos
- Node.js >= 20
- npm

## 🚀 Instruções de Instalação
1. **Clone o repositório:** `git clone https://github.com/LuizGSN/Portfolio.git && cd Portfolio`
2. **Instale as dependências:** `npm ci`
3. **Inicie o servidor de desenvolvimento:** `npm run dev`
4. **Acesse no navegador:** `http://localhost:5173`

## 📜 Scripts Disponíveis
| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento com hot reload |
| `npm run build` | Gera o build de produção na pasta `dist/` |
| `npm run preview` | Preview do build de produção localmente |
| `npm run lint` | Executa ESLint para verificar erros de código |
| `npm run test` | Executa os testes automatizados |

## 🌐 Deploy
- **Vercel:** repositório conectado no painel da Vercel, build command `npm run build` e output directory `dist`. Deploy automático a cada push na `main`.

## 📁 Estrutura do Projeto
```
Portfolio/
├── public/
│   ├── docs/
│   │   └── LuizGSN-CV.pdf          # Currículo para download
│   ├── imagens/                     # Imagens dos projetos e foto pessoal
│   ├── favicon-32x32.png
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   └── estilos/
│   │       ├── Tema.jsx             # Tokens de tema claro/escuro
│   │       └── EstiloGlobal.jsx     # Estilos globais (grade de fundo, brilhos)
│   ├── componentes/
│   │   ├── Cabecalho/               # Navbar com navegação e toggle de tema
│   │   ├── Hero/                    # Seção principal com título e marca d'água
│   │   ├── Sobre/                   # Informações profissionais e formação
│   │   ├── Experiencia/             # Linha do tempo profissional
│   │   ├── Habilidades/             # Hard skills, soft skills e suporte
│   │   ├── Projetos/                # Grade de projetos com links
│   │   ├── Contato/                 # CTA e botão de WhatsApp
│   │   └── Rodape/                  # Links sociais e copyright
│   │   └── TituloSecao.jsx          # Título de seção compartilhado
│   ├── paginas/
│   │   └── PaginaInicial.jsx        # Página principal que agrupa componentes
│   ├── App.jsx                      # Componente raiz com Router e ThemeProvider
│   └── main.jsx                     # Entry point da aplicação
├── package.json
├── vite.config.js
└── eslint.config.js
```

## 🔒 Boas Práticas Aplicadas
- **Acessibilidade:** `aria-label`, `aria-expanded`, foco visível, `prefers-reduced-motion` respeitado, links de demo e GitHub sempre visíveis (inclusive no celular)
- **Performance:** lazy loading em imagens, fontes com `preconnect`
- **SEO:** meta tags otimizadas, JSON-LD, sitemap e robots
- **Manutenibilidade:** tokens de tema centralizados em `Tema.jsx`, componentes modulares, ESLint configurado

## 📁 Licença
- **Licença:** MIT
- **Autor:** [Luiz Gonzaga](https://github.com/LuizGSN) — Suporte Técnico | Desenvolvedor Full Stack | Estudante de Análise e Desenvolvimento de Sistemas
