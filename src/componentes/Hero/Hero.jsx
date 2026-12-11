import {
  SecaoHero,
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

function Hero() {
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
        <ConteudoHero>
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
        </ConteudoHero>
      </HeroContainer>
      <MarcaDagua aria-hidden="true">LG.</MarcaDagua>
    </SecaoHero>
  );
}

export default Hero;
