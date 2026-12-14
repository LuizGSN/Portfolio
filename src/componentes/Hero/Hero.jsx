import { useState } from 'react';
import {
  SecaoHero,
  JanelaHero,
  AvisoHero,
  TrocaArea,
  BotaoArea,
  Atributos,
  Atributo,
  FaixaFerramentas,
  HeroContainer,
  ConteudoHero,
  KickerHero,
  TituloHero,
  TextoHero,
  LinkVerMais,
  BotaoHero,
  AcoesHero,
  RedesSociais,
  IconeRedeSocial,
  MarcaDagua,
} from './estilos';
import { FaGithub, FaLinkedin, FaFileDownload } from 'react-icons/fa';

const atributos = [
  { rotulo: 'Suporte técnico', valor: 94 },
  { rotulo: 'Infraestrutura de TI', valor: 88 },
  { rotulo: 'Desenvolvimento Full Stack', valor: 72 },
  { rotulo: 'Inglês fluente', valor: 66 },
];
const ferramentas = ['GLPI','Active Directory','Microsoft 365','React','Node.js','PostgreSQL','Docker','Python'];

function Hero() {
  const [areaDev, setAreaDev] = useState(false);
  const handleDownloadCV = () => {
    const cvUrl = '/docs/LuizGSN-CV.pdf';
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = 'LuizGSN-CV-novo.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <SecaoHero id="inicio">
      <HeroContainer>
        <JanelaHero $dev={areaDev}>
        <ConteudoHero>
          <AvisoHero $dev={areaDev} aria-hidden="true">[!]</AvisoHero>
          <KickerHero>Suporte Técnico &amp; Desenvolvedor Full Stack</KickerHero>
          <TituloHero>LUIZ GONZAGA</TituloHero>
          <TextoHero>
            Suporte técnico remoto com GLPI, Active Directory e Microsoft
            365, inglês fluente e base sólida em desenvolvimento Full
            Stack. Pronto para atuar de onde sua equipe estiver.
          </TextoHero>

          <AcoesHero>
            <BotaoHero as="a" href="#projetos" aria-label="Ver projetos">
              Ver projetos
            </BotaoHero>
            <LinkVerMais
              as="button"
              type="button"
              onClick={handleDownloadCV}
              aria-label="Baixar currículo"
            >
              <FaFileDownload />
              Baixar currículo
            </LinkVerMais>
          </AcoesHero>

          <RedesSociais>
            <IconeRedeSocial
              href="https://github.com/LuizGSN"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </IconeRedeSocial>
            <IconeRedeSocial
              href="https://www.linkedin.com/in/luizgsn/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </IconeRedeSocial>
          </RedesSociais>
          <TrocaArea role="group" aria-label="Área em destaque">
            <BotaoArea type="button" $ativo={!areaDev} aria-pressed={!areaDev} onClick={() => setAreaDev(false)}>Suporte Técnico</BotaoArea>
            <BotaoArea type="button" $ativo={areaDev} $dev aria-pressed={areaDev} onClick={() => setAreaDev(true)}>Desenvolvedor Full Stack</BotaoArea>
          </TrocaArea>
          <Atributos>
            {atributos.map((a) => (
              <Atributo key={a.rotulo} $dev={areaDev} $valor={a.valor}>
                <span>{a.rotulo}</span><span>{a.valor}</span>
                <i aria-hidden="true"><b /></i>
              </Atributo>
            ))}
          </Atributos>
        </ConteudoHero>
        </JanelaHero>
        <FaixaFerramentas aria-hidden="true">
          <div>{[...ferramentas, ...ferramentas].map((f, i) => <span key={i}>{f}</span>)}</div>
        </FaixaFerramentas>
      </HeroContainer>
      <MarcaDagua aria-hidden="true">LG.</MarcaDagua>
    </SecaoHero>
  );
}

export default Hero;
