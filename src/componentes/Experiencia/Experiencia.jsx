import {
  SecaoExperiencia,
  LinhaTempo,
  ItemExperiencia,
  CargoExperiencia,
  EmpresaExperiencia,
  PeriodoExperiencia,
  ListaExperiencia,
  FonteExperiencia,
} from "./estilos";
import TituloSecao from "../TituloSecao";
import PontoAtividade from "../PontoAtividade";
import { useIdioma } from "../../idioma/Idioma";


function Experiencia() {
  const { t } = useIdioma();
  const experiencias = t.experiencia.itens;
  return (
    <SecaoExperiencia id="experiencia">
      <TituloSecao>{t.experiencia.titulo}</TituloSecao>
      <LinhaTempo>
        {experiencias.map((experiencia) => (
          <ItemExperiencia key={`${experiencia.cargo} - ${experiencia.empresa}`}>
            <CargoExperiencia>{experiencia.cargo}</CargoExperiencia>
            <EmpresaExperiencia>{experiencia.empresa}</EmpresaExperiencia>
            <PeriodoExperiencia>
              {experiencia.atual && <PontoAtividade rotulo={t.experiencia.emAtividade} />}
              {experiencia.periodo}
            </PeriodoExperiencia>
            <ListaExperiencia>
              {experiencia.bullets.map((item) =>
                typeof item === "string" ? (
                  <li key={item}>{item}</li>
                ) : (
                  <li key={item.texto}>
                    <strong>{item.texto}</strong>
                  </li>
                ),
              )}
            </ListaExperiencia>
            {experiencia.fonte && (
              <FonteExperiencia>{experiencia.fonte}</FonteExperiencia>
            )}
          </ItemExperiencia>
        ))}
      </LinhaTempo>
    </SecaoExperiencia>
  );
}

export default Experiencia;
