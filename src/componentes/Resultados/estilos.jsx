import styled, { css, keyframes } from "styled-components";
const crescerBarra = keyframes`from { transform: scaleY(0); } to { transform: scaleY(1); }`;
const encherSLA = keyframes`from { width: 0; } to { width: 100%; }`;
const brilhoBarra = keyframes`
  0% { transform: translateX(-130%); }
  55%, 100% { transform: translateX(230%); }
`;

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
  background: ${({ theme }) => theme.cartaoFundo} padding-box,
    ${({ theme }) => theme.cartaoBorda} border-box;
  border: 1px solid transparent;
  clip-path: polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px);
  padding: 1.5rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  gap: 0.5rem;
  min-height: 150px;
  transition: transform 0.25s ease, border-color 0.25s ease;

  ${({ $destaque, theme }) => $destaque && `
    box-shadow: 0 0 24px ${theme.brilhoVerde}, 0 0 24px ${theme.brilhoRoxo};
  `}

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 0 24px ${({ theme }) => theme.brilhoVerde},
      0 0 24px ${({ theme }) => theme.brilhoRoxo};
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
  background: linear-gradient(90deg, ${({ theme }) => theme.destaque}, ${({ theme }) => theme.destaque2});
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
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
  background: ${({ theme }) => theme.cartaoFundo} padding-box,
    ${({ theme }) => theme.cartaoBorda} border-box;
  border: 1px solid transparent;
  clip-path: polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px);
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
  clip-path: polygon(0 8px, 8px 0, 100% 0, 100% 100%, 0 100%);
  background-image:
    repeating-linear-gradient(0deg, rgba(255,255,255,0.14) 0 5px, transparent 5px 10px),
    linear-gradient(180deg, ${({ theme }) => theme.destaque2}, ${({ theme }) => theme.destaque});
  box-shadow: 0 0 16px ${({ $pico, theme }) => ($pico ? theme.brilhoRoxo : theme.brilhoVerde)};
  transform-origin: bottom;
  /* Cresce em 1,2s só quando a seção entra na tela ($visivel) */
  @media (prefers-reduced-motion: no-preference) {
    transform: scaleY(0);
    ${({ $visivel }) =>
      $visivel &&
      css`
        animation: ${crescerBarra} 1.2s ease-out both;
      `}
  }
`;

/* Barra de SLA da prévia: enche até 100% em 1,5s com listras e brilho
   varrendo, embaixo do número 100% (sem texto novo). */
export const BarraSLA = styled.span`
  display: block;
  width: 100%;
  height: 8px;
  background: ${({ theme }) => theme.borda};
  clip-path: polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%);
  overflow: hidden;

  i {
    display: block;
    position: relative;
    overflow: hidden;
    height: 100%;
    width: 100%;
    background-image:
      repeating-linear-gradient(45deg, rgba(255,255,255,0.16) 0 6px, transparent 6px 12px),
      linear-gradient(90deg, ${({ theme }) => theme.destaque}, ${({ theme }) => theme.destaque2});
    box-shadow: 0 0 12px ${({ theme }) => theme.destaque};
  }
  i::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(100deg, transparent 20%, rgba(255,255,255,0.35) 50%, transparent 80%);
    animation: ${brilhoBarra} 2.9s ease-in-out infinite;
  }
  @media (prefers-reduced-motion: no-preference) {
    i { width: 0; }
    ${({ $visivel }) =>
      $visivel &&
      css`
        i { animation: ${encherSLA} 1.5s ease-out both; }
      `}
  }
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
