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

const experiencias = [
  {
    cargo: "Suporte Técnico",
    empresa: "Emilio Ribas",
    periodo: "jul/2026 – presente",
    atual: true,
    bullets: [
      "Atendimento remoto a usuários em ambiente de saúde",
      "Gestão de chamados e ativos de TI com GLPI",
      "Suporte a Active Directory, Microsoft 365 e infraestrutura de TI",
      {
        texto: "1.016 chamados resolvidos, 100% dentro do SLA (jul–dez/2026)",
        destaque: true,
      },
    ],
  },
  {
    cargo: "Estagiário de TI",
    empresa: "Rede Oto",
    periodo: "mar–jul/2026",
    bullets: [
      "Suporte técnico a usuários e estações de trabalho",
      "Auxílio na manutenção de redes, Wi-Fi e impressoras",
      "Registro e acompanhamento de chamados de TI",
    ],
  },
  {
    cargo: "Gerente de Empresas",
    empresa: "Itaú Unibanco",
    periodo: "out/2021 – jun/2023",
    bullets: [
      "Gestão de carteira de clientes pessoa jurídica (PJ)",
      "Estratégias personalizadas para clientes",
      "Mentoria de novos agentes",
      "Automação de processos para aumentar a eficiência",
    ],
  },
  {
    cargo: "Agente de Negócios",
    empresa: "Itaú Unibanco",
    periodo: "jun/2017 – out/2021",
    bullets: [
      "−23% no tempo de atendimento",
      "+47% na satisfação dos clientes",
      "Análise de risco de crédito de pessoas físicas",
      "Atendimento a mais de 33 clientes pessoa física por mês",
    ],
    fonte: "Medidos conforme as métricas de eficiência do banco.",
  },
];

function Experiencia() {
  return (
    <SecaoExperiencia id="experiencia">
      <TituloSecao>Experiência</TituloSecao>
      <LinhaTempo>
        {experiencias.map((experiencia) => (
          <ItemExperiencia key={`${experiencia.cargo} - ${experiencia.empresa}`}>
            <CargoExperiencia>{experiencia.cargo}</CargoExperiencia>
            <EmpresaExperiencia>{experiencia.empresa}</EmpresaExperiencia>
            <PeriodoExperiencia>
              {experiencia.atual && <PontoAtividade />}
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
