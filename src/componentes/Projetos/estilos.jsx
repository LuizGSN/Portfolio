import styled from "styled-components";

// Estilos da seção de Projetos, reescritos do zero em 14/12/2026.
//
// Regras que esta versão segue para o giro não bugar no WebKit:
// - centralização fora do transform: left/top 50% com margens
//   negativas fixas (metade da largura/altura do card);
// - transform só com deslocamento lateral + escala, valores
//   literais por posição, uma única transition;
// - nenhuma animação por keyframes, nenhum clip-path, will-change,
//   backface-visibility ou filter no card;
// - o card que troca de ponta aparece direto, sem transição.
// Padrão de card do portfólio todo (aprovado 14/12/2026): os três
// cards são iguais, escuros com borda azul luminosa (paleta Janela do Sistema). Botões
// "Ver projeto"/"GitHub" ficam sobre a capa, translúcidos.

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

export const Palco = styled.div`
  position: relative;
  width: 100%;
  max-width: 1100px;
  height: 492px;
  overflow: hidden;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  cursor: grab;

  &:active {
    cursor: grabbing;
  }

  @media (min-width: 860px) {
    height: 502px;
  }
`;

export const Janela = styled.article`
  position: absolute;
  left: 50%;
  top: 50%;
  width: min(78vw, 340px);
  height: 467px;
  /* Metade da largura/altura: centraliza sem usar o transform. */
  margin-left: calc(min(78vw, 340px) / -2);
  margin-top: -233.5px;
  display: flex;
  flex-direction: column;
  border-radius: 6px;
  overflow: hidden;
  background: ${({ theme }) => theme.cartaoFundo} padding-box,
    ${({ theme }) => theme.cartaoBorda} border-box;
  border: 1px solid transparent;
  box-shadow: ${({ theme }) => theme.sombra},
    0 0 28px ${({ theme }) => theme.brilhoVerde},
    0 0 28px ${({ theme }) => theme.brilhoRoxo};
  /* Com 4 projetos, a posição 2 é o card escondido atrás do central. */
  transform: ${({ $posicao }) =>
    $posicao === 0
      ? "translateX(0%) scale(1)"
      : $posicao === 2
        ? "translateX(0%) scale(0.8)"
        : `translateX(${$posicao * 58}%) scale(0.8)`};
  opacity: ${({ $posicao }) => ($posicao === 0 ? 1 : $posicao === 2 ? 0 : 0.45)};
  z-index: ${({ $posicao }) => ($posicao === 0 ? 3 : $posicao === 2 ? 0 : 1)};
  pointer-events: ${({ $posicao }) => ($posicao === 2 ? "none" : "auto")};
  cursor: ${({ $posicao }) => ($posicao === 0 ? "default" : "pointer")};
  transition: ${({ $semAnimacao }) =>
    $semAnimacao
      ? "none"
      : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease"};

  @media (min-width: 860px) {
    width: 380px;
    height: 477px;
    margin-left: -190px;
    margin-top: -238.5px;
    transform: ${({ $posicao }) =>
      $posicao === 0
        ? "translateX(0%) scale(1)"
        : $posicao === 2
          ? "translateX(0%) scale(0.82)"
          : `translateX(${$posicao * 82}%) scale(0.82)`};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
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
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: 0.06em;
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

export const CapaProjeto = styled.div`
  position: relative;
  height: 148px;
  flex: none;
  overflow: hidden;

  /* Véu na base da capa para os botões translúcidos lerem bem
     sobre qualquer imagem. */
  &::after {
    content: "";
    position: absolute;
    inset: auto 0 0;
    height: 64px;
    background: linear-gradient(180deg, transparent, rgba(4, 7, 15, 0.45));
    pointer-events: none;
  }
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
    color: ${({ theme }) => theme.destaque};
  }
`;

/* Botões sobre a imagem de capa (aprovado 14/12/2026). */
export const BotoesAcao = styled.div`
  position: absolute;
  left: 0.9rem;
  right: 0.9rem;
  bottom: 0.75rem;
  z-index: 2;
  display: flex;
  justify-content: center;
  gap: 0.6rem;
  flex-wrap: wrap;
`;

export const BotaoLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 999px;
  /* Vidro bem translúcido com borda em gradiente discreta
     (suavizado a pedido do Luiz). Blur leve (8px): translucidez
     sem custo pesado no WebKit; sombra mantém o texto legível. */
  background:
    linear-gradient(135deg, rgba(56, 182, 255, 0.12), rgba(4, 7, 15, 0.28) 55%, rgba(191, 233, 255, 0.10)) padding-box,
    ${({ theme }) => theme.cartaoBorda} border-box;
  border: 1px solid transparent;
  backdrop-filter: blur(8px) saturate(1.2);
  -webkit-backdrop-filter: blur(8px) saturate(1.2);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.85rem;
  text-decoration: none;
  text-shadow: 0 1px 8px rgba(4, 7, 15, 0.9);
  pointer-events: ${({ $central }) => ($central ? "auto" : "none")};
  transition: box-shadow 0.3s ease;

  @media (hover: hover) {
    &:hover {
      box-shadow: 0 0 18px ${({ theme }) => theme.brilhoVerde},
        0 0 18px ${({ theme }) => theme.brilhoRoxo};
    }
  }

  svg {
    font-size: 1.1rem;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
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
  border-radius: 6px;
  background: ${({ theme }) => theme.cartaoFundo} padding-box,
    ${({ theme }) => theme.cartaoBorda} border-box;
  border: 1px solid transparent;
  color: ${({ theme }) => theme.destaque};
  font-size: 1rem;
  cursor: pointer;
  transition: border-color 0.3s ease, color 0.3s ease;

  html[data-area="dev"] & {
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
    $ativo ? theme.cartaoBorda : theme.borda};
  cursor: pointer;
  transition: width 0.3s ease, background 0.3s ease;

  html[data-area="dev"] & {
    background: ${({ theme, $ativo }) =>
      $ativo ? theme.cartaoBorda : theme.borda};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;
