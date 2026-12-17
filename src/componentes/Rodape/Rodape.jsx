import {
  ContainerRodape,
  ConteudoRodape,
  LinksRedeSocial,
  LinkSocial,
  Creditos,
} from './estilos';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiMail } from 'react-icons/hi';
import { useIdioma } from '../../idioma/Idioma';

function Rodape() {
  const { t } = useIdioma();
  return (
    <ContainerRodape>
      <ConteudoRodape>
        <LinksRedeSocial>
          <LinkSocial
            href="https://www.linkedin.com/in/luizgsn/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={24} />
            <span>LinkedIn</span>
          </LinkSocial>

          <LinkSocial
            href="https://github.com/LuizGSN"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={24} />
            <span>GitHub</span>
          </LinkSocial>

          <LinkSocial
            href="mailto:luiz_sa7@hotmail.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.rodape.enviarEmail}
          >
            <HiMail size={24} />
            <span>luiz_sa7@hotmail.com</span>
          </LinkSocial>
        </LinksRedeSocial>

        <Creditos>
          © {new Date().getFullYear()} LuizGSN - {t.rodape.direitos}
        </Creditos>
      </ConteudoRodape>
    </ContainerRodape>
  );
}

export default Rodape;
