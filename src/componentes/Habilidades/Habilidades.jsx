import {
  SecaoHabilidades,
  Subtitulo,
  JanelaInventario,
  BarraJanela,
  Grupo,
  CabecalhoGrupo,
  TituloGrupo,
  SeloGrupo,
  DescricaoGrupo,
  GradeItens,
  ItemInventario,
  Subgrupo,
  TituloSubgrupo,
  ListaEvidencias,
  ItemEvidencia,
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
  SiGit,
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
  FaCss3,
} from 'react-icons/fa';
import TituloSecao from '../TituloSecao';

// Inventário enxuto (aprovado em 14/12/2026): janela única, sem abas —
// tudo visível numa varredura. Suporte primeiro e em destaque,
// desenvolvimento agrupado por camada e soft skills só com evidência.
// O destaque acompanha o perfil escolhido no hero via
// html[data-area='dev'] (azul suporte / roxo desenvolvedor).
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
      { nome: 'JavaScript', icone: <SiJavascript /> },
      { nome: 'React', icone: <SiReact /> },
      { nome: 'Vite', icone: <SiVite /> },
      { nome: 'HTML5', icone: <SiHtml5 /> },
      { nome: 'CSS3', icone: <FaCss3 /> },
      { nome: 'Tailwind CSS', icone: <SiTailwindcss /> },
      { nome: 'Styled Components', icone: <SiStyledcomponents /> },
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
    titulo: 'Ferramentas e deploy',
    itens: [
      { nome: 'Docker', icone: <SiDocker /> },
      { nome: 'Git', icone: <SiGit /> },
      { nome: 'GitHub', icone: <SiGithub /> },
      { nome: 'Vercel', icone: <SiVercel /> },
    ],
  },
];

const evidencias = [
  {
    nome: 'Gestão de tempo e priorização',
    icone: <FaClock />,
    prova: '1.016 chamados resolvidos, 100% dentro do SLA em 6 meses de operação.',
  },
  {
    nome: 'Comunicação clara',
    icone: <FaComments />,
    prova: 'Atendimento remoto a usuários todos os dias — e inglês fluente (diploma CNA).',
  },
  {
    nome: 'Resolução de problemas',
    icone: <FaLightbulb />,
    prova: 'Diagnóstico de chamados no suporte e, nos projetos, migração da Keeg Store de API fora do ar sem derrubar a loja.',
  },
  {
    nome: 'Trabalho em equipe',
    icone: <FaUsers />,
    prova: 'Mentoria de novos agentes no Itaú e +47% de satisfação dos clientes atendidos.',
  },
];

function Habilidades() {
  return (
    <SecaoHabilidades id="habilidades">
      <TituloSecao>Minhas Habilidades</TituloSecao>
      <Subtitulo>
        Uma janela só, sem abas: tudo visível numa varredura. Suporte primeiro,
        desenvolvimento agrupado e soft skills só com evidência.
      </Subtitulo>

      <JanelaInventario>
        <BarraJanela>
          <span aria-hidden="true">[!]</span>
          <strong>Inventário de habilidades</strong>
          <small>Sem abas · tudo à vista</small>
        </BarraJanela>

        <Grupo $destaque="suporte">
          <CabecalhoGrupo>
            <TituloGrupo>Suporte &amp; Infraestrutura</TituloGrupo>
            <SeloGrupo>Seu posicionamento</SeloGrupo>
          </CabecalhoGrupo>
          <DescricaoGrupo>
            O que a vaga de suporte remoto procura — primeiro, maior e sem clique pra revelar.
          </DescricaoGrupo>
          <GradeItens>
            {suporteSkills.map((skill) => (
              <ItemInventario key={skill.nome}>
                {skill.icone}
                <span>{skill.nome}</span>
              </ItemInventario>
            ))}
          </GradeItens>
        </Grupo>

        <Grupo $destaque="dev">
          <CabecalhoGrupo>
            <TituloGrupo>Desenvolvimento</TituloGrupo>
            <SeloGrupo $roxo>Full Stack</SeloGrupo>
          </CabecalhoGrupo>
          <DescricaoGrupo>
            Agrupado por camada, pra deixar claro o que é base e o que é ferramenta — sem 14 itens no mesmo peso.
          </DescricaoGrupo>
          {desenvolvimento.map((subgrupo) => (
            <Subgrupo key={subgrupo.titulo}>
              <TituloSubgrupo>{subgrupo.titulo}</TituloSubgrupo>
              <GradeItens>
                {subgrupo.itens.map((skill) => (
                  <ItemInventario key={skill.nome}>
                    {skill.icone}
                    <span>{skill.nome}</span>
                  </ItemInventario>
                ))}
              </GradeItens>
            </Subgrupo>
          ))}
        </Grupo>

        <Grupo>
          <CabecalhoGrupo>
            <TituloGrupo>Como eu trabalho</TituloGrupo>
          </CabecalhoGrupo>
          <DescricaoGrupo>
            Soft skill sem prova é enfeite — aqui cada uma vem com o fato que sustenta.
          </DescricaoGrupo>
          <ListaEvidencias>
            {evidencias.map((item) => (
              <ItemEvidencia key={item.nome}>
                {item.icone}
                <div>
                  <strong>{item.nome}</strong>
                  <p>{item.prova}</p>
                </div>
              </ItemEvidencia>
            ))}
          </ListaEvidencias>
        </Grupo>
      </JanelaInventario>
    </SecaoHabilidades>
  );
}

export default Habilidades;
