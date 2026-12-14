import { useEffect, useRef, useState } from "react";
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

// Carrossel coverflow (aprovado em 14/12/2026, mesmo padrão das
// Habilidades): três janelas do Sistema padronizadas — mesma
// estrutura, altura e espaçamento. A central fica maior e em
// destaque; as das pontas, menores, apagadas e atrás, no celular e
// no computador. Gira por deslize/arrasto, toque no card lateral,
// setas e pontinhos, em ciclo. Sem selos, sem contadores e sem os
// blocos longos de case: capa, descrição curta, stack em chips e
// botões, clicáveis só no card central. O jogo de cores é sempre a
// mesma lógica: azul (FinanceTrack / Keeg Store) e roxo (TaskTrack),
// com os controles acompanhando o perfil do hero.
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
  const [ativa, setAtiva] = useState(0);
  const arrastoRef = useRef(null);
  // Trava de giro: cliques repetidos nas setas reiniciavam a
  // transição no meio e o WebKit perdia a posição dos cards
  // (fantasmas no vídeo de 14/12/2026). Um giro por vez, até a
  // transição de 0,45s terminar.
  const girandoRef = useRef(false);
  const travaRef = useRef(null);
  useEffect(() => () => clearTimeout(travaRef.current), []);
  const arrastouRef = useRef(false);

  // Coverflow em ciclo: girar passa do último para o primeiro e
  // vice-versa. A posição de cada janela é -1 (ponta esquerda),
  // 0 (centro, maior) ou 1 (ponta direita).
  const irPara = (indice) => {
    if (girandoRef.current) return;
    const destino =
      ((indice % TOTAL_JANELAS) + TOTAL_JANELAS) % TOTAL_JANELAS;
    if (destino === ativa) return;
    girandoRef.current = true;
    travaRef.current = setTimeout(() => {
      girandoRef.current = false;
    }, 480);
    setAtiva(destino);
  };

  const posicaoDe = (indice) =>
    ((((indice - ativa + 1) % TOTAL_JANELAS) + TOTAL_JANELAS) %
      TOTAL_JANELAS) -
    1;

  // Card que troca de ponta no giro em ciclo (salto maior que 1):
  // ele cruza por trás sumindo e reaparecendo, em vez de varrer a
  // seção animando de uma ponta à outra.
  const posicoesAnterioresRef = useRef(null);
  const posicoes = Array.from({ length: TOTAL_JANELAS }, (_, i) => posicaoDe(i));
  const cruzandoDe = (indice) => {
    const anteriores = posicoesAnterioresRef.current;
    if (!anteriores) return 0;
    const salto = posicoes[indice] - anteriores[indice];
    return Math.abs(salto) > 1 ? Math.sign(salto) : 0;
  };
  useEffect(() => {
    posicoesAnterioresRef.current = posicoes;
  });

  const aoPressionar = (evento) => {
    arrastoRef.current = evento.clientX;
  };

  const aoSoltar = (evento) => {
    if (arrastoRef.current === null) return;
    const deslocamento = evento.clientX - arrastoRef.current;
    arrastoRef.current = null;
    if (Math.abs(deslocamento) < 40) return;
    arrastouRef.current = true;
    irPara(ativa + (deslocamento < 0 ? 1 : -1));
  };

  const aoTeclar = (evento) => {
    if (evento.key === "ArrowLeft") irPara(ativa - 1);
    if (evento.key === "ArrowRight") irPara(ativa + 1);
  };

  return (
    <SecaoProjetos id="projetos">
      <TituloSecao>Meus Projetos</TituloSecao>
      <SubtituloProjetos>
        Projetos pessoais de desenvolvimento web.
      </SubtituloProjetos>

      <Trilha
        role="group"
        aria-roledescription="carrossel"
        aria-label="Projetos"
        tabIndex={0}
        onPointerDown={aoPressionar}
        onPointerUp={aoSoltar}
        onPointerCancel={() => {
          arrastoRef.current = null;
        }}
        onKeyDown={aoTeclar}
        onClickCapture={(evento) => {
          if (arrastouRef.current) {
            arrastouRef.current = false;
            evento.preventDefault();
            evento.stopPropagation();
          }
        }}
      >
        {projetos.map((projeto, indice) => (
          <Janela
            key={projeto.id}
            $tom={projeto.tom}
            $posicao={posicoes[indice]}
            $cruzando={cruzandoDe(indice)}
            onClick={() => irPara(indice)}
          >
            <BarraJanela $tom={projeto.tom}>
              <span aria-hidden="true">[!]</span>
              <strong>{projeto.titulo}</strong>
            </BarraJanela>
            <CapaProjeto>
              <ImagemProjeto
                src={projeto.imagem}
                alt={projeto.titulo}
                loading="eager"
                decoding="async"
                draggable={false}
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
                  $central={posicoes[indice] === 0}
                  tabIndex={posicoes[indice] === 0 ? 0 : -1}
                  aria-hidden={posicoes[indice] !== 0 || undefined}
                >
                  <FiExternalLink /> Ver projeto
                </BotaoLink>
                <BotaoLink
                  href={projeto.linkRepositorio}
                  target="_blank"
                  rel="noopener noreferrer"
                  $tom={projeto.tom}
                  $central={posicoes[indice] === 0}
                  tabIndex={posicoes[indice] === 0 ? 0 : -1}
                  aria-hidden={posicoes[indice] !== 0 || undefined}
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
        >
          <FaChevronRight />
        </BotaoControle>
      </Controles>
    </SecaoProjetos>
  );
}
