import { useRef, useState } from 'react';
import {
  SecaoHabilidades,
  Abas,
  BotaoAba,
  PainelAba,
  ListaSkills,
  ListaSoftSkills,
  ItemSkill,
  GridHardSkills,
  IconeHardSkill,
} from './estilos';
import {
  SiJavascript,
  SiReact,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiTailwindcss,
  SiStyledcomponents,
  SiDocker,
  SiVercel,
  SiHtml5,
  SiCss3,
  SiGit,
  SiGithub,
} from 'react-icons/si';
import {
  FaUsers,
  FaComments,
  FaLightbulb,
  FaBrain,
  FaSyncAlt,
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
} from 'react-icons/fa';
import TituloSecao from '../TituloSecao';

const abas = [
  { id: 'soft', rotulo: 'Soft Skills' },
  { id: 'hard', rotulo: 'Hard Skills' },
  { id: 'suporte', rotulo: 'Suporte & Infraestrutura' },
];

function Habilidades() {
  const [abaAtiva, setAbaAtiva] = useState('soft');
  const botoesRef = useRef([]);

  const hardSkills = [
    { nome: 'JavaScript', icone: <SiJavascript /> },
    { nome: 'React', icone: <SiReact /> },
    { nome: 'Vite', icone: <SiVite /> },
    { nome: 'Node.js', icone: <SiNodedotjs /> },
    { nome: 'Express', icone: <SiExpress /> },
    { nome: 'PostgreSQL', icone: <SiPostgresql /> },
    { nome: 'Tailwind CSS', icone: <SiTailwindcss /> },
    { nome: 'Styled Components', icone: <SiStyledcomponents /> },
    { nome: 'Docker', icone: <SiDocker /> },
    { nome: 'Vercel', icone: <SiVercel /> },
    { nome: 'HTML5', icone: <SiHtml5 /> },
    { nome: 'CSS3', icone: <SiCss3 /> },
    { nome: 'Git', icone: <SiGit /> },
    { nome: 'GitHub', icone: <SiGithub /> },
  ];

  const softSkills = [
    { nome: 'Trabalho em Equipe', icone: <FaUsers /> },
    { nome: 'Comunicação Clara', icone: <FaComments /> },
    { nome: 'Resolução de Problemas', icone: <FaLightbulb /> },
    { nome: 'Pensamento Crítico', icone: <FaBrain /> },
    { nome: 'Adaptabilidade', icone: <FaSyncAlt /> },
    { nome: 'Gestão de Tempo', icone: <FaClock /> },
  ];

  const suporteSkills = [
    { nome: 'GLPI', icone: <FaTicketAlt /> },
    { nome: 'Active Directory', icone: <FaSitemap /> },
    { nome: 'SLA', icone: <FaFileContract /> },
    { nome: 'Microsoft 365', icone: <FaMicrosoft /> },
    { nome: 'redes/Wi-Fi', icone: <FaWifi /> },
    { nome: 'backup e restauração', icone: <FaDatabase /> },
    { nome: 'inventário/patrimônio', icone: <FaBoxes /> },
    { nome: 'acesso remoto', icone: <FaDesktop /> },
    { nome: 'impressoras', icone: <FaPrint /> },
  ];

  const aoTeclarAba = (evento, indice) => {
    let proximo = null;
    if (evento.key === 'ArrowRight') proximo = (indice + 1) % abas.length;
    if (evento.key === 'ArrowLeft') proximo = (indice - 1 + abas.length) % abas.length;
    if (proximo === null) return;
    evento.preventDefault();
    setAbaAtiva(abas[proximo].id);
    botoesRef.current[proximo]?.focus();
  };

  return (
    <SecaoHabilidades id="habilidades">
      <TituloSecao>Minhas Habilidades</TituloSecao>
      <Abas role="tablist" aria-label="Grupos de habilidades">
        {abas.map((aba, indice) => (
          <BotaoAba
            key={aba.id}
            ref={(elemento) => {
              botoesRef.current[indice] = elemento;
            }}
            role="tab"
            id={`aba-${aba.id}`}
            aria-selected={abaAtiva === aba.id}
            aria-controls={`painel-${aba.id}`}
            tabIndex={abaAtiva === aba.id ? 0 : -1}
            $ativo={abaAtiva === aba.id}
            onClick={() => setAbaAtiva(aba.id)}
            onKeyDown={(evento) => aoTeclarAba(evento, indice)}
          >
            {aba.rotulo}
          </BotaoAba>
        ))}
      </Abas>

      <PainelAba
        role="tabpanel"
        id="painel-soft"
        aria-labelledby="aba-soft"
        hidden={abaAtiva !== 'soft'}
      >
        <ListaSoftSkills>
          {softSkills.map((skill) => (
            <ItemSkill key={skill.nome}>
              {skill.icone}
              <span>{skill.nome}</span>
            </ItemSkill>
          ))}
        </ListaSoftSkills>
      </PainelAba>

      <PainelAba
        role="tabpanel"
        id="painel-hard"
        aria-labelledby="aba-hard"
        hidden={abaAtiva !== 'hard'}
      >
        <GridHardSkills>
          {hardSkills.map((skill) => (
            <IconeHardSkill key={skill.nome} title={skill.nome}>
              {skill.icone}
              <span>{skill.nome}</span>
            </IconeHardSkill>
          ))}
        </GridHardSkills>
      </PainelAba>

      <PainelAba
        role="tabpanel"
        id="painel-suporte"
        aria-labelledby="aba-suporte"
        hidden={abaAtiva !== 'suporte'}
      >
        <ListaSkills>
          {suporteSkills.map((skill) => (
            <ItemSkill key={skill.nome}>
              {skill.icone}
              <span>{skill.nome}</span>
            </ItemSkill>
          ))}
        </ListaSkills>
      </PainelAba>
    </SecaoHabilidades>
  );
}

export default Habilidades;
