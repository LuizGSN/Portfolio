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

const estatisticas = [
  {
    icone: <FaTicketAlt />,
    numero: "1.016",
    valorAnimado: 1016,
    rotulo: "chamados resolvidos desde jul/2026",
    destaque: true,
  },
  {
    icone: <FaCheckCircle />,
    numero: "100%",
    rotulo: "dos chamados dentro do SLA",
  },
  {
    icone: <FaChartLine />,
    numero: "264",
    valorAnimado: 264,
    rotulo: "chamados no mês de pico (out/2026)",
  },
  {
    icone: <FaCalendarAlt />,
    numero: "6",
    rotulo: "meses de operação, de jul a dez/2026",
  },
];

const meses = [
  { mes: "Jul", valor: 114 },
  { mes: "Ago", valor: 153 },
  { mes: "Set", valor: 200 },
  { mes: "Out", valor: 264, pico: true },
  { mes: "Nov", valor: 210 },
  { mes: "Dez*", valor: 75 },
];

function Resultados() {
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
      <TituloSecao>Resultados</TituloSecao>
      <SubtituloResultados>
        Números reais do suporte técnico na Emilio Ribas, extraídos do GLPI.
      </SubtituloResultados>
      <GradeEstatisticas>
        {estatisticas.map((item) => (
          <CartaoEstatistica key={item.numero} $destaque={item.destaque}>
            <IconeEstatistica>{item.icone}</IconeEstatistica>
            <NumeroEstatistica>
              {item.valorAnimado ? (
                <NumeroAnimado valor={item.valorAnimado} />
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
        ))}
      </GradeEstatisticas>
      <CartaoGrafico>
        <TituloGrafico>Chamados resolvidos por mês</TituloGrafico>
        <LegendaGrafico>
          Emilio Ribas · suporte técnico · fonte: painel GLPI/Grafana
        </LegendaGrafico>
        <GraficoBarras
          role="img"
          aria-label="Chamados resolvidos por mês: julho 114, agosto 153, setembro 200, outubro 264, novembro 210, dezembro 75 (parcial)"
        >
          {meses.map((mes) => (
            <ColunaBarra key={mes.mes}>
              <ValorBarra $pico={mes.pico}>{mes.valor}</ValorBarra>
              <Barra
                $altura={Math.round((mes.valor / 264) * 160)}
                $pico={mes.pico}
                $visivel={visivel}
              />
              <RotuloBarra>{mes.mes}</RotuloBarra>
            </ColunaBarra>
          ))}
        </GraficoBarras>
        <NotaGrafico>* Dezembro parcial, até 09/12/2026.</NotaGrafico>
      </CartaoGrafico>
    </SecaoResultados>
  );
}

export default Resultados;
