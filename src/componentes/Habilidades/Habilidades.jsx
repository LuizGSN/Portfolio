import { useEffect, useRef, useState } from 'react';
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

// Carrossel coverflow (aprovado em 14/12/2026): três janelas
// padronizadas — mesma estrutura, tamanho e espaçamento. A central
// fica maior e em destaque; as das pontas, menores, apagadas e atrás,
// no celular e no computador. Gira por deslize/arrasto, toque no card
// lateral, setas e pontinhos, em ciclo. Sem selos e sem contadores:
// só o título do grupo e as habilidades. O jogo de cores azul/roxo
// segue a mesma lógica em todas, e o destaque acompanha o perfil
// escolhido no hero via html[data-area='dev'].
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
  const [ativa, setAtiva] = useState(0);
  const arrastoRef = useRef(null);
  const arrastouRef = useRef(false);

  // Coverflow em ciclo: girar passa do último para o primeiro e
  // vice-versa. A posição de cada janela é -1 (ponta esquerda),
  // 0 (centro, maior) ou 1 (ponta direita).
  const irPara = (indice) => {
    setAtiva(((indice % TOTAL_JANELAS) + TOTAL_JANELAS) % TOTAL_JANELAS);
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
    if (evento.key === 'ArrowLeft') irPara(ativa - 1);
    if (evento.key === 'ArrowRight') irPara(ativa + 1);
  };

  return (
    <SecaoHabilidades id="habilidades">
      <TituloSecao>Minhas Habilidades</TituloSecao>

      <Trilha
        role="group"
        aria-roledescription="carrossel"
        aria-label="Habilidades"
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
        <Janela $tom="azul" $grupo="suporte" $posicao={posicoes[0]} $cruzando={cruzandoDe(0)} onClick={() => irPara(0)}>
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

        <Janela $tom="roxo" $grupo="dev" $posicao={posicoes[1]} $cruzando={cruzandoDe(1)} onClick={() => irPara(1)}>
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

        <Janela $tom="azul" $posicao={posicoes[2]} $cruzando={cruzandoDe(2)} onClick={() => irPara(2)}>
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
        >
          <FaChevronRight />
        </BotaoControle>
      </Controles>
    </SecaoHabilidades>
  );
}

export default Habilidades;
