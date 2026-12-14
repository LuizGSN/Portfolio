import { useRef, useState } from "react";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import {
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
} from "react-icons/si";
import {
  SecaoProjetos,
  SubtituloProjetos,
  Trilha,
  Janela,
  BarraJanela,
  CapaProjeto,
  ImagemProjeto,
  CorpoJanela,
  DescricaoProjeto,
  TagsTecnologia,
  TagTecnologia,
  BotoesAcao,
  BotaoLink,
  Controles,
  BotaoControle,
  Pontinhos,
  Pontinho,
} from "./estilos";
import TituloSecao from "../TituloSecao";

// Carrossel enxuto de janelas (aprovado em 14/12/2026, mesmo padrão das
// Habilidades): três janelas do Sistema padronizadas — mesma estrutura,
// altura e espaçamento — deslizando no celular e lado a lado no
// computador. Sem selos, sem contadores e sem os blocos longos de case:
// capa, descrição curta, stack em chips e botões. O jogo de cores é
// sempre a mesma lógica: azul (FinanceTrack / Keeg Store) e roxo
// (TaskTrack), com os controles acompanhando o perfil do hero.
const iconesTecnologias = {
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
  // Recharts não tem ícone no Simple Icons: o chip sai só com o texto.
};

const projetos = [
  {
    id: 1,
    tom: "azul",
    titulo: "FinanceTrack",
    destaque: "Controle financeiro pessoal full stack",
    descricao:
      " — receitas, despesas, dashboard com analytics e investimentos, com login JWT e acesso demo.",
    imagem: "/imagens/FinanceTrack.png",
    tecnologias: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Tailwind CSS",
      "Recharts",
    ],
    linkRepositorio: "https://github.com/LuizGSN/FinanceTrack",
    linkDemo: "https://financetrack-rust.vercel.app",
  },
  {
    id: 2,
    tom: "roxo",
    titulo: "TaskTrack",
    destaque: "Gerenciamento de tarefas full stack",
    descricao:
      " — API REST, filtros de listagem, prioridade urgente e interface React com dark mode.",
    imagem: "/imagens/TaskTrack.png",
    tecnologias: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Docker"],
    linkRepositorio: "https://github.com/LuizGSN/TaskTrack",
    linkDemo: "https://task-track-client.vercel.app",
  },
  {
    id: 3,
    tom: "azul",
    titulo: "Keeg Store",
    destaque: "Loja virtual em React",
    descricao:
      " — catálogo de produtos, carrinho de compras, favoritos e navegação entre páginas.",
    imagem: "/imagens/Keeg-store.png",
    tecnologias: ["React", "JavaScript", "Styled Components", "React Router"],
    linkRepositorio: "https://github.com/LuizGSN/Keeg-store",
    linkDemo: "https://keeg-store.vercel.app",
  },
];

const TOTAL_JANELAS = projetos.length;

export default function Projetos() {
  const trilhaRef = useRef(null);
  const [ativa, setAtiva] = useState(0);

  const irPara = (indice) => {
    const trilha = trilhaRef.current;
    if (!trilha) return;
    const alvo = Math.max(0, Math.min(TOTAL_JANELAS - 1, indice));
    const janela = trilha.children[alvo];
    if (!janela) return;
    const semMovimento = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    trilha.scrollTo({
      left: janela.offsetLeft - trilha.offsetLeft,
      behavior: semMovimento ? "auto" : "smooth",
    });
    setAtiva(alvo);
  };

  const aoRolar = () => {
    const trilha = trilhaRef.current;
    if (!trilha || trilha.scrollWidth <= trilha.clientWidth) return;
    const passo = trilha.scrollWidth / TOTAL_JANELAS;
    const indice = Math.round(trilha.scrollLeft / passo);
    setAtiva(Math.max(0, Math.min(TOTAL_JANELAS - 1, indice)));
  };

  return (
    <SecaoProjetos id="projetos">
      <TituloSecao>Meus Projetos</TituloSecao>
      <SubtituloProjetos>
        Projetos pessoais de desenvolvimento web.
      </SubtituloProjetos>

      <Trilha ref={trilhaRef} onScroll={aoRolar}>
        {projetos.map((projeto) => (
          <Janela key={projeto.id} $tom={projeto.tom}>
            <BarraJanela $tom={projeto.tom}>
              <span aria-hidden="true">[!]</span>
              <strong>{projeto.titulo}</strong>
            </BarraJanela>
            <CapaProjeto>
              <ImagemProjeto
                src={projeto.imagem}
                alt={projeto.titulo}
                loading="lazy"
              />
            </CapaProjeto>
            <CorpoJanela>
              <DescricaoProjeto>
                <strong>{projeto.destaque}</strong>
                {projeto.descricao}
              </DescricaoProjeto>
              <TagsTecnologia>
                {projeto.tecnologias.map((tech) => (
                  <TagTecnologia key={tech} $tom={projeto.tom}>
                    {iconesTecnologias[tech]}
                    <span>{tech}</span>
                  </TagTecnologia>
                ))}
              </TagsTecnologia>
              <BotoesAcao>
                <BotaoLink
                  href={projeto.linkDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  $tom={projeto.tom}
                >
                  <FiExternalLink /> Ver projeto
                </BotaoLink>
                <BotaoLink
                  href={projeto.linkRepositorio}
                  target="_blank"
                  rel="noopener noreferrer"
                  $tom={projeto.tom}
                >
                  <FiGithub /> GitHub
                </BotaoLink>
              </BotoesAcao>
            </CorpoJanela>
          </Janela>
        ))}
      </Trilha>

      <Controles>
        <BotaoControle
          type="button"
          aria-label="Projeto anterior"
          onClick={() => irPara(ativa - 1)}
          disabled={ativa === 0}
        >
          <FaChevronLeft />
        </BotaoControle>
        <Pontinhos>
          {projetos.map((projeto, indice) => (
            <Pontinho
              key={projeto.id}
              type="button"
              aria-label={`Ir para o projeto ${projeto.titulo}`}
              aria-current={ativa === indice || undefined}
              $ativo={ativa === indice}
              onClick={() => irPara(indice)}
            />
          ))}
        </Pontinhos>
        <BotaoControle
          type="button"
          aria-label="Próximo projeto"
          onClick={() => irPara(ativa + 1)}
          disabled={ativa === TOTAL_JANELAS - 1}
        >
          <FaChevronRight />
        </BotaoControle>
      </Controles>
    </SecaoProjetos>
  );
}
