import styled, { css, keyframes } from 'styled-components';

// Carrossel coverflow (aprovado em 14/12/2026): três janelas do
// Sistema padronizadas — mesma estrutura, altura, barra de título,
// espaçamentos e itens. A janela central fica maior e em destaque; as
// das pontas, menores, apagadas e atrás, no celular e no computador.
// Padrão de card do portfólio todo (aprovado 14/12/2026): as três
// janelas são iguais, mescladas azul -> roxo em gradiente, sem
// alternar cores. O destaque dos controles acompanha o perfil do
// hero via html[data-area='dev'].
const corte = (px) =>
  `polygon(${px}px 0, 100% 0, 100% calc(100% - ${px}px), calc(100% - ${px}px) 100%, 0 100%, 0 ${px}px)`;


const cruzarParaDireita = keyframes`
  from {
    transform: translate(-50%, -50%)
      translateX(calc(var(--deslocamento) * -1)) scale(var(--escala-ponta));
    opacity: 0.45;
  }
  45% {
    opacity: 0;
  }
  to {
    transform: translate(-50%, -50%) translateX(var(--deslocamento))
      scale(var(--escala-ponta));
    opacity: 0.45;
  }
`;

const cruzarParaEsquerda = keyframes`
  from {
    transform: translate(-50%, -50%) translateX(var(--deslocamento))
      scale(var(--escala-ponta));
    opacity: 0.45;
  }
  45% {
    opacity: 0;
  }
  to {
    transform: translate(-50%, -50%)
      translateX(calc(var(--deslocamento) * -1)) scale(var(--escala-ponta));
    opacity: 0.45;
  }
`;

export const SecaoHabilidades = styled.section`
  padding: 6rem 5%;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
`;

export const Trilha = styled.div`
  position: relative;
  width: 100%;
  max-width: 1100px;
  height: 585px;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  cursor: grab;

  &:active {
    cursor: grabbing;
  }

  @media (min-width: 860px) {
    height: 605px;
  }
`;

export const Janela = styled.article`
  --deslocamento: 62%;
  --escala-ponta: 0.8;
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(80vw, 330px);
  height: 560px;
  display: flex;
  flex-direction: column;
  clip-path: ${corte(16)};
  background: ${({ theme }) => theme.cartaoFundo} padding-box,
    ${({ theme }) => theme.cartaoBorda} border-box;
  border: 1px solid transparent;
  box-shadow: ${({ theme }) => theme.sombra},
    0 0 28px ${({ theme }) => theme.brilhoVerde},
    0 0 28px ${({ theme }) => theme.brilhoRoxo};
  /* Centralizada pelo meio (translate -50%,-50%): ao escalar para a
     ponta o card não "quica" na vertical durante o giro. */
  transform: translate(-50%, -50%)
    translateX(calc(var(--deslocamento) * ${({ $posicao }) => $posicao}))
    scale(${({ $posicao }) => ($posicao === 0 ? 1 : 'var(--escala-ponta)')});
  opacity: ${({ $posicao }) => ($posicao === 0 ? 1 : 0.45)};
  z-index: ${({ $posicao }) => ($posicao === 0 ? 3 : 1)};
  cursor: ${({ $posicao }) => ($posicao === 0 ? 'default' : 'pointer')};
  will-change: transform, opacity;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.55s ease;

  /* No modo Desenvolvedor a janela de Suporte fica levemente apagada,
     sem esconder o conteúdo. */
  ${({ $grupo, $posicao }) =>
    $grupo === 'suporte' &&
    `
    html[data-area='dev'] & {
      opacity: ${$posicao === 0 ? 0.75 : 0.32};
    }
  `}

  /* No giro em ciclo, o card que troca de ponta (esquerda <-> direita)
     não atravessa a tela por trás do central: ele some e reaparece do
     outro lado, sem varrer a seção. */
  ${({ $cruzando }) =>
    $cruzando &&
    css`
      animation: ${$cruzando > 0 ? cruzarParaDireita : cruzarParaEsquerda}
        0.55s cubic-bezier(0.22, 1, 0.36, 1);
    `}

  @media (min-width: 860px) {
    --deslocamento: 82%;
    --escala-ponta: 0.82;
    width: 380px;
    height: 580px;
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
  background: ${({ theme }) => theme.cartaoBrilho};
  border-bottom: 1px solid transparent;
  border-image: ${({ theme }) => theme.cartaoBorda} 1;
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 0.98rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.texto};

  span {
    flex: none;
    background: ${({ theme }) => theme.cartaoBorda};
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
`;

