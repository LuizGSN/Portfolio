import React, { useState } from "react";
import { FiChevronLeft, FiChevronRight, FiGithub, FiExternalLink, FiKey } from "react-icons/fi";
import {
  SecaoProjetos,
  TituloSecao,
  CarrosselContainer,
  CarrosselViewport,
  CarrosselTrilha,
  SlideProjeto,
  ControleCarrossel,
  IndicadoresCarrossel,
  IndicadorCarrossel,
  ContadorCarrossel,
  CartaoProjeto,
  ImagemContainer,
  ImagemProjeto,
  InfoProjeto,
  TituloProjeto,
  DescricaoProjeto,
  IconesTecnologia,
  IconeTecnologia,
  OverlayImagem,
  BotoesAcao,
  BotaoRepositorio,
} from "./estilos";

import {
  DiReact,
  DiNodejs,
  DiMongodb,
  DiHtml5,
  DiCss3,
  DiJavascript1,
  DiGit,
  DiGithubBadge,
  DiFirebase,
  DiSass,
} from "react-icons/di";
import {
  SiTypescript,
  SiNextdotjs,
  SiStyledcomponents,
  SiRedux,
  SiFramer,
  SiSqlite,
  SiAxios,
  SiReactrouter,
  SiTailwindcss,
  SiPostgresql,
  SiExpress,
  SiDocker,
  SiVite,
  SiRender,
  SiVercel,
} from "react-icons/si";

const Tecnologia = ({ nome }) => {
  const iconesTecnologias = {
    HTML5: <DiHtml5 />,
    CSS3: <DiCss3 />,
    JavaScript: <DiJavascript1 />,
    TypeScript: <SiTypescript />,
    React: <DiReact />,
    "React Native": <DiReact />,
    "Next.js": <SiNextdotjs />,
    "Styled Components": <SiStyledcomponents />,
    Sass: <DiSass />,
    "Tailwind CSS": <SiTailwindcss />,
    "React Router": <SiReactrouter />,
    Redux: <SiRedux />,
    "Framer Motion": <SiFramer />,
    "Node.js": <DiNodejs />,
    Express: <SiExpress />,
    MongoDB: <DiMongodb />,
    PostgreSQL: <SiPostgresql />,
    SQLite: <SiSqlite />,
    Axios: <SiAxios />,
    Docker: <SiDocker />,
    Git: <DiGit />,
    GitHub: <DiGithubBadge />,
    Firebase: <DiFirebase />,
    Vite: <SiVite />,
    Render: <SiRender />,
    Vercel: <SiVercel />,
    JWT: <FiKey />,
  };

  const icone = iconesTecnologias[nome];

  return (
    <IconeTecnologia>
      {icone || <span>{nome}</span>}
      {icone && <span className="tooltip">{nome}</span>}
    </IconeTecnologia>
  );
};

const ProjetoCard = ({ projeto }) => {
  return (
    <CartaoProjeto>
      <ImagemContainer>
        <ImagemProjeto
          src={projeto.imagem}
          alt={projeto.titulo}
          loading="lazy"
        />
        <OverlayImagem />
        {projeto.linkRepositorio && (
          <BotaoRepositorio
            href={projeto.linkRepositorio}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiGithub /> GitHub
          </BotaoRepositorio>
        )}
      </ImagemContainer>
      <InfoProjeto>
        <TituloProjeto>{projeto.titulo}</TituloProjeto>
        <DescricaoProjeto>{projeto.descricao}</DescricaoProjeto>
        {projeto.nota && <DescricaoProjeto>{projeto.nota}</DescricaoProjeto>}
        <IconesTecnologia>
          {projeto.tecnologias.map((tech) => (
            <Tecnologia key={tech} nome={tech} />
          ))}
        </IconesTecnologia>
        <BotoesAcao>
          {projeto.linkDemo && (
            <a
              href={projeto.linkDemo}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiExternalLink /> Projeto
            </a>
          )}
        </BotoesAcao>
      </InfoProjeto>
    </CartaoProjeto>
  );
};

