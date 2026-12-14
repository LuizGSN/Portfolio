import styled from 'styled-components';

// Carrossel enxuto: três janelas do Sistema padronizadas — mesma
// estrutura, altura, barra de título, espaçamentos e itens. O jogo de
// cores é sempre a mesma lógica: azul (Suporte / Como eu trabalho) e
// roxo (Desenvolvimento), com o destaque acompanhando o perfil do hero
// via html[data-area='dev']. No celular as janelas deslizam com
// scroll-snap e uma espiada da próxima; no computador, grade de três.
const corte = (px) =>
  `polygon(${px}px 0, 100% 0, 100% calc(100% - ${px}px), calc(100% - ${px}px) 100%, 0 100%, 0 ${px}px)`;

const corDoTom = (theme, $tom) =>
  $tom === 'roxo' ? theme.destaque2 : theme.destaque;

const brilhoDoTom = (theme, $tom) =>
  $tom === 'roxo' ? theme.brilhoRoxo : theme.brilhoVerde;

export const SecaoHabilidades = styled.section`
  padding: 6rem 5%;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
`;

export const Trilha = styled.div`
  width: 100%;
  max-width: 1100px;
  display: flex;
  align-items: stretch;
  gap: 1rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  scrollbar-width: none;
  padding: 0.25rem 0.25rem 0.75rem;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    scroll-behavior: auto;
  }

  @media (min-width: 860px) {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    overflow: visible;
    padding: 0.25rem 0 0.75rem;
  }
`;

export const Janela = styled.article`
  flex: 0 0 min(86%, 340px);
  scroll-snap-align: start;
  display: flex;
  flex-direction: column;
  min-height: 540px;
  clip-path: ${corte(16)};
  background: ${({ theme }) => theme.superficie};
  border: 1px solid ${({ theme, $tom }) => corDoTom(theme, $tom)};
  box-shadow: ${({ theme }) => theme.sombra};
  transition: opacity 0.4s ease;

  ${({ $grupo }) =>
    $grupo === 'suporte' &&
    `
    html[data-area='dev'] & {
      opacity: 0.6;
    }
  `}

  @media (min-width: 860px) {
    flex: none;
    min-height: 560px;
  }
`;

export const BarraJanela = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 3.25rem;
  padding: 0.8rem 1.1rem;
  background: linear-gradient(
    90deg,
    ${({ theme, $tom }) => brilhoDoTom(theme, $tom)},
    transparent 75%
  );
  border-bottom: 1px solid ${({ theme, $tom }) => corDoTom(theme, $tom)};
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.texto};

  span {
    flex: none;
    color: ${({ theme, $tom }) => corDoTom(theme, $tom)};
    text-shadow: 0 0 12px ${({ theme, $tom }) => corDoTom(theme, $tom)};
  }
`;

export const CorpoJanela = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 1.1rem;
`;

export const GradeItens = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.6rem;
`;

export const ItemInventario = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  min-width: 0;
  min-height: 3.4rem;
  padding: 0.65rem 0.7rem;
  clip-path: ${corte(9)};
  background: ${({ theme }) => theme.fundo};
  border: 1px solid ${({ theme }) => theme.borda};
  color: ${({ theme }) => theme.texto};
  font-family: ${({ theme }) => theme.fonteCorpo};
  font-size: 0.88rem;
  font-weight: 500;
  line-height: 1.25;
  transition: transform 0.3s ease, border-color 0.3s ease;

  svg {
    flex: none;
    font-size: 1.25rem;
    color: ${({ theme, $tom }) => corDoTom(theme, $tom)};
  }

  span {
    overflow-wrap: anywhere;
  }

  &:hover {
    transform: translateY(-2px);
    border-color: ${({ theme, $tom }) => corDoTom(theme, $tom)};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover {
      transform: none;
    }
  }
`;

export const Subgrupo = styled.div`
  & + & {
    margin-top: 1rem;
  }
`;

export const TituloSubgrupo = styled.h4`
  margin: 0 0 0.55rem;
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textoSuave};
`;

export const ListaEvidencias = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.6rem;
`;

export const ItemEvidencia = styled.div`
  display: flex;
  gap: 0.7rem;
  align-items: flex-start;
  min-height: 5.6rem;
  padding: 0.85rem 0.9rem;
  clip-path: ${corte(10)};
  background: ${({ theme }) => theme.fundo};
  border: 1px solid ${({ theme }) => theme.borda};

  svg {
    flex: none;
    margin-top: 0.15rem;
    font-size: 1.25rem;
    color: ${({ theme, $tom }) => corDoTom(theme, $tom)};
  }

  strong {
    display: block;
    color: ${({ theme }) => theme.texto};
    font-family: ${({ theme }) => theme.fonteCorpo};
    font-size: 0.95rem;
    margin-bottom: 0.25rem;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.textoSuave};
    font-family: ${({ theme }) => theme.fonteCorpo};
    font-size: 0.88rem;
    line-height: 1.45;
  }
`;

export const Controles = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-top: 0.5rem;

  @media (min-width: 860px) {
    display: none;
  }
`;

export const BotaoControle = styled.button`
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  clip-path: ${corte(9)};
  background: ${({ theme }) => theme.superficie};
  border: 1px solid ${({ theme }) => theme.destaque};
  color: ${({ theme }) => theme.destaque};
  font-size: 1rem;
  cursor: pointer;
  transition: opacity 0.3s ease, border-color 0.3s ease, color 0.3s ease;

  &:disabled {
    opacity: 0.35;
    cursor: default;
  }

  html[data-area='dev'] & {
    border-color: ${({ theme }) => theme.destaque2};
    color: ${({ theme }) => theme.destaque2};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const Pontinhos = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const Pontinho = styled.button`
  width: ${({ $ativo }) => ($ativo ? '1.6rem' : '0.6rem')};
  height: 0.6rem;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: ${({ theme, $ativo }) =>
    $ativo ? theme.destaque : theme.borda};
  cursor: pointer;
  transition: width 0.3s ease, background 0.3s ease;

  html[data-area='dev'] & {
    background: ${({ theme, $ativo }) =>
      $ativo ? theme.destaque2 : theme.borda};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
