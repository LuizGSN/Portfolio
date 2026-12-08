import React from "react";
import {
  FaCode,
  FaGlobeAmericas,
  FaGamepad,
  FaDatabase,
  FaServer,
  FaLaptopCode,
} from "react-icons/fa";
import { GiBrain } from "react-icons/gi";
import {
  SecaoSobre,
  ContainerSobre,
  TituloSecao,
  ConteudoSobre,
  TextoSobre,
  ImagemSobre,
  Highlights,
} from "./estilos";

function Sobre() {
  return (
    <SecaoSobre id="sobre">
      <ContainerSobre>
        <TituloSecao>Sobre Mim</TituloSecao>
        <ConteudoSobre>
          <TextoSobre>
            <p>
              <FaCode
                style={{ marginRight: "8px", verticalAlign: "middle" }}
              />
              Sou <span className="underline">Suporte Técnico na Emilio Ribas</span>, com
              atuação em atendimento a usuários, Active Directory, GLPI e
              infraestrutura de TI. Também sou Desenvolvedor{" "}
              <span className="underline">Full Stack</span> com formação prática pela{" "}
              <span className="underline">Infinity School</span> e cursando{" "}
              <span className="underline">Análise e Desenvolvimento de Sistemas</span> na UNIFOR.
              Combino sólida base técnica em{" "}
              <span className="underline">JavaScript, React, Node.js e Python</span> com{" "}
              <span className="underline">6 anos de experiência corporativa</span> no Itaú Unibanco.
            </p>
            <p>
              <FaServer
                style={{ marginRight: "8px", verticalAlign: "middle" }}
              />
              Atualmente suporte técnico na Emilio Ribas, com atuação em atendimento a usuários, Active Directory, GLPI e infraestrutura de TI em ambiente de saúde.
              <FaDatabase
                style={{ marginLeft: "6px", verticalAlign: "middle" }}
              />{" "}
            </p>
            <p>
              <GiBrain
                style={{ marginRight: "8px", verticalAlign: "middle" }}
              />
              Meu diferencial é unir <span className="underline">visão de negócios</span> com habilidades
              técnicas avançadas. Como profissional <span className="underline">bilíngue</span>,
              consigo colaborar em projetos internacionais e absorver conteúdos técnicos globais.
              <FaGlobeAmericas
                style={{ marginLeft: "6px", verticalAlign: "middle" }}
              />{" "}
            </p>
            <p>
              <FaLaptopCode
                style={{ marginRight: "8px", verticalAlign: "middle" }}
              />
              Stack principal:{" "}
              <span className="underline">JavaScript, React, Vite, Node.js e Express</span>,{" "}
              <span className="underline">PostgreSQL/Neon, Tailwind CSS e Styled Components</span>,{" "}
              <span className="underline">Docker, Git, GitHub, Render e Vercel</span>.
            </p>
            <Highlights>
              <hr />
              <p>
                <span className="underline">Objetivo:</span> Buscando oportunidade remota em Suporte Técnico, Suporte a Sistemas ou Desenvolvimento.
              </p>
              <p>
                <span className="underline">Idiomas:</span> Português (nativo) |
                Inglês (fluente — técnico e conversação)
              </p>
              <hr />
            </Highlights>
          </TextoSobre>
          <ImagemSobre>
            <img
              src="/imagens/LuizGSN-completo.jpg"
              alt="Luiz Gonzaga"
            />
          </ImagemSobre>
        </ConteudoSobre>
      </ContainerSobre>
    </SecaoSobre>
  );
}

export default Sobre;
