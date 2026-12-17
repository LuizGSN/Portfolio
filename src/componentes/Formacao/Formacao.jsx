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
import PontoAtividade from "../PontoAtividade";
import { useIdioma } from "../../idioma/Idioma";

const iconesFormacao = [
  <FaGraduationCap key="ads" />,
  <FaBriefcase key="administracao" />,
  <FaLanguage key="ingles" />,
  <FaCode key="full-stack" />,
];

function Formacao() {
  const { t } = useIdioma();
  return (
    <SecaoFormacao id="formacao">
      <TituloSecao>{t.formacao.titulo}</TituloSecao>
      <SubtituloFormacao>{t.formacao.subtitulo}</SubtituloFormacao>
      <GradeFormacao>
        {t.formacao.itens.map((item, indice) => (
          <CartaoFormacao key={item.titulo}>
            <IconeFormacao>{iconesFormacao[indice]}</IconeFormacao>
            <TituloFormacao>{item.titulo}</TituloFormacao>
            <InstituicaoFormacao>{item.instituicao}</InstituicaoFormacao>
            <DescricaoFormacao>{item.descricao}</DescricaoFormacao>
            <SeloFormacao>
              {item.ativo && <PontoAtividade rotulo={t.formacao.emAtividade} />}
              {item.selo}
            </SeloFormacao>
          </CartaoFormacao>
        ))}
      </GradeFormacao>
    </SecaoFormacao>
  );
}

export default Formacao;
