import styled from "styled-components";

export const SecaoResultados = styled.section`
  padding: 6rem 5%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const SubtituloResultados = styled.p`
  width: 100%;
  max-width: 1000px;
  color: ${({ theme }) => theme.textoSuave};
  font-size: 1.05rem;
  margin-bottom: 2.5rem;
`;

export const GradeEstatisticas = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  width: 100%;
  max-width: 1000px;

  @media (min-width: 769px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

export const CartaoEstatistica = styled.article`
  background: ${({ theme }) => theme.superficie};
  border: 1px solid ${({ theme }) => theme.borda};
  border-radius: 12px;
  padding: 1.5rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  gap: 0.5rem;
  min-height: 150px;
  transition: transform 0.25s ease, border-color 0.25s ease;

  ${({ $destaque, theme }) => $destaque && `
    border-color: ${theme.destaque};
  `}

  &:hover {
    transform: translateY(-3px);
    border-color: ${({ theme }) => theme.destaque};
  }
`;

export const IconeEstatistica = styled.span`
  color: ${({ theme }) => theme.destaque};
  font-size: 1.5rem;
  display: inline-flex;
`;

export const NumeroEstatistica = styled.p`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: clamp(1.8rem, 5vw, 2.4rem);
  font-weight: 700;
  color: ${({ theme }) => theme.destaque};
  line-height: 1.1;
`;

export const RotuloEstatistica = styled.p`
  color: ${({ theme }) => theme.textoSuave};
  font-size: 0.95rem;
  line-height: 1.5;
`;

export const CartaoGrafico = styled.article`
  width: 100%;
  max-width: 1000px;
  margin-top: 2rem;
  background: ${({ theme }) => theme.superficie};
  border: 1px solid ${({ theme }) => theme.borda};
  border-radius: 14px;
  padding: 1.5rem;
`;

export const TituloGrafico = styled.h3`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 1.2rem;
  font-weight: 600;
  color: ${({ theme }) => theme.texto};
  margin-bottom: 0.25rem;
`;

export const LegendaGrafico = styled.p`
  color: ${({ theme }) => theme.textoSuave};
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
`;

export const GraficoBarras = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 0.5rem;

  @media (min-width: 769px) {
    gap: 1rem;
  }
`;

export const ColunaBarra = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
`;

export const ValorBarra = styled.span`
  font-weight: 600;
  font-size: 0.9rem;
  color: ${({ $pico, theme }) => ($pico ? theme.destaque : theme.texto)};
`;

export const Barra = styled.div`
  width: 100%;
  max-width: 56px;
  height: ${({ $altura }) => $altura}px;
  border-radius: 6px 6px 0 0;
  background: ${({ $pico, theme }) =>
    $pico ? theme.destaque : theme.textoSuave};
`;

export const RotuloBarra = styled.span`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.textoSuave};
`;

export const NotaGrafico = styled.p`
  margin-top: 1.25rem;
  font-size: 0.9rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.textoSuave};
`;
