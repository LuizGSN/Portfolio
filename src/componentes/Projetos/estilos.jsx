import styled, { css, keyframes } from "styled-components";

// Carrossel coverflow de Projetos (aprovado em 14/12/2026, mesmo
// padrão das Habilidades): três janelas do Sistema padronizadas —
// mesma estrutura, altura, barra de título, capa, espaçamentos e
// botões alinhados embaixo. A janela central fica maior e em
// destaque; as das pontas, menores, apagadas e atrás, no celular e
// no computador. O jogo de cores é sempre a mesma lógica: azul
// (FinanceTrack / Keeg Store) e roxo (TaskTrack), com os controles
// acompanhando o perfil do hero via html[data-area='dev'].
const corte = (px) =>
  `polygon(${px}px 0, 100% 0, 100% calc(100% - ${px}px), calc(100% - ${px}px) 100%, 0 100%, 0 ${px}px)`;

const corDoTom = (theme, $tom) =>
  $tom === "roxo" ? theme.destaque2 : theme.destaque;

const brilhoDoTom = (theme, $tom) =>
  $tom === "roxo" ? theme.brilhoRoxo : theme.brilhoVerde;

// Cruzamento de ponta: SÓ fade de opacidade. Nada de animar
// transform atravessando a tela — no WebKit do iPhone, animação +
// transição de transform com var()/calc() sobre card com imagem
// grande fazia o card perder a centralização e fugir pro canto,
// com fantasmas semitransparentes (vídeo do Luiz, 14/12/2026).
const surgirNaPonta = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 0.45;
  }
`;

export const SecaoProjetos = styled.section`
  padding: 6rem 5%;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
`;

export const SubtituloProjetos = styled.p`
  width: 100%;
  max-width: 1000px;
  color: ${({ theme }) => theme.textoSuave};
  font-size: 1.05rem;
  margin-bottom: 2.5rem;
  text-align: center;
`;

export const Trilha = styled.div`
  position: relative;
  width: 100%;
  max-width: 1100px;
  height: 510px;
  overflow: hidden;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  cursor: grab;

  &:active {
    cursor: grabbing;
  }

  @media (min-width: 860px) {
    height: 525px;
  }
`;

export const Janela = styled.article`
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(76vw, 330px);
  height: 485px;
  display: flex;
  flex-direction: column;
  /* Sem clip-path, will-change nem backface-visibility no card
     animado: essa combinação com imagem grande força repintura a
     cada frame no WebKit e gera os fantasmas do giro. A janela
     mantém borda, fundo e sombra; cantos levemente arredondados. */
  border-radius: 6px;
  background: ${({ theme }) => theme.superficie};
  border: 1px solid ${({ theme, $tom }) => corDoTom(theme, $tom)};
  box-shadow: ${({ theme }) => theme.sombra};
  /* Transform com valores literais por posição, sem var()/calc():
     o WebKit interpola mal variáveis CSS dentro de transform em
     transição, e o card perdia o translate(-50%,-50%). */
  transform: ${({ $posicao }) =>
    $posicao === 0
      ? "translate(-50%, -50%) translateX(0%) scale(1)"
      : `translate(-50%, -50%) translateX(${$posicao * 58}%) scale(0.8)`};
  opacity: ${({ $posicao }) => ($posicao === 0 ? 1 : 0.45)};
  z-index: ${({ $posicao }) => ($posicao === 0 ? 3 : 1)};
  cursor: ${({ $posicao }) => ($posicao === 0 ? "default" : "pointer")};
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.45s ease;

  /* Card que troca de ponta: já nasce na ponta nova, sem transição
     de transform (não atravessa a tela) e só surge com fade. */
  ${({ $cruzando }) =>
    $cruzando &&
    css`
      transition: none;
      animation: ${surgirNaPonta} 0.45s ease;
    `}

  @media (min-width: 860px) {
    width: 380px;
    height: 500px;
    transform: ${({ $posicao }) =>
      $posicao === 0
        ? "translate(-50%, -50%) translateX(0%) scale(1)"
        : `translate(-50%, -50%) translateX(${$posicao * 82}%) scale(0.82)`};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    animation: none;
  }
`;

export const BarraJanela = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  height: 3.25rem;
  flex: none;
  padding: 0 1.1rem;
  white-space: nowrap;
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

export const CapaProjeto = styled.div`
  height: 148px;
  flex: none;
  overflow: hidden;
`;

export const ImagemProjeto = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
  -webkit-user-drag: none;
`;

export const CorpoJanela = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 1.1rem;
`;

export const DescricaoProjeto = styled.p`
  min-height: 4.6rem;
  margin: 0 0 1rem;
  color: ${({ theme }) => theme.textoSuave};
  font-family: ${({ theme }) => theme.fonteCorpo};
  font-size: 0.92rem;
  line-height: 1.55;

  strong {
    color: ${({ theme }) => theme.texto};
  }
`;

export const TagsTecnologia = styled.div`
  display: flex;
  align-content: flex-start;
  gap: 0.4rem;
  flex-wrap: wrap;
  min-height: 4.4rem;
`;

export const TagTecnologia = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  height: fit-content;
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.borda};
  color: ${({ theme }) => theme.textoSuave};
  font-size: 0.8rem;

  svg {
    font-size: 1rem;
    color: ${({ theme, $tom }) => corDoTom(theme, $tom)};
  }
`;

export const BotoesAcao = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-top: auto;
  padding-top: 1rem;
  flex-wrap: wrap;
`;

export const BotaoLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.borda};
  color: ${({ theme }) => theme.texto};
  font-weight: 500;
  font-size: 0.85rem;
  text-decoration: none;
  pointer-events: ${({ $central }) => ($central ? "auto" : "none")};
  transition: border-color 0.3s ease, color 0.3s ease, transform 0.3s ease;

  @media (hover: hover) {
    &:hover {
      border-color: ${({ theme, $tom }) => corDoTom(theme, $tom)};
      color: ${({ theme, $tom }) => corDoTom(theme, $tom)};
      transform: translateY(-2px);
    }
  }

  svg {
    font-size: 1.1rem;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover {
      transform: none;
    }
  }
`;

export const Controles = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-top: 0.5rem;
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
  width: ${({ $ativo }) => ($ativo ? "1.6rem" : "0.6rem")};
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
