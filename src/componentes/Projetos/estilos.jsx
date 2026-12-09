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

// Projetos como mini case studies: um card empilhado por projeto, com os
// três blocos (problema / o que foi feito / resultado), no lugar do
// carrossel que mostrava só um projeto por vez.
export const ListaProjetos = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 100%;
  max-width: 1000px;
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
`;

export const ImagemContainer = styled.div`
  height: 180px;
  overflow: hidden;

  @media (min-width: 481px) {
    height: 200px;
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
  padding: 1.5rem;
`;

export const TituloProjeto = styled.h3`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 1.25rem;
  color: ${({ theme }) => theme.texto};
  line-height: 1.4;
`;

export const BlocoEstudo = styled.div`
  margin-bottom: 1rem;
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
  font-size: 0.95rem;
  line-height: 1.6;
`;

export const NotaProjeto = styled.p`
  color: ${({ theme }) => theme.textoSuave};
  font-size: 0.85rem;
  font-style: italic;
  margin-bottom: 1rem;
`;

export const TagsTecnologia = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

export const TagTecnologia = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.8rem;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.borda};
  color: ${({ theme }) => theme.textoSuave};
  font-size: 0.85rem;

  svg {
    font-size: 1rem;
    color: ${({ theme }) => theme.texto};
  }
`;

export const BotoesAcao = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-top: 1.25rem;
  flex-wrap: wrap;
`;

export const BotaoLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.2rem;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.borda};
  color: ${({ theme }) => theme.texto};
  font-weight: 500;
  font-size: 0.9rem;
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
