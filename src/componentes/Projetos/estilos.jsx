import styled from "styled-components";

export const SecaoProjetos = styled.section`
  padding: 6rem 5%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const SubtituloProjetos = styled.p`
  width: 100%;
  max-width: 1000px;
  color: ${({ theme }) => theme.textoSuave};
  font-size: 1.05rem;
  margin-bottom: 2.5rem;
  text-align: center;
`;

export const GradeProjetos = styled.div`
  width: 100%;
  max-width: 1000px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;

  @media (min-width: 820px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    align-items: stretch;
  }
`;

export const CartaoProjeto = styled.article`
  height: 100%;
  clip-path: polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px);
  overflow: hidden;
  background: ${({ theme }) => theme.superficie};
  border: 1px solid ${({ theme }) => theme.borda};
  box-shadow: ${({ theme }) => theme.sombra};
  display: flex;
  flex-direction: column;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.destaque};
    box-shadow: ${({ theme }) => theme.sombraElevada};
  }
`;

export const ImagemContainer = styled.div`
  height: 190px;
  overflow: hidden;
  position: relative;

  @media (min-width: 481px) {
    height: 220px;
  }

  @media (min-width: 820px) {
    height: 190px;
    min-height: 0;
  }
`;

export const NumeroProjeto = styled.span`
  position: absolute; top: 0.4rem; right: 0.9rem; z-index: 2;
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 3.4rem; font-weight: 700; line-height: 1;
  color: transparent;
  -webkit-text-stroke: 1.5px ${({ theme }) => theme.destaque};
  text-shadow: 0 0 22px ${({ theme }) => theme.brilhoVerde};
  pointer-events: none;
`;

export const ImagemProjeto = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;

  ${CartaoProjeto}:hover & {
    transform: scale(1.03);
  }
`;

export const InfoProjeto = styled.div`
  padding: 1.25rem;
  display: flex;
  flex: 1;
  flex-direction: column;

  @media (min-width: 820px) {
    padding: 1.35rem;
  }
`;

export const TituloProjeto = styled.h3`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 1.15rem;
  font-weight: 600;
  margin-bottom: 0;
  color: ${({ theme }) => theme.texto};
  line-height: 1.4;
`;

export const CabecalhoProjeto = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 0.75rem;
`;

export const TipoProjeto = styled.span`
  display: inline-flex;
  align-items: center;
  min-height: 28px;
  padding: 0.25rem 0.65rem;
  /* Carimbo inclinado da prévia (texto atual mantido) */
  border-radius: 2px;
  transform: rotate(-2deg);
  background: ${({ theme }) => theme.brilhoRoxo};
  border: 1.5px solid ${({ theme }) => theme.destaque2};
  color: ${({ theme }) => theme.destaque2};
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

export const BlocosEstudo = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0;

  @media (min-width: 820px) {
    gap: 0.15rem;
  }
`;

export const BlocoEstudo = styled.div`
  margin-bottom: 0.75rem;
`;

export const TituloBloco = styled.h4`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.destaque};
  margin-bottom: 0.3rem;
`;

export const TextoBloco = styled.p`
  color: ${({ theme }) => theme.textoSuave};
  font-size: 0.88rem;
  line-height: 1.55;
`;

export const NotaProjeto = styled.p`
  color: ${({ theme }) => theme.textoSuave};
  font-size: 0.85rem;
  font-style: italic;
  margin: 0.15rem 0 0.75rem;
`;

export const TagsTecnologia = styled.div`
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
`;

export const TagTecnologia = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.borda};
  color: ${({ theme }) => theme.textoSuave};
  font-size: 0.8rem;

  svg {
    font-size: 1rem;
    color: ${({ theme }) => theme.texto};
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
  transition: all 0.3s ease;

  &:hover {
    border-color: ${({ theme }) => theme.destaque};
    color: ${({ theme }) => theme.destaque};
    transform: translateY(-2px);
  }

  svg {
    font-size: 1.1rem;
  }
`;

export const ControlesCarrossel = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-top: 1.25rem;
`;

export const BotaoSeta = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.borda};
  background: transparent;
  color: ${({ theme }) => theme.texto};
  font-size: 1.25rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${({ theme }) => theme.destaque};
    color: ${({ theme }) => theme.destaque};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.destaque};
    outline-offset: 2px;
  }
`;

export const Bolinhas = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
`;

export const Bolinha = styled.button`
  width: 0.65rem;
  height: 0.65rem;
  padding: 0;
  border-radius: 50%;
  border: 1px solid
    ${({ $ativo, theme }) => ($ativo ? theme.destaque : theme.borda)};
  background: ${({ $ativo, theme }) =>
    $ativo ? theme.destaque : "transparent"};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${({ theme }) => theme.destaque};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.destaque};
    outline-offset: 2px;
  }
`;

export const Contador = styled.span`
  color: ${({ theme }) => theme.textoSuave};
  font-size: 0.9rem;
  font-weight: 600;
  min-width: 3rem;
  text-align: center;
`;
