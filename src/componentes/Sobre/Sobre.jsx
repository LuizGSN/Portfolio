import {
  FaCode,
  FaGlobeAmericas,
  FaLaptopCode,
  FaBrain,
} from "react-icons/fa";
import {
  SecaoSobre,
  ContainerSobre,
  ConteudoSobre,
  TextoSobre,
  ImagemSobre,
  Highlights,
} from "./estilos";
import TituloSecao from "../TituloSecao";
import { useIdioma } from "../../idioma/Idioma";

const iconesParagrafos = [FaCode, FaBrain, FaLaptopCode];

function Sobre() {
  const { t } = useIdioma();
  return (
    <SecaoSobre id="sobre">
      <ContainerSobre>
        <TituloSecao>{t.sobre.titulo}</TituloSecao>
        <ConteudoSobre>
          <TextoSobre>
            {t.sobre.paragrafos.map((segmentos, indice) => {
              const Icone = iconesParagrafos[indice];
              return (
                <p key={indice}>
                  <Icone
                    style={{ marginRight: "8px", verticalAlign: "middle" }}
                  />
                  {segmentos.map((segmento, posicao) =>
                    segmento.destaque ? (
                      <span key={posicao} className="underline">
                        {segmento.texto}
                      </span>
                    ) : (
                      segmento.texto
                    ),
                  )}
                  {indice === 1 && (
                    <FaGlobeAmericas
                      style={{ marginLeft: "6px", verticalAlign: "middle" }}
                    />
                  )}
                </p>
              );
            })}
            <Highlights>
              <hr />
              {t.sobre.destaques.map((item) => (
                <p key={item.rotulo}>
                  <span className="underline">{item.rotulo}</span> {item.texto}
                </p>
              ))}
              <hr />
            </Highlights>
          </TextoSobre>
          <ImagemSobre>
            <img
              src="/imagens/LuizGSN-completo.jpg"
              alt={t.sobre.altFoto}
              loading="lazy"
            />
          </ImagemSobre>
        </ConteudoSobre>
      </ContainerSobre>
    </SecaoSobre>
  );
}

export default Sobre;
