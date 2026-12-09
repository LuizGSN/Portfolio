import { FaGraduationCap, FaBriefcase, FaLanguage, FaCode } from "react-icons/fa";
import {
  SecaoFormacao,
  SubtituloFormacao,
  GradeFormacao,
  CartaoFormacao,
  IconeFormacao,
  TituloFormacao,
  InstituicaoFormacao,
  DescricaoFormacao,
  SeloFormacao,
} from "./estilos";
import TituloSecao from "../TituloSecao";

const formacoes = [
  {
    icone: <FaGraduationCap />,
    titulo: "Análise e Desenvolvimento de Sistemas",
    instituicao: "Universidade de Fortaleza (Unifor) · EAD",
    descricao:
      "Graduação tecnológica em andamento — 3º semestre, entrando no 4º no início de 2027.",
    selo: "Em andamento",
  },
  {
    icone: <FaBriefcase />,
    titulo: "Administração",
    instituicao: "Graduação · 2012–2017",
    descricao:
      "Formação que sustenta a visão de negócios: processos, atendimento e gestão — base dos 6 anos de experiência corporativa no Itaú Unibanco.",
    selo: "Concluído",
  },
  {
    icone: <FaLanguage />,
    titulo: "Inglês — Diploma CNA",
    instituicao: "CNA · diploma emitido em dez/2010",
    descricao:
      "Inglês fluente, técnico e de conversação — leitura de documentação, conteúdos globais e colaboração em projetos internacionais.",
    selo: "Fluente",
  },
  {
    icone: <FaCode />,
    titulo: "Desenvolvimento Full Stack",
    instituicao: "Infinity School",
    descricao:
      "Formação prática em desenvolvimento web — a base dos projetos FinanceTrack, TaskTrack e Keeg Store.",
    selo: "Concluído",
  },
];

function Formacao() {
  return (
    <SecaoFormacao id="formacao">
      <TituloSecao>Formação</TituloSecao>
      <SubtituloFormacao>
        O que hoje só aparece no currículo e no LinkedIn, agora também no
        portfólio.
      </SubtituloFormacao>
      <GradeFormacao>
        {formacoes.map((item) => (
          <CartaoFormacao key={item.titulo}>
            <IconeFormacao>{item.icone}</IconeFormacao>
            <TituloFormacao>{item.titulo}</TituloFormacao>
            <InstituicaoFormacao>{item.instituicao}</InstituicaoFormacao>
            <DescricaoFormacao>{item.descricao}</DescricaoFormacao>
            <SeloFormacao>{item.selo}</SeloFormacao>
          </CartaoFormacao>
        ))}
      </GradeFormacao>
    </SecaoFormacao>
  );
}

export default Formacao;
