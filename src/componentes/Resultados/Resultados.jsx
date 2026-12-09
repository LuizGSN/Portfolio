import { FaTicketAlt, FaCheckCircle, FaChartLine, FaCalendarAlt } from "react-icons/fa";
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
} from "./estilos";
import TituloSecao from "../TituloSecao";

const estatisticas = [
  {
    icone: <FaTicketAlt />,
    numero: "1.016",
    rotulo: "chamados resolvidos desde jul/2026",
  },
  {
    icone: <FaCheckCircle />,
    numero: "100%",
    rotulo: "dos chamados dentro do SLA",
  },
  {
    icone: <FaChartLine />,
    numero: "264",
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
  return (
    <SecaoResultados id="resultados">
      <TituloSecao>Resultados</TituloSecao>
      <SubtituloResultados>
        Números reais do suporte técnico na Emilio Ribas, extraídos do GLPI —
        o tipo de resultado que recrutador lembra.
      </SubtituloResultados>
      <GradeEstatisticas>
        {estatisticas.map((item) => (
          <CartaoEstatistica key={item.numero}>
            <IconeEstatistica>{item.icone}</IconeEstatistica>
            <NumeroEstatistica>{item.numero}</NumeroEstatistica>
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
              />
              <RotuloBarra>{mes.mes}</RotuloBarra>
            </ColunaBarra>
          ))}
        </GraficoBarras>
        <NotaGrafico>
          * Dezembro parcial, até 09/12/2026. O valor de outubro (264) é o
          pico do período e aparece destacado no gráfico.
        </NotaGrafico>
      </CartaoGrafico>
    </SecaoResultados>
  );
}

export default Resultados;