const projetos = [
  {
    id: 1,
    titulo: "FinanceTrack | App Financeiro Minimalista Fullstack",
    descricao:
      "Aplicação fullstack para controle financeiro pessoal, com interface minimalista em tema claro/escuro, autenticação JWT, CRUD de receitas e despesas, dashboard, analytics, controle de investimentos e acesso demo disponível no login.",
    nota: "Conta demo: demo@financetrack.app / demo123456",
    imagem: "/imagens/FinanceTrack.png",
    tecnologias: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
      "JWT",
      "Express",
      "Recharts",
      "Docker",
    ],
    linkRepositorio: "https://github.com/LuizGSN/FinanceTrack",
    linkDemo: "https://financetrack-rust.vercel.app",
  },
  {
    id: 2,
    titulo: "Keeg Store | Loja Virtual com React e Styled Components",
    descricao:
      "Keeg Store é uma aplicação e-commerce construída com React e estilizada com Styled Components. Conta com carrossel de produtos, sistema de favoritos (wishlist), carrinho de compras e navegação entre páginas com React Router, oferecendo uma experiência fluida e interativa.",
    imagem: "/imagens/Keeg-Store.png",
    tecnologias: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Styled Components",
      "React Router",
    ],
    linkRepositorio: "https://github.com/LuizGSN/Keeg-store",
    linkDemo: "https://keeg-store.vercel.app",
  },
  {
    id: 3,
    titulo: "TaskTrack | Gerenciamento de Tarefas Fullstack",
    descricao:
      "Aplicação fullstack de gerenciamento de tarefas com API REST, filtros de listagem, prioridade urgente, persistência em PostgreSQL via Neon e interface React com dark mode. Backend publicado no Render e frontend publicado na Vercel.",
    nota: "O servidor pode levar até ~1 minuto para acordar na primeira visita",
    imagem: "/imagens/TaskTrack.png",
    tecnologias: [
      "Vite",
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Neon",
      "Render",
      "Vercel",
    ],
    linkRepositorio: "https://github.com/LuizGSN/TaskTrack",
    linkDemo: "https://task-track-client.vercel.app",
  },
];

export default function Projetos() {
  const [indiceAtual, setIndiceAtual] = useState(0);

  const proximoProjeto = () => {
    setIndiceAtual((indiceAtual + 1) % projetos.length);
  };

  const projetoAnterior = () => {
    setIndiceAtual((indiceAtual - 1 + projetos.length) % projetos.length);
  };

  const projetosVisiveis = Array.from(
    { length: Math.min(3, projetos.length) },
    (_, offset) => projetos[(indiceAtual + offset) % projetos.length]
  );

  return (
    <SecaoProjetos id="projetos">
      <TituloSecao>Meus Projetos</TituloSecao>
      <CarrosselContainer>
        <ControleCarrossel
          onClick={projetoAnterior}
          aria-label="Projeto anterior"
        >
          <FiChevronLeft />
        </ControleCarrossel>
        <CarrosselViewport>
          <CarrosselTrilha>
            {projetosVisiveis.map((projeto) => (
              <SlideProjeto key={projeto.id}>
                <ProjetoCard projeto={projeto} />
              </SlideProjeto>
            ))}
          </CarrosselTrilha>
        </CarrosselViewport>
        <ControleCarrossel
          onClick={proximoProjeto}
          aria-label="Próximo projeto"
        >
          <FiChevronRight />
        </ControleCarrossel>
      </CarrosselContainer>
      <IndicadoresCarrossel>
        {projetos.map((_, indice) => (
          <IndicadorCarrossel
            key={indice}
            ativo={indice === indiceAtual}
            onClick={() => setIndiceAtual(indice)}
            aria-label={`Ir para o projeto ${indice + 1}`}
          />
        ))}
      </IndicadoresCarrossel>
      <ContadorCarrossel>
        {String(indiceAtual + 1).padStart(2, "0")} /{" "}
        {String(projetos.length).padStart(2, "0")}
      </ContadorCarrossel>
    </SecaoProjetos>
  );
}
