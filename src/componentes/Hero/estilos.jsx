import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Glitch bem visível no estilo Codewonders: ciclo de 4s com três rajadas
// longas por ciclo (cerca de 0,5s visível cada), deslocamento RGB de 4px
// com opacidade 0.9 e um leve efeito de fatia (clip-path) na rajada do
// meio. No celular o toque no título também dispara o efeito (:active),
// já que não existe hover. O respeito a prefers-reduced-motion continua
// valendo pela regra global em EstiloGlobal, que desliga as animações
// nesse caso.
const glitch = keyframes`
  0%, 5% {
    text-shadow: none;
    transform: translateX(0);
    clip-path: inset(0 0 0 0);
  }
  6% {
    text-shadow: 4px 0 rgba(255, 0, 128, 0.9), -4px 0 rgba(0, 255, 255, 0.9);
    transform: translateX(2px);
  }
  10% {
    text-shadow: -4px 0 rgba(255, 0, 128, 0.9), 4px 0 rgba(0, 255, 255, 0.9);
    transform: translateX(-2px);
  }
  14% {
    text-shadow: 4px 0 rgba(255, 0, 128, 0.9), -4px 0 rgba(0, 255, 255, 0.9);
    transform: translateX(2px);
  }
  18%, 41% {
    text-shadow: none;
    transform: translateX(0);
    clip-path: inset(0 0 0 0);
  }
  42% {
    text-shadow: 4px 0 rgba(255, 0, 128, 0.9), -4px 0 rgba(0, 255, 255, 0.9);
    transform: translateX(2px);
    clip-path: inset(12% 0 58% 0);
  }
  46% {
    text-shadow: -4px 0 rgba(255, 0, 128, 0.9), 4px 0 rgba(0, 255, 255, 0.9);
    transform: translateX(-2px);
    clip-path: inset(62% 0 8% 0);
  }
  50% {
    text-shadow: 4px 0 rgba(255, 0, 128, 0.9), -4px 0 rgba(0, 255, 255, 0.9);
    transform: translateX(2px);
    clip-path: inset(30% 0 40% 0);
  }
  54%, 73% {
    text-shadow: none;
    transform: translateX(0);
    clip-path: inset(0 0 0 0);
  }
  74% {
    text-shadow: 4px 0 rgba(255, 0, 128, 0.9), -4px 0 rgba(0, 255, 255, 0.9);
    transform: translateX(2px);
  }
  78% {
    text-shadow: -4px 0 rgba(255, 0, 128, 0.9), 4px 0 rgba(0, 255, 255, 0.9);
    transform: translateX(-2px);
  }
  82% {
    text-shadow: 4px 0 rgba(255, 0, 128, 0.9), -4px 0 rgba(0, 255, 255, 0.9);
    transform: translateX(2px);
  }
  86%, 100% {
    text-shadow: none;
    transform: translateX(0);
    clip-path: inset(0 0 0 0);
  }
`;

export const SecaoHero = styled.section`
  min-height: 100dvh;
  display: flex;
  align-items: center;
  padding: 7rem 5% 4rem;
  position: relative;
  overflow: hidden;
`;

export const HeroContainer = styled.div`
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
`;

export const ConteudoHero = styled.div`
  position: relative;
  z-index: 1;
  animation: ${fadeIn} 1s ease-out forwards;
`;

export const KickerHero = styled.p`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: clamp(0.78rem, 2.6vw, 0.95rem);
  font-weight: 600;
  letter-spacing: 0.22em;
  line-height: 1.6;
  text-transform: uppercase;
  color: ${({ theme }) => theme.destaque};
  margin-bottom: 1rem;
`;

export const TituloHero = styled.h1`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: clamp(2.6rem, 8vw, 4.5rem);
  font-weight: 700;
  letter-spacing: 0.12em;
  line-height: 1.05;
  color: ${({ theme }) => theme.texto};
  margin-bottom: 1.75rem;
  animation: ${glitch} 4s infinite;

  &:hover,
  &:active {
    animation: ${glitch} 0.8s infinite;
  }
`;

export const TextoHero = styled.p`
  font-size: clamp(1.05rem, 2vw, 1.25rem);
  line-height: 1.7;
  color: ${({ theme }) => theme.textoSuave};
  max-width: 640px;
  margin-bottom: 2rem;

  a {
    color: ${({ theme }) => theme.texto};
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    border-bottom: 2px solid ${({ theme }) => theme.destaque};

    &:hover {
      color: ${({ theme }) => theme.destaque};
    }
  }
`;

export const AcoesHero = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

export const BotaoHero = styled.button`
  padding: 0.9rem 1.8rem;
  background: ${({ theme }) => theme.destaque};
  color: ${({ theme }) => theme.fundo};
  border: 1px solid ${({ theme }) => theme.destaque};
  border-radius: 50px;
  font-family: ${({ theme }) => theme.fonteCorpo};
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;

  &:hover {
    filter: brightness(1.06);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(1px);
  }

  svg {
    transition: transform 0.3s ease;
    margin-right: 8px;
  }

  &:hover svg {
    transform: scale(1.1);
  }
`;

export const LinkVerMais = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.9rem 1.5rem;
  border: 1px solid ${({ theme }) => theme.borda};
  border-radius: 50px;
  background: transparent;
  color: ${({ theme }) => theme.texto};
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${({ theme }) => theme.destaque};
    color: ${({ theme }) => theme.destaque};
  }
`;

export const RedesSociais = styled.div`
  display: flex;
  gap: 1.5rem;
  margin-top: 2rem;
`;

export const IconeRedeSocial = styled.a`
  color: ${({ theme }) => theme.textoSuave};
  font-size: 1.6rem;
  transition: all 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.destaque};
    transform: translateY(-3px);
  }
`;

// Marca d'água gigante no canto inferior esquerdo, fixa na janela como o
// "CW." do Codewonders: acompanha a rolagem em todas as seções, sempre
// atrás do conteúdo (z-index 0, #root tem z-index 1). No celular fica
// menor, com opacidade 0.07 para continuar visível sem atrapalhar a
// leitura. Nenhum ancestral tem transform, então o fixed vale também no
// celular (o fadeIn com transform está num elemento irmão, não ancestral).
export const MarcaDagua = styled.span`
  position: fixed;
  left: -1rem;
  bottom: -1.5rem;
  z-index: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(7rem, 24vw, 14rem);
  font-weight: 700;
  line-height: 0.8;
  color: ${({ theme }) => theme.texto};
  opacity: 0.07;
  pointer-events: none;
  user-select: none;

  @media (min-width: 769px) {
    font-size: clamp(10rem, 32vw, 22rem);
    opacity: 0.05;
    bottom: -5rem;
  }
`;
