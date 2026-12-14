import styled from 'styled-components';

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
