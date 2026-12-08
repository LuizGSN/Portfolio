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

function Contato() {
  return (
    <SecaoContato id="contato">
      <TituloSecao>Vamos Conversar?</TituloSecao>

      <ContainerContato>
        <MensagemCTA>
          Estou buscando uma oportunidade remota em suporte técnico. Se a sua
          equipe precisa de alguém que atenda usuários com calma, documente as
          soluções e cuide da infraestrutura de TI, vamos conversar!
        </MensagemCTA>
        <BotaoWhatsapp
          href="https://wa.me/5585996189080"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaWhatsapp />
          Falar pelo WhatsApp
        </BotaoWhatsapp>
        <RedesSociaisInfo>
          <a href="mailto:luiz_sa7@hotmail.com">luiz_sa7@hotmail.com</a>
          <a href="https://www.linkedin.com/in/luizgsn" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </RedesSociaisInfo>
        <LocalizacaoContato>Fortaleza, CE · Trabalho remoto</LocalizacaoContato>
      </ContainerContato>
    </SecaoContato>
  );
}

export default Contato;
