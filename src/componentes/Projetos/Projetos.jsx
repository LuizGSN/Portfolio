import { useRef, useState } from "react";
import { FiGithub, FiExternalLink, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import {
  SecaoProjetos,
  SubtituloProjetos,
  Carrossel,
  JanelaCarrossel,
  TrilhoCarrossel,
  SlideProjeto,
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
  ControlesCarrossel,
  BotaoSeta,
  Bolinhas,
  Bolinha,
  Contador,
} from "./estilos";
import TituloSecao from "../TituloSecao";

import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiStyledcomponents,
  SiTailwindcss,
  SiReactrouter,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiDocker,
  SiVite,
  SiRender,
  SiVercel,
  SiJsonwebtokens,
} from "react-icons/si";

const Tecnologia = ({ nome }) => {
  const iconesTecnologias = {
    HTML5: <SiHtml5 />,
    CSS3: <SiCss3 />,
    JavaScript: <SiJavascript />,
    React: <SiReact />,
    "Styled Components": <SiStyledcomponents />,
    "Tailwind CSS": <SiTailwindcss />,
    "React Router": <SiReactrouter />,
    "Node.js": <SiNodedotjs />,
    Express: <SiExpress />,
    PostgreSQL: <SiPostgresql />,
    Docker: <SiDocker />,
    Vite: <SiVite />,
    Render: <SiRender />,
    Vercel: <SiVercel />,
    JWT: <SiJsonwebtokens />,
    // Recharts e Neon não têm ícone no Simple Icons: a tag sai só com o texto.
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
    titulo: "FinanceTrack | App Financeiro Minimalista Full Stack",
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
    titulo: "TaskTrack | Gerenciamento de Tarefas Full Stack",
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
  const [indice, setIndice] = useState(0);
  const toqueInicioX = useRef(null);

  const total = projetos.length;

  const irPara = (novoIndice) => {
    setIndice(((novoIndice % total) + total) % total);
  };

  const anterior = () => irPara(indice - 1);
  const proximo = () => irPara(indice + 1);

  const aoTeclar = (evento) => {
    if (evento.key === "ArrowLeft") {
      evento.preventDefault();
      anterior();
    }
    if (evento.key === "ArrowRight") {
      evento.preventDefault();
      proximo();
    }
  };

  const aoIniciarToque = (evento) => {
    toqueInicioX.current = evento.touches[0].clientX;
  };

  const aoTerminarToque = (evento) => {
    if (toqueInicioX.current === null) return;
    const distancia = evento.changedTouches[0].clientX - toqueInicioX.current;
    toqueInicioX.current = null;
    if (Math.abs(distancia) < 50) return;
    if (distancia < 0) proximo();
    else anterior();
  };

  return (
    <SecaoProjetos id="projetos">
      <TituloSecao>Meus Projetos</TituloSecao>
      <SubtituloProjetos>
        Projetos pessoais de desenvolvimento web, feitos em paralelo aos estudos
        — sem vínculo com o trabalho de suporte.
      </SubtituloProjetos>
      <Carrossel
        role="region"
        aria-roledescription="carrossel"
        aria-label="Carrossel de projetos"
        tabIndex={0}
        onKeyDown={aoTeclar}
      >
        <JanelaCarrossel
          onTouchStart={aoIniciarToque}
          onTouchEnd={aoTerminarToque}
        >
          <TrilhoCarrossel $indice={indice}>
            {projetos.map((projeto, i) => (
              <SlideProjeto
                key={projeto.id}
                $ativo={i === indice}
                aria-hidden={i !== indice}
              >
                <ProjetoCard projeto={projeto} />
              </SlideProjeto>
            ))}
          </TrilhoCarrossel>
        </JanelaCarrossel>
        <ControlesCarrossel>
          <BotaoSeta onClick={anterior} aria-label="Projeto anterior">
            <FiChevronLeft />
          </BotaoSeta>
          <Bolinhas>
            {projetos.map((projeto, i) => (
              <Bolinha
                key={projeto.id}
                $ativo={i === indice}
                onClick={() => irPara(i)}
                aria-label={`Ir para o projeto ${i + 1}: ${projeto.titulo}`}
                aria-current={i === indice}
              />
            ))}
          </Bolinhas>
          <Contador aria-live="polite">
            {indice + 1} / {total}
          </Contador>
          <BotaoSeta onClick={proximo} aria-label="Próximo projeto">
            <FiChevronRight />
          </BotaoSeta>
        </ControlesCarrossel>
      </Carrossel>
    </SecaoProjetos>
  );
}