export const CorpoJanela = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 1.1rem;

  /* Suporte tem menos conteúdo que Desenvolvimento: a grade fica
     centrada na vertical, com itens do mesmo tamanho dos outros
     cards, em vez de esticar ou deixar vazio só embaixo. */
  & > div:first-child:last-child {
    margin-block: auto;
  }
`;

export const GradeItens = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: 1fr;
  gap: 0.55rem;
`;

export const ItemInventario = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  min-width: 0;
  min-height: 2.9rem;
  padding: 0.55rem 0.7rem;
  clip-path: ${corte(9)};
  background: ${({ theme }) => theme.cartaoFundo} padding-box,
    ${({ theme }) => theme.cartaoBorda} border-box;
  border: 1px solid transparent;
  color: ${({ theme }) => theme.texto};
  font-family: ${({ theme }) => theme.fonteCorpo};
  font-size: 0.88rem;
  font-weight: 500;
  line-height: 1.25;
  transition: transform 0.3s ease, border-color 0.3s ease;

  svg {
    flex: none;
    font-size: 1.25rem;
    color: ${({ theme }) => theme.destaque};
  }

  span {
    overflow-wrap: anywhere;
  }

  @media (hover: hover) {
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 0 16px ${({ theme }) => theme.brilhoVerde}, 0 0 16px ${({ theme }) => theme.brilhoRoxo};
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover {
      transform: none;
    }
  }
`;

export const Subgrupo = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;

  & + & {
    margin-top: 0.8rem;
  }

  /* Front-end tem 3 fileiras; os demais, 2. A proporção mantém os
     itens com a mesma altura nos três subgrupos. */
  &:first-child {
    flex: 1.45;
  }

  & > div {
    flex: 1;
    min-height: 0;
  }
`;

export const TituloSubgrupo = styled.h4`
  margin: 0 0 0.45rem;
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textoSuave};
`;

export const ListaEvidencias = styled.div`
  flex: 1;
  margin-block: 0 !important;
  display: grid;
  grid-template-columns: 1fr;
  grid-auto-rows: 1fr;
  gap: 0.55rem;
`;

export const ItemEvidencia = styled.div`
  display: flex;
  gap: 0.7rem;
  align-items: flex-start;
  min-height: 0;
  padding: 0.85rem 0.9rem;
  clip-path: ${corte(10)};
  background: ${({ theme }) => theme.cartaoFundo} padding-box,
    ${({ theme }) => theme.cartaoBorda} border-box;
  border: 1px solid transparent;

  svg {
    flex: none;
    margin-top: 0.15rem;
    font-size: 1.25rem;
    color: ${({ theme }) => theme.destaque};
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
`;

export const BotaoControle = styled.button`
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  clip-path: ${corte(9)};
  background: ${({ theme }) => theme.cartaoFundo} padding-box,
    ${({ theme }) => theme.cartaoBorda} border-box;
  border: 1px solid transparent;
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
    $ativo ? theme.cartaoBorda : theme.borda};
  cursor: pointer;
  transition: width 0.3s ease, background 0.3s ease;

  html[data-area='dev'] & {
    background: ${({ theme, $ativo }) =>
      $ativo ? theme.cartaoBorda : theme.borda};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
