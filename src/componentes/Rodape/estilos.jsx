import styled from 'styled-components';

export const ContainerRodape = styled.footer`
  padding: 2rem 5%;
  background: transparent;
  color: ${({ theme }) => theme.textoSuave};
  border-top: 1px solid ${({ theme }) => theme.borda};
`;

export const ConteudoRodape = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const LinksRedeSocial = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

export const LinkSocial = styled.a`
  color: ${({ theme }) => theme.textoSuave};
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.6rem 1.1rem;
  clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
  border: 1px solid ${({ theme }) => theme.borda};
  background: ${({ theme }) => theme.superficie};
  font-size: 0.9rem;

  &:hover {
    color: ${({ theme }) => theme.destaque};
    border-color: ${({ theme }) => theme.destaque};
    transform: translateY(-3px);
  }
`;

export const Creditos = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.textoSuave};
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1.5rem;
  text-align: center;
`;
