import {
  SecaoHero,
  HeroContainer,
  ConteudoHero,
  KickerHero,
  TituloHero,
  TextoHero,
  LinkVerMais,
  BotaoHero,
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
          <KickerHero>Oi, eu sou</KickerHero>
          <TituloHero>LUIZ GONZAGA</TituloHero>
          <TextoHero>
            Suporte Técnico na Emilio Ribas, Desenvolvedor Full Stack e
            estudante de Análise e Desenvolvimento de Sistemas na Unifor. No
            dia a dia, atendo usuários remotamente com GLPI, Active Directory
            e Microsoft 365 — e fora dele construo meus{' '}
            <a href="#projetos">projetos</a> pessoais de desenvolvimento web.
            Veja minha <a href="#experiencia">experiência</a> ou{' '}
            <a href="#contato">fale comigo</a>.
          </TextoHero>

          <BotaoHero onClick={handleDownloadCV} aria-label="Baixar currículo">
            <FaFileDownload style={{ marginRight: '8px' }} />
            Baixar Currículo
          </BotaoHero>

          <LinkVerMais href="#sobre">Ver mais sobre mim →</LinkVerMais>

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
