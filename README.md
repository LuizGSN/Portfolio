# Portfólio — LuizGSN

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react) ![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite) ![Styled Components](https://img.shields.io/badge/Styled-Components-DB7093?style=for-the-badge&logo=styled-components) ![Vercel](https://img.shields.io/badge/Vercel-Deploy-000000?style=for-the-badge&logo=vercel)

Portfólio pessoal de **LuizGSN** — Suporte Técnico e Desenvolvimento Full Stack — com projetos, experiência, habilidades e contato. Identidade visual **Janela do Sistema** (preto profundo + azul luminoso) e versão **bilíngue PT | EN**, com detecção do idioma do navegador na primeira visita e escolha salva.

**Site publicado:** https://portfolio-luizgsn.vercel.app

![Portfólio LuizGSN — identidade Janela do Sistema](docs/images/portfolio.png)

## ✨ Funcionalidades
- **Tema escuro como padrão, com toggle claro/escuro:** persistência em `localStorage`, respeita `prefers-color-scheme` e carrega o tema certo antes do primeiro render (sem flash)
- **Hero estático:** título em caixa alta com efeito glitch sutil (desativado com `prefers-reduced-motion`)
- **Navegação suave:** scroll animado entre seções e highlight automático via Intersection Observer, com link para Experiência
- **Menu responsivo acessível:** `aria-label`, `aria-expanded`, fecha com `Escape` e sai da ordem de tabulação quando fechado
- **Projetos em grade:** 2 colunas com imagem, descrição, tecnologias e links sempre visíveis para a demo e o GitHub
- **Bilíngue PT | EN:** alternância de idioma no cabeçalho, com detecção do idioma do navegador na primeira visita e escolha salva\n- **Download de currículo:** botão baixa o PDF no idioma da página (PT ou EN)
- **Analytics e Performance:** Vercel Analytics + Speed Insights integrados
- **SEO:** meta tags, Open Graph, JSON-LD (Person), `sitemap.xml` e `robots.txt`

## ⭐ Projetos em destaque
- **FinanceTrack:** app financeiro minimalista fullstack com React, Node.js, Express, PostgreSQL, JWT, Tailwind CSS, Docker, dashboard financeiro, analytics, CRUD de receitas/despesas e controle de investimentos.
- **TaskTrack:** gerenciador de tarefas fullstack com React, Vite, Node.js, Express, PostgreSQL e Docker Compose.
- **Keeg Store:** loja virtual front-end com React, Styled Components e React Router.

Os projetos são pessoais, de desenvolvimento web, sem vínculo com o trabalho de suporte.

## 🛠️ Tecnologias
| Frontend | Estilização | Infra/Deploy |
|---|---|---|
| React 19 | Styled Components 6 | Vercel |
| Vite 6 | | Vercel Analytics |
| React Router DOM 7 | React Icons 5 | Vite (build) |
| | | ESLint 9 |

## 🖥️ Demonstração

Acesse o site publicado: https://portfolio-luizgsn.vercel.app

## 🚀 Como rodar

### Pré-requisitos

- Node.js >= 20
- npm
### Instalação

1. **Clone o repositório:** `git clone https://github.com/LuizGSN/Portfolio.git && cd Portfolio`
2. **Instale as dependências:** `npm ci`
3. **Inicie o servidor de desenvolvimento:** `npm run dev`
4. **Acesse no navegador:** `http://localhost:5173`
### Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento com hot reload |
| `npm run build` | Gera o build de produção na pasta `dist/` |
| `npm run preview` | Preview do build de produção localmente |
| `npm run lint` | Executa ESLint para verificar erros de código |
| `npm run test` | Executa os testes automatizados |
## 📁 Estrutura do projeto
```
Portfolio/
├── public/
│   ├── docs/
│   │   └── LuizGSN-CV.pdf / LuizGSN-CV-EN.pdf  # Currículos PT/EN para download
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

## 🧪 Testes

```bash
npm run lint
npm run test
npm run build
```

## 🔒 Segurança e boas práticas
- **Acessibilidade:** `aria-label`, `aria-expanded`, foco visível, `prefers-reduced-motion` respeitado, links de demo e GitHub sempre visíveis (inclusive no celular)
- **Performance:** lazy loading em imagens, fontes com `preconnect`
- **SEO:** meta tags otimizadas, JSON-LD, sitemap e robots
- **Manutenibilidade:** tokens de tema centralizados em `Tema.jsx`, componentes modulares, ESLint configurado

## 🌐 Deploy
- **Vercel:** repositório conectado no painel da Vercel, build command `npm run build` e output directory `dist`. Deploy automático a cada push na `main`.

## 📝 Licença

- **Licença:** MIT

## 👨‍💻 Autor

Desenvolvido por **LuizGSN** — Suporte Técnico & Desenvolvimento Full Stack.

[Portfólio](https://portfolio-luizgsn.vercel.app) · [GitHub](https://github.com/LuizGSN) · [LinkedIn](https://www.linkedin.com/in/luizgsn/)
