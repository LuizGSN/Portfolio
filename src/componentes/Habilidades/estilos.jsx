import styled from 'styled-components';

export const SecaoHabilidades = styled.section`
  padding: 6rem 5%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const ContainerGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  width: 100%;
  max-width: 1000px;
  align-items: stretch;

  @media (min-width: 769px) {
    grid-template-columns: 1fr 1fr;
  }
`;

// Coluna em flex para que as listas de skills ocupem a altura disponível:
// o grupo Suporte & Infraestrutura distribui os itens por toda a altura
// do cartão (space-evenly), e a lista de Soft Skills usa 1 coluna no
// desktop (6 fileiras) com espaçamento normal, para preencher o cartão
// sem deixar faixa vazia nem vazio entre as fileiras.
export const Coluna = styled.div`
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  background: ${({ theme }) => theme.superficie};
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.borda};

  h3 {
    font-family: ${({ theme }) => theme.fonteDisplay};
    font-size: 1.25rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.texto};
    margin-bottom: 2rem;
    text-align: center;
    position: relative;

    &::after {
      content: '';
      display: block;
      width: 48px;
      height: 3px;
      background: ${({ theme }) => theme.destaque};
      margin: 1rem auto 0;
    }
  }

  h3:not(:first-child) {
    margin-top: 2.5rem;
  }

  @media (min-width: 769px) {
    padding: 2rem;
  }
`;

export const GridHardSkills = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 1rem;
  justify-items: center;
`;

export const IconeHardSkill = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  font-weight: 500;
  color: ${({ theme }) => theme.texto};
  padding: 1rem;
  border-radius: 12px;
  background: ${({ theme }) => theme.fundo};
  border: 1px solid ${({ theme }) => theme.borda};
  transition: transform 0.3s ease, color 0.3s ease, border-color 0.3s ease;

  svg {
    font-size: 2.5rem;
    color: ${({ theme }) => theme.texto};
    transition: color 0.3s ease;
  }

  &:hover {
    transform: scale(1.05);
    color: ${({ theme }) => theme.destaque};
    border-color: ${({ theme }) => theme.destaque};

    svg {
      color: ${({ theme }) => theme.destaque};
    }
  }
`;

export const ListaSkills = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
  width: 100%;
  justify-content: center;
  text-align: center;
  flex: 1;
  align-content: space-evenly;
`;

// Lista de Soft Skills: no desktop usa 1 coluna (6 fileiras), com
// espaçamento normal entre as fileiras, para preencher a altura do cartão
// sem o vazio que o space-evenly criava entre elas. No celular continua
// igual à ListaSkills (1 coluna por largura, sem mudança visual).
export const ListaSoftSkills = styled(ListaSkills)`
  @media (min-width: 769px) {
    grid-template-columns: 1fr;
    align-content: start;
  }
`;

export const ItemSkill = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  font-size: 1rem;
  font-weight: 500;
  color: ${({ theme }) => theme.texto};
  padding: 1rem;
  border-radius: 12px;
  background: ${({ theme }) => theme.fundo};
  border: 1px solid ${({ theme }) => theme.borda};
  transition: transform 0.3s ease, color 0.3s ease, border-color 0.3s ease;

  svg {
    font-size: 1.5rem;
    color: ${({ theme }) => theme.texto};
  }

  &:hover {
    transform: scale(1.03);
    color: ${({ theme }) => theme.destaque};
    border-color: ${({ theme }) => theme.destaque};

    svg {
      color: ${({ theme }) => theme.destaque};
    }
  }
`;
