import styled from "styled-components";

export const SecaoFormacao = styled.section`
  padding: 6rem 5%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const SubtituloFormacao = styled.p`
  width: 100%;
  max-width: 1000px;
  color: ${({ theme }) => theme.textoSuave};
  font-size: 1.05rem;
  margin-bottom: 2.5rem;
`;

export const GradeFormacao = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  width: 100%;
  max-width: 1000px;

  @media (min-width: 769px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const CartaoFormacao = styled.article`
  background: ${({ theme }) => theme.cartaoFundo} padding-box,
    ${({ theme }) => theme.cartaoBorda} border-box;
  border: 1px solid transparent;
  clip-path: polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

export const IconeFormacao = styled.span`
  color: ${({ theme }) => theme.destaque};
  font-size: 1.75rem;
  display: inline-flex;
  margin-bottom: 1rem;
`;

export const TituloFormacao = styled.h3`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 1.25rem;
  font-weight: 600;
  color: ${({ theme }) => theme.texto};
  margin-bottom: 0.35rem;
  line-height: 1.4;
`;

export const InstituicaoFormacao = styled.p`
  font-size: 1rem;
  color: ${({ theme }) => theme.destaque};
  margin-bottom: 0.75rem;
`;

export const DescricaoFormacao = styled.p`
  color: ${({ theme }) => theme.textoSuave};
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 1rem;
  flex-grow: 1;
`;

export const SeloFormacao = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.8rem;
  /* Carimbo inclinado da prévia (texto atual mantido) */
  transform: rotate(-2deg);
  border-radius: 2px;
  border: 1.5px solid transparent;
  background: ${({ theme }) => theme.cartaoFundo} padding-box,
    ${({ theme }) => theme.cartaoBorda} border-box;
  color: ${({ theme }) => theme.texto};
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  font-size: 0.85rem;
`;
