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
`;

// Carrossel de projetos: um case study em destaque por vez, com setas,
// bolinhas e contador 1 / 3 — sem a grade que deixava o terceiro projeto
// sozinho com um buraco do lado, e sem empilhar os 3 cards de uma vez.
export const Carrossel = styled.div`
  width: 100%;
  max-width: 1000px;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.destaque};
    outline-offset: 2px;
    border-radius: 14px;
  }
`;

export const JanelaCarrossel = styled.div`
  overflow: hidden;
  border-radius: 14px;
`;

export const TrilhoCarrossel = styled.div`
  display: flex;
  transform: translateX(${({ $indice }) => -$indice * 100}%);
  transition: transform 0.5s ease;
`;

export const SlideProjeto = styled.div`
  flex: 0 0 100%;
  min-width: 0;
  visibility: ${({ $ativo }) => ($ativo ? "visible" : "hidden")};
  transition: visibility 0s ${({ $ativo }) => ($ativo ? "0s" : "0.5s")};
`;

export const CartaoProjeto = styled.article`
  border-radius: 14px;
  overflow: hidden;
  background: ${({ theme }) => theme.superficie};
  border: 1px solid ${({ theme }) => theme.borda};
  transition: transform 0.3s ease, border-color 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.destaque};
  }

  @media (min-width: 820px) {
    display: grid;
    grid-template-columns: minmax(280px, 0.95fr) minmax(0, 1.05fr);
  }
`;

export const ImagemContainer = styled.div`
  height: 190px;
  overflow: hidden;

  @media (min-width: 481px) {
    height: 220px;
  }

  @media (min-width: 820px) {
    height: 100%;
    min-height: 420px;
  }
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

  @media (min-width: 820px) {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 2rem;
  }
`;

export const TituloProjeto = styled.h3`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 1.15rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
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
  border-radius: 999px;
  background: ${({ theme }) => theme.brilhoVerde};
  border: 1px solid ${({ theme }) => theme.destaque};
  color: ${({ theme }) => theme.destaque};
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
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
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
  font-size: 0.92rem;
  line-height: 1.5;
`;

export const NotaProjeto = styled.p`
  color: ${({ theme }) => theme.textoSuave};
  font-size: 0.85rem;
  font-style: italic;
  margin-bottom: 0.75rem;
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
  margin-top: 1rem;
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
