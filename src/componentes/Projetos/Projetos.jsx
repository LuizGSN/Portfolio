import { FiGithub, FiExternalLink, FiKey } from "react-icons/fi";
import {
  SecaoProjetos,
  SubtituloProjetos,
  GradeProjetos,
  CartaoProjeto,
  ImagemContainer,
  ImagemProjeto,
  InfoProjeto,
  TituloProjeto,
  DescricaoProjeto,
  NotaProjeto,
  TagsTecnologia,
  TagTecnologia,
  BotoesAcao,
  BotaoLink,
} from "./estilos";
import TituloSecao from "../TituloSecao";

import {
  DiReact,
  DiNodejs,
  DiHtml5,
  DiCss3,
  DiJavascript1,
} from "react-icons/di";
import {
  SiStyledcomponents,
  SiTailwindcss,
  SiReactrouter,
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
    React: <DiReact />,
    "Styled Components": <SiStyledcomponents />,
    "Tailwind CSS": <SiTailwindcss />,
    "React Router": <SiReactrouter />,
    "Node.js": <DiNodejs />,
    Express: <SiExpress />,
    PostgreSQL: <SiPostgresql />,
    Docker: <SiDocker />,
    Vite: <SiVite />,
    Render: <SiRender />,
    Vercel: <SiVercel />,
    JWT: <FiKey />,
  };

  return (
    <TagTecnologia>
      {iconesTecnologias[nome]}
      <span>{nome}</span>
    </TagTecnologia>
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
      </ImagemContainer>
      <InfoProjeto>
        <TituloProjeto>{projeto.titulo}</TituloProjeto>
        <DescricaoProjeto>{projeto.descricao}</DescricaoProjeto>
        {projeto.nota && <NotaProjeto>{projeto.nota}</NotaProjeto>}
        <TagsTecnologia>
          {projeto.tecnologias.map((tech) => (
            <Tecnologia key={tech} nome={tech} />
          ))}
        </TagsTecnologia>
        <BotoesAcao>
          {projeto.linkDemo && (
            <BotaoLink
              href={projeto.linkDemo}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiExternalLink /> Projeto
            </BotaoLink>
          )}
          {projeto.linkRepositorio && (
            <BotaoLink
              href={projeto.linkRepositorio}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiGithub /> GitHub
            </BotaoLink>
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
    imagem: "/imagens/Keeg-store.png",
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
  return (
    <SecaoProjetos id="projetos">
      <TituloSecao>Meus Projetos</TituloSecao>
      <SubtituloProjetos>
        Projetos pessoais de desenvolvimento web, feitos em paralelo aos estudos
        — sem vínculo com o trabalho de suporte.
      </SubtituloProjetos>
      <GradeProjetos>
        {projetos.map((projeto) => (
          <ProjetoCard key={projeto.id} projeto={projeto} />
        ))}
      </GradeProjetos>
    </SecaoProjetos>
  );
}
