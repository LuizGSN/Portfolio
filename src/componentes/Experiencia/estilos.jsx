import styled from 'styled-components';

export const SecaoExperiencia = styled.section`
  min-height: 100vh;
  padding: 3% 5%;
  background-color: var(--cor-fundo);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

export const TituloSecao = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 4rem;
  text-align: center;
  color: var(--cor-primaria);
  position: relative;

  &::after {
    content: '';
    display: block;
    width: 80px;
    height: 4px;
    background: var(--cor-destaque);
    margin: 1rem auto 0;
    border-radius: 2px;
  }

  @media (max-width: 768px) {
    font-size: 2rem;
    margin-bottom: 3rem;
  }
`;

export const LinhaTempo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 100%;
  max-width: 900px;
`;

export const ItemExperiencia = styled.article`
  background: var(--cor-secundaria);
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 3px 30px rgba(0, 0, 0, 0.08);
  border-left: 4px solid var(--cor-destaque);
`;

export const CargoExperiencia = styled.h3`
  font-size: 1.5rem;
  color: var(--cor-primaria);
  margin-bottom: 0.25rem;
`;

export const EmpresaExperiencia = styled.p`
  font-size: 1.1rem;
  color: var(--cor-destaque);
  margin-bottom: 0.25rem;
`;

export const PeriodoExperiencia = styled.p`
  font-size: 1rem;
  color: var(--cor-primaria);
  opacity: 0.8;
  margin-bottom: 1rem;
`;

export const ListaExperiencia = styled.ul`
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  color: var(--cor-primaria);
  font-size: 1.05rem;
  line-height: 1.5;
`;
