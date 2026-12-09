import { useRef, useState } from "react";
import { FiGithub, FiExternalLink, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaCss3 } from "react-icons/fa";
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
  CabecalhoProjeto,
  TipoProjeto,
  TituloProjeto,
  BlocosEstudo,
  BlocoEstudo,
  TituloBloco,
  TextoBloco,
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
    CSS3: <FaCss3 />,
    JavaScript: <SiJavascript />,
    React: <SiReact />,
    "React 19": <SiReact />,
    "Styled Components": <SiStyledcomponents />,
    "Tailwind CSS": <SiTailwindcss />,
    "React Router": <SiReactrouter />,
    "Node.js": <SiNodedotjs />,
    Express: <SiExpress />,
    "Express 5": <SiExpress />,
    PostgreSQL: <SiPostgresql />,
    "PostgreSQL 18": <SiPostgresql />,
    Docker: <SiDocker />,
    Vite: <SiVite />,
    Render: <SiRender />,
    Vercel: <SiVercel />,
    JWT: <SiJsonwebtokens />,
    // Recharts, Neon, Docker Compose e API DummyJSON não têm ícone no
    // Simple Icons: a tag sai só com o texto.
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
        <CabecalhoProjeto>
          <TipoProjeto>{projeto.tipo}</TipoProjeto>
          <TituloProjeto>{projeto.titulo}</TituloProjeto>
        </CabecalhoProjeto>
        <BlocosEstudo>
          <BlocoEstudo>
            <TituloBloco>O problema</TituloBloco>
            <TextoBloco>{projeto.problema}</TextoBloco>
          </BlocoEstudo>
          <BlocoEstudo>
            <TituloBloco>O que eu fiz</TituloBloco>
            <TextoBloco>{projeto.feito}</TextoBloco>
          </BlocoEstudo>
          <BlocoEstudo>
            <TituloBloco>Resultado</TituloBloco>
            <TextoBloco>{projeto.resultado}</TextoBloco>
          </BlocoEstudo>
        </BlocosEstudo>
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
    tipo: "Full Stack",
    titulo: "FinanceTrack | App Financeiro Full Stack",
    problema:
      "Controlar receitas, despesas e investimentos em planilhas soltas não dá uma visão rápida de para onde o dinheiro está indo — e qualquer erro passa despercebido.",
    feito:
      "Construí a aplicação completa, do banco à interface: API em Node.js/Express com PostgreSQL, autenticação JWT, CRUD de receitas e despesas, controle de investimentos e dashboard com gráficos no front-end em React.",
    resultado:
      "Um app financeiro full stack publicado e funcional, com tema claro/escuro e conta demo aberta — qualquer pessoa testa em segundos, sem precisar se cadastrar.",
    nota: "Conta demo: demo@financetrack.app / demo123456",
    imagem: "/imagens/FinanceTrack.png",
    tecnologias: [
      "React 19",
      "Node.js",
      "Express",
      "PostgreSQL",
      "JWT",
      "Tailwind CSS",
      "Recharts",
      "Docker",
    ],
    linkRepositorio: "https://github.com/LuizGSN/FinanceTrack",
    linkDemo: "https://financetrack-rust.vercel.app",
  },
  {
    id: 2,
    tipo: "Full Stack",
    titulo: "TaskTrack | Gerenciador de Tarefas Full Stack",
    problema:
      "Eu queria um gerenciador de tarefas direto ao ponto, com os dados persistidos de verdade em banco — não só salvos no navegador, como a maioria dos projetos de estudo.",
    feito:
      "Front-end em React 19 com Vite consumindo uma API própria em Node.js/Express 5, com PostgreSQL 18. Todo o ambiente sobe com um único comando via Docker Compose.",
    resultado:
      "Gerenciador funcional de ponta a ponta, com ambiente reproduzível: quem clona o projeto roda front, API e banco juntos, sem configurar nada na mão.",
    nota: "O servidor pode levar até ~1 minuto para acordar na primeira visita",
    imagem: "/imagens/TaskTrack.png",
    tecnologias: [
      "React 19",
      "Vite",
      "Node.js",
      "Express 5",
      "PostgreSQL 18",
      "Docker Compose",
    ],
    linkRepositorio: "https://github.com/LuizGSN/TaskTrack",
    linkDemo: "https://task-track-client.vercel.app",
  },
  {
    id: 3,
    tipo: "Frontend",
    titulo: "Keeg Store | E-commerce Front-end",
    problema:
      "A loja consumia a Fake Store API, que saiu do ar (erro 523). Como o código não tratava a falha, o catálogo renderizava vazio, em silêncio — a loja parecia quebrada sem dizer o porquê.",
    feito:
      "Migrei todas as telas — Home, produtos, detalhes, carrinho e wishlist — para a API DummyJSON, adicionei mensagem de erro quando a requisição falha e corrigi o base path do Vite, que deixava o acesso direto a uma página de produto em branco.",
    resultado:
      "Loja de volta no ar, com catálogo, detalhes, carrinho e wishlist funcionando. E se a API cair de novo, o visitante vê um aviso claro em vez de uma página vazia.",
    imagem: "/imagens/Keeg-store.png",
    tecnologias: [
      "React",
      "Styled Components",
      "React Router",
      "API DummyJSON",
    ],
    linkRepositorio: "https://github.com/LuizGSN/Keeg-store",
    linkDemo: "https://keeg-store.vercel.app",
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
        Projetos pessoais de desenvolvimento web.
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
