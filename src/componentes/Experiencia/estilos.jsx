import styled, { keyframes } from 'styled-components';

const pulsarMarco = keyframes`
  0% { box-shadow: 0 0 14px currentColor, 0 0 0 0 rgba(56, 182, 255, 0.55); }
  70% { box-shadow: 0 0 14px currentColor, 0 0 0 11px rgba(56, 182, 255, 0); }
  100% { box-shadow: 0 0 14px currentColor, 0 0 0 0 rgba(56, 182, 255, 0); }
`;

export const SecaoExperiencia = styled.section`
  padding: 6rem 5%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const LinhaTempo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  max-width: 1000px;
  position: relative;
  padding-left: 1.4rem;
  &::before {
    content: ''; position: absolute; left: 5px; top: 8px; bottom: 8px; width: 2px;
    background: linear-gradient(180deg, ${({ theme }) => theme.destaque}, ${({ theme }) => theme.destaque2});
    box-shadow: 0 0 14px ${({ theme }) => theme.destaque};
  }
`;

export const ItemExperiencia = styled.article`
  position: relative;
  &::before {
    content: ''; position: absolute; left: calc(-1.4rem + 1px); top: 2.1rem; width: 10px; height: 10px;
    background: ${({ theme }) => theme.destaque}; transform: rotate(45deg);
    box-shadow: 0 0 14px ${({ theme }) => theme.destaque};
  }
  background: ${({ theme }) => theme.cartaoFundo} padding-box,
    ${({ theme }) => theme.cartaoBorda} border-box;
  padding: 2rem;
  clip-path: polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px);
  border: 1px solid transparent;
  border-left: 3px solid transparent;
  /* Losango do cargo atual pulsante (dotPulse da prévia) */
  &:first-child::before {
    color: ${({ theme }) => theme.destaque};
    animation: ${pulsarMarco} 1.8s ease-out infinite;
  }
`;

export const CargoExperiencia = styled.h3`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 1.4rem;
  color: ${({ theme }) => theme.texto};
  margin-bottom: 0.25rem;
`;

export const EmpresaExperiencia = styled.p`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.destaque};
  margin-bottom: 0.25rem;
`;

export const PeriodoExperiencia = styled.p`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.95rem;
  color: ${({ theme }) => theme.textoSuave};
  margin-bottom: 1rem;
`;

export const ListaExperiencia = styled.ul`
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  color: ${({ theme }) => theme.texto};
  font-size: 1.05rem;
  line-height: 1.5;
  list-style: disc;
`;

export const FonteExperiencia = styled.p`
  margin-top: 1rem;
  font-size: 0.9rem;
  font-style: italic;
  color: ${({ theme }) => theme.textoSuave};
`;
