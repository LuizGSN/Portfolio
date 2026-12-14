import styled, { keyframes } from 'styled-components';

const brilhoContato = keyframes`
  from { box-shadow: inset 0 0 30px ${({ theme }) => theme.brilhoVerde}, 0 0 24px ${({ theme }) => theme.brilhoVerde}; }
  to { box-shadow: inset 0 0 70px ${({ theme }) => theme.brilhoRoxo}, 0 0 44px ${({ theme }) => theme.brilhoRoxo}; }
`;
const pulsarCTA = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.45); }
  70% { box-shadow: 0 0 0 14px rgba(37, 211, 102, 0); }
  100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
`;

export const SecaoContato = styled.section`
  padding: 6rem 5%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

export const ContainerContato = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  /* Janela do Sistema com brilho respirando (partyGlow da prévia) */
  background: ${({ theme }) => theme.cartaoFundo} padding-box,
    ${({ theme }) => theme.cartaoBorda} border-box;
  border: 1px solid transparent;
  clip-path: polygon(18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 18px);
  position: relative;
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    animation: ${brilhoContato} 3.4s ease-in-out infinite alternate;
  }
`;

export const MensagemCTA = styled.p`
  font-size: 1.2rem;
  line-height: 1.6;
  margin-bottom: 2.5rem;
  color: ${({ theme }) => theme.texto};
  font-weight: 500;
`;

export const BotaoWhatsapp = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1rem 2.5rem;
  background: ${({ theme }) => theme.whatsapp};
  color: white;
  clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);
  text-decoration: none;
  font-weight: 600;
  margin: 2rem auto;
  transition: all 0.3s ease;
  animation: ${pulsarCTA} 2.6s ease-out infinite;

  svg {
    font-size: 1.5rem;
  }

  &:hover {
    filter: brightness(0.85);
    transform: translateY(-3px);
  }
`;

export const RedesSociaisInfo = styled.p`
  color: ${({ theme }) => theme.texto};
  font-size: 0.85rem;
  margin-top: 1.2rem;
  text-align: center;

  a {
    margin: 0 0.75rem;
    border-bottom: 1px solid ${({ theme }) => theme.destaque};

    &:hover {
      color: ${({ theme }) => theme.destaque};
    }
  }

  @media (min-width: 769px) {
    font-size: 0.95rem;
    margin-top: 1.5rem;
  }
`;

export const LocalizacaoContato = styled.p`
  margin-top: 1.5rem;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.textoSuave};
`;
