import { useRef, useState } from 'react';
import {
  SecaoHabilidades,
  Trilha,
  Janela,
  BarraJanela,
  CorpoJanela,
  GradeItens,
  ItemInventario,
  Subgrupo,
  TituloSubgrupo,
  ListaEvidencias,
  ItemEvidencia,
  Controles,
  BotaoControle,
  Pontinhos,
  Pontinho,
} from './estilos';
import {
  SiJavascript,
  SiReact,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiTailwindcss,
  SiDocker,
  SiVercel,
  SiHtml5,
  SiGithub,
} from 'react-icons/si';
import {
  FaUsers,
  FaComments,
  FaLightbulb,
  FaClock,
  FaTicketAlt,
  FaSitemap,
  FaFileContract,
  FaMicrosoft,
  FaWifi,
  FaDatabase,
  FaBoxes,
  FaDesktop,
  FaPrint,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa';
import TituloSecao from '../TituloSecao';

// Carrossel enxuto de janelas (aprovado em 14/12/2026): três janelas
// padronizadas — mesma estrutura, tamanho e espaçamento — deslizando no
// celular e lado a lado no computador. Sem selos, sem contadores e sem
// comentários: só o título do grupo e as habilidades. O jogo de cores
// azul/roxo segue a mesma lógica em todas, e o destaque acompanha o
// perfil escolhido no hero via html[data-area='dev'].
const suporteSkills = [
  { nome: 'GLPI', icone: <FaTicketAlt /> },
  { nome: 'Active Directory', icone: <FaSitemap /> },
  { nome: 'Microsoft 365', icone: <FaMicrosoft /> },
  { nome: 'SLA', icone: <FaFileContract /> },
  { nome: 'Acesso Remoto', icone: <FaDesktop /> },
  { nome: 'Redes / Wi-Fi', icone: <FaWifi /> },
  { nome: 'Impressoras', icone: <FaPrint /> },
  { nome: 'Backup e Restauração', icone: <FaDatabase /> },
  { nome: 'Inventário / Patrimônio', icone: <FaBoxes /> },
];

const desenvolvimento = [
  {
    titulo: 'Front-end',
    itens: [
      { nome: 'React', icone: <SiReact /> },
      { nome: 'JavaScript', icone: <SiJavascript /> },
      { nome: 'Vite', icone: <SiVite /> },
      { nome: 'Tailwind CSS', icone: <SiTailwindcss /> },
      { nome: 'HTML / CSS', icone: <SiHtml5 /> },
    ],
  },
  {
    titulo: 'Back-end e dados',
    itens: [
      { nome: 'Node.js', icone: <SiNodedotjs /> },
      { nome: 'Express', icone: <SiExpress /> },
      { nome: 'PostgreSQL', icone: <SiPostgresql /> },
    ],
  },
  {
    titulo: 'Ferramentas',
    itens: [
      { nome: 'Docker', icone: <SiDocker /> },
      { nome: 'Git / GitHub', icone: <SiGithub /> },
      { nome: 'Vercel', icone: <SiVercel /> },
    ],
  },
];

const evidencias = [
  {
    nome: 'Priorização',
    icone: <FaClock />,
    prova: '1.016 chamados, 100% dentro do SLA',
  },
  {
    nome: 'Comunicação',
    icone: <FaComments />,
    prova: 'Atendimento remoto diário · inglês fluente',
  },
  {
    nome: 'Resolução de problemas',
    icone: <FaLightbulb />,
    prova: 'Diagnóstico no suporte e nos projetos',
  },
  {
    nome: 'Trabalho em equipe',
    icone: <FaUsers />,
    prova: 'Mentoria no Itaú · +47% de satisfação',
  },
];

const TOTAL_JANELAS = 3;

function Habilidades() {
  const trilhaRef = useRef(null);
  const [ativa, setAtiva] = useState(0);

  const irPara = (indice) => {
    const trilha = trilhaRef.current;
    if (!trilha) return;
    const alvo = Math.max(0, Math.min(TOTAL_JANELAS - 1, indice));
    const janela = trilha.children[alvo];
    if (!janela) return;
    const semMovimento = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    trilha.scrollTo({
      left: janela.offsetLeft - trilha.offsetLeft,
      behavior: semMovimento ? 'auto' : 'smooth',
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
    <SecaoHabilidades id="habilidades">
      <TituloSecao>Minhas Habilidades</TituloSecao>

      <Trilha ref={trilhaRef} onScroll={aoRolar}>
        <Janela $tom="azul" $grupo="suporte">
          <BarraJanela $tom="azul">
            <span aria-hidden="true">[!]</span>
            <strong>Suporte &amp; Infraestrutura</strong>
          </BarraJanela>
          <CorpoJanela>
            <GradeItens>
              {suporteSkills.map((skill) => (
                <ItemInventario key={skill.nome} $tom="azul">
                  {skill.icone}
                  <span>{skill.nome}</span>
                </ItemInventario>
              ))}
            </GradeItens>
          </CorpoJanela>
        </Janela>

        <Janela $tom="roxo" $grupo="dev">
          <BarraJanela $tom="roxo">
            <span aria-hidden="true">[!]</span>
            <strong>Desenvolvimento</strong>
          </BarraJanela>
          <CorpoJanela>
            {desenvolvimento.map((subgrupo) => (
              <Subgrupo key={subgrupo.titulo}>
                <TituloSubgrupo>{subgrupo.titulo}</TituloSubgrupo>
                <GradeItens>
                  {subgrupo.itens.map((skill) => (
                    <ItemInventario key={skill.nome} $tom="roxo">
                      {skill.icone}
                      <span>{skill.nome}</span>
                    </ItemInventario>
                  ))}
                </GradeItens>
              </Subgrupo>
            ))}
          </CorpoJanela>
        </Janela>

        <Janela $tom="azul">
          <BarraJanela $tom="azul">
            <span aria-hidden="true">[!]</span>
            <strong>Como eu trabalho</strong>
          </BarraJanela>
          <CorpoJanela>
            <ListaEvidencias>
              {evidencias.map((item) => (
                <ItemEvidencia key={item.nome} $tom="azul">
                  {item.icone}
                  <div>
                    <strong>{item.nome}</strong>
                    <p>{item.prova}</p>
                  </div>
                </ItemEvidencia>
              ))}
            </ListaEvidencias>
          </CorpoJanela>
        </Janela>
      </Trilha>

      <Controles>
        <BotaoControle
          type="button"
          aria-label="Janela anterior"
          onClick={() => irPara(ativa - 1)}
          disabled={ativa === 0}
        >
          <FaChevronLeft />
        </BotaoControle>
        <Pontinhos>
          {Array.from({ length: TOTAL_JANELAS }, (_, indice) => (
            <Pontinho
              key={indice}
              type="button"
              aria-label={`Ir para a janela ${indice + 1}`}
              aria-current={ativa === indice || undefined}
              $ativo={ativa === indice}
              onClick={() => irPara(indice)}
            />
          ))}
        </Pontinhos>
        <BotaoControle
          type="button"
          aria-label="Próxima janela"
          onClick={() => irPara(ativa + 1)}
          disabled={ativa === TOTAL_JANELAS - 1}
        >
          <FaChevronRight />
        </BotaoControle>
      </Controles>
    </SecaoHabilidades>
  );
}

export default Habilidades;
