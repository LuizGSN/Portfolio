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
  SiPython,
  SiTypescript,
} from "react-icons/si";
import {
  SecaoProjetos,
  SubtituloProjetos,
  Palco,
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
import { useIdioma } from "../../idioma/Idioma";

// Seção de Projetos reescrita do zero em 14/12/2026, após o giro
// do coverflow bugar no iPhone (Brave e Safari). A versão anterior
// acumulou remendos: centralização dentro do transform animado,
// transition e keyframes concorrendo no mesmo card e estado de
// cruzamento calculado via ref durante o render.
//
// Esta versão é mínima de propósito:
// - o card é centralizado por left/top + margens negativas fixas,
//   fora do transform;
// - o transform só desloca para a ponta e escala, com uma única
//   transition de transform + opacity;
// - o card que troca de ponta aparece direto na ponta nova, sem
//   animação nenhuma (não atravessa a tela);
// - estado: só o índice ativo e a trava de giro.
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
  Python: <SiPython />,
  TypeScript: <SiTypescript />,
  // Recharts não tem ícone no Simple Icons: o chip sai só com o texto.
};

const projetos = [
  {
    id: 1,
    titulo: "JáReiniciou?",
    imagem: "/imagens/JaReiniciou.png",
    tecnologias: [
      "Python",
      "Node.js",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Docker",
    ],
    linkRepositorio: "https://github.com/LuizGSN/JaReiniciou",
    linkDemo: null,
  },
  {
    id: 2,
    titulo: "FinanceTrack",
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
    id: 3,
    titulo: "TaskTrack",
    imagem: "/imagens/TaskTrack.png",
    tecnologias: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Docker"],
    linkRepositorio: "https://github.com/LuizGSN/TaskTrack",
    linkDemo: "https://task-track-client.vercel.app",
  },
  {
    id: 4,
    titulo: "Keeg Store",
    imagem: "/imagens/Keeg-store.png",
    tecnologias: ["React", "JavaScript", "Styled Components", "React Router"],
    linkRepositorio: "https://github.com/LuizGSN/Keeg-store",
    linkDemo: "https://keeg-store.vercel.app",
  },
];

const TOTAL = projetos.length;

// Posição de cada card em relação ao ativo, em ciclo:
// -1 = ponta esquerda, 0 = centro, 1 = ponta direita.
function posicaoDe(indice, ativa) {
  const diferenca = (((indice - ativa) % TOTAL) + TOTAL) % TOTAL;
  return diferenca === TOTAL - 1 ? -1 : diferenca;
}

export default function Projetos() {
  const { t } = useIdioma();
  const [ativa, setAtiva] = useState(0);
  // Card que trocou de ponta no último giro: ele não anima, aparece
  // direto atrás do central. Guardado junto do giro, sem ref lida
  // durante o render.
  const [semAnimacao, setSemAnimacao] = useState(-1);
  const girandoRef = useRef(false);
  const travaRef = useRef(null);
  const inicioToqueRef = useRef(null);
  const arrastouRef = useRef(false);

  useEffect(() => () => clearTimeout(travaRef.current), []);

  const irPara = (indice) => {
    if (girandoRef.current) return;
    const destino = ((indice % TOTAL) + TOTAL) % TOTAL;
    if (destino === ativa) return;

    // Quem estava numa ponta e vai para a outra (salto de 2) é o
    // único card sem animação neste giro.
    let cruzando = -1;
    for (let i = 0; i < TOTAL; i += 1) {
      if (Math.abs(posicaoDe(i, destino) - posicaoDe(i, ativa)) > 1) {
        cruzando = i;
      }
    }

    girandoRef.current = true;
    travaRef.current = setTimeout(() => {
      girandoRef.current = false;
    }, 480);
    setSemAnimacao(cruzando);
    setAtiva(destino);
  };

  const aoPressionar = (evento) => {
    inicioToqueRef.current = evento.clientX;
  };

  const aoSoltar = (evento) => {
    if (inicioToqueRef.current === null) return;
    const deslocamento = evento.clientX - inicioToqueRef.current;
    inicioToqueRef.current = null;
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
      <TituloSecao>{t.projetos.titulo}</TituloSecao>
      <SubtituloProjetos>{t.projetos.subtitulo}</SubtituloProjetos>

      <Palco
        role="group"
        aria-roledescription={t.projetos.ariaRoleDescricao}
        aria-label={t.projetos.ariaCarrossel}
        tabIndex={0}
        onPointerDown={aoPressionar}
        onPointerUp={aoSoltar}
        onPointerCancel={() => {
          inicioToqueRef.current = null;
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
        {projetos.map((projeto, indice) => {
          const posicao = posicaoDe(indice, ativa);
          const central = posicao === 0;
          return (
            <Janela
              key={projeto.id}
              $posicao={posicao}
              $semAnimacao={indice === semAnimacao}
              onClick={() => irPara(indice)}
            >
              <BarraJanela>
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
                <BotoesAcao>
                  {projeto.linkDemo && (
                    <BotaoLink
                      href={projeto.linkDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      $central={central}
                      tabIndex={central ? 0 : -1}
                      aria-hidden={!central || undefined}
                    >
                      <FiExternalLink /> {t.projetos.verProjeto}
                    </BotaoLink>
                  )}
                  <BotaoLink
                    href={projeto.linkRepositorio}
                    target="_blank"
                    rel="noopener noreferrer"
                    $central={central}
                    tabIndex={central ? 0 : -1}
                    aria-hidden={!central || undefined}
                  >
                    <FiGithub /> GitHub
                  </BotaoLink>
                </BotoesAcao>
              </CapaProjeto>
              <CorpoJanela>
                <DescricaoProjeto>
                  <strong>{t.projetos.itens[indice].destaque}</strong>
                  {t.projetos.itens[indice].descricao}
                </DescricaoProjeto>
                <TagsTecnologia>
                  {projeto.tecnologias.map((tech) => (
                    <TagTecnologia key={tech}>
                      {iconesTecnologias[tech]}
                      <span>{tech}</span>
                    </TagTecnologia>
                  ))}
                </TagsTecnologia>
              </CorpoJanela>
            </Janela>
          );
        })}
      </Palco>

      <Controles>
        <BotaoControle
          type="button"
          aria-label={t.projetos.projetoAnterior}
          onClick={() => irPara(ativa - 1)}
        >
          <FaChevronLeft />
        </BotaoControle>
        <Pontinhos>
          {projetos.map((projeto, indice) => (
            <Pontinho
              key={projeto.id}
              type="button"
              aria-label={t.projetos.irParaProjeto(projeto.titulo)}
              aria-current={ativa === indice || undefined}
              $ativo={ativa === indice}
              onClick={() => irPara(indice)}
            />
          ))}
        </Pontinhos>
        <BotaoControle
          type="button"
          aria-label={t.projetos.proximoProjeto}
          onClick={() => irPara(ativa + 1)}
        >
          <FaChevronRight />
        </BotaoControle>
      </Controles>
    </SecaoProjetos>
  );
}
