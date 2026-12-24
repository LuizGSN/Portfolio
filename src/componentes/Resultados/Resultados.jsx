import { useEffect, useRef, useState } from "react";
import { FaTicketAlt, FaCheckCircle, FaChartLine, FaCalendarAlt } from "react-icons/fa";
import NumeroAnimado from "../NumeroAnimado";
import {
  SecaoResultados,
  SubtituloResultados,
  GradeEstatisticas,
  CartaoEstatistica,
  IconeEstatistica,
  NumeroEstatistica,
  RotuloEstatistica,
  CartaoGrafico,
  TituloGrafico,
  LegendaGrafico,
  GraficoBarras,
  ColunaBarra,
  ValorBarra,
  Barra,
  RotuloBarra,
  NotaGrafico,
  BarraSLA,
} from "./estilos";
import TituloSecao from "../TituloSecao";
import { useIdioma } from "../../idioma/Idioma";

const estatisticasMeta = [
  { icone: <FaTicketAlt />, valorAnimado: 1100, destaque: true },
  { icone: <FaCheckCircle /> },
  { icone: <FaChartLine />, valorAnimado: 264 },
  { icone: <FaCalendarAlt /> },
];

const mesesValores = [
  { valor: 114 },
  { valor: 153 },
  { valor: 200 },
  { valor: 264, pico: true },
  { valor: 210 },
  { valor: 159 },
];

function Resultados() {
  const { t } = useIdioma();
  // Gráfico e barra de SLA só animam quando a seção entra na tela
  // (na prévia era IntersectionObserver; antes animavam no carregamento
  // e já tinham acabado quando o visitante chegava aqui).
  const secaoRef = useRef(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const el = secaoRef.current;
    if (!el) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setVisivel(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            setVisivel(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <SecaoResultados id="resultados" ref={secaoRef}>
      <TituloSecao>{t.resultados.titulo}</TituloSecao>
      <SubtituloResultados>{t.resultados.subtitulo}</SubtituloResultados>
      <GradeEstatisticas>
        {estatisticasMeta.map((meta, indice) => {
          const item = t.resultados.estatisticas[indice];
          return (
          <CartaoEstatistica key={item.numero} $destaque={meta.destaque}>
            <IconeEstatistica>{meta.icone}</IconeEstatistica>
            <NumeroEstatistica>
              {meta.valorAnimado ? (
                <NumeroAnimado valor={meta.valorAnimado} />
              ) : (
                item.numero
              )}
            </NumeroEstatistica>
            {item.numero === "100%" && (
              <BarraSLA $visivel={visivel} aria-hidden="true">
                <i />
              </BarraSLA>
            )}
            <RotuloEstatistica>{item.rotulo}</RotuloEstatistica>
          </CartaoEstatistica>
          );
        })}
      </GradeEstatisticas>
      <CartaoGrafico>
        <TituloGrafico>{t.resultados.tituloGrafico}</TituloGrafico>
        <LegendaGrafico>{t.resultados.legendaGrafico}</LegendaGrafico>
        <GraficoBarras
          role="img"
          aria-label={t.resultados.ariaGrafico}
        >
          {mesesValores.map((mes, indice) => (
            <ColunaBarra key={t.resultados.meses[indice]}>
              <ValorBarra $pico={mes.pico}>{mes.valor}</ValorBarra>
              <Barra
                $altura={Math.round((mes.valor / 264) * 160)}
                $pico={mes.pico}
                $visivel={visivel}
              />
              <RotuloBarra>{t.resultados.meses[indice]}</RotuloBarra>
            </ColunaBarra>
          ))}
        </GraficoBarras>
        <NotaGrafico>{t.resultados.notaGrafico}</NotaGrafico>
      </CartaoGrafico>
    </SecaoResultados>
  );
}

export default Resultados;
