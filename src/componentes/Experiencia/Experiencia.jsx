import React from "react";
import {
  SecaoExperiencia,
  TituloSecao,
  LinhaTempo,
  ItemExperiencia,
  CargoExperiencia,
  EmpresaExperiencia,
  PeriodoExperiencia,
  ListaExperiencia,
} from "./estilos";

const experiencias = [
  {
    cargo: "Suporte Técnico",
    empresa: "Emilio Ribas",
    periodo: "jul/2026 – presente",
    bullets: [
      "Atendimento remoto a usuários em ambiente de saúde",
      "Gestão de chamados e ativos de TI com GLPI",
      "Suporte a Active Directory, Microsoft 365 e infraestrutura de TI",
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
      "Gestão de carteira de clientes pessoa jurídica",
      "−23% no tempo de atendimento",
      "+47% na satisfação dos clientes",
    ],
  },
  {
    cargo: "Agente de Negócios",
    empresa: "Itaú Unibanco",
    periodo: "jun/2017 – out/2021",
    bullets: [
      "Atendimento a clientes e prospecção de novos negócios",
      "Oferta de produtos e serviços financeiros",
      "Apoio à gestão de carteira e às metas comerciais",
    ],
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
            <PeriodoExperiencia>{experiencia.periodo}</PeriodoExperiencia>
            <ListaExperiencia>
              {experiencia.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ListaExperiencia>
          </ItemExperiencia>
        ))}
      </LinhaTempo>
    </SecaoExperiencia>
  );
}

export default Experiencia;
