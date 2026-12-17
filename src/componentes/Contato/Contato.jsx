import {
  SecaoContato,
  ContainerContato,
  MensagemCTA,
  BotaoWhatsapp,
  RedesSociaisInfo,
  LocalizacaoContato,
} from './estilos';
import TituloSecao from '../TituloSecao';
import { FaWhatsapp } from 'react-icons/fa';
import { useIdioma } from '../../idioma/Idioma';

function Contato() {
  const { t } = useIdioma();
  return (
    <SecaoContato id="contato">
      <TituloSecao>{t.contato.titulo}</TituloSecao>

      <ContainerContato>
        <MensagemCTA>{t.contato.mensagem}</MensagemCTA>
        <BotaoWhatsapp
          href="https://wa.me/5585996189080"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaWhatsapp />
          {t.contato.whatsapp}
        </BotaoWhatsapp>
        <RedesSociaisInfo>
          <a href="mailto:luiz_sa7@hotmail.com">luiz_sa7@hotmail.com</a>
          <a href="https://www.linkedin.com/in/luizgsn" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </RedesSociaisInfo>
        <LocalizacaoContato>{t.contato.localizacao}</LocalizacaoContato>
      </ContainerContato>
    </SecaoContato>
  );
}

export default Contato;
