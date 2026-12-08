import styled from 'styled-components';

export const SecaoExperiencia = styled.section`
  padding: 6rem 5%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const LinhaTempo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
  max-width: 1000px;
`;

export const ItemExperiencia = styled.article`
  background: ${({ theme }) => theme.superficie};
  padding: 2rem;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.borda};
  border-left: 3px solid ${({ theme }) => theme.destaque};
`;

export const CargoExperiencia = styled.h3`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 1.4rem;
  color: ${({ theme }) => theme.texto};
  margin-bottom: 0.25rem;
`;

export const EmpresaExperiencia = styled.p`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.destaque};
  margin-bottom: 0.25rem;
`;

export const PeriodoExperiencia = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.textoSuave};
  margin-bottom: 1rem;
`;

export const ListaExperiencia = styled.ul`
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  color: ${({ theme }) => theme.texto};
  font-size: 1.05rem;
  line-height: 1.5;
  list-style: disc;
`;

export const FonteExperiencia = styled.p`
  margin-top: 1rem;
  font-size: 0.9rem;
  font-style: italic;
  color: ${({ theme }) => theme.textoSuave};
`;
