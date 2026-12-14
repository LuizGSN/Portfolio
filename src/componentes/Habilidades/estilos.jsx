import styled from 'styled-components';

export const SecaoHabilidades = styled.section`
  padding: 6rem 5%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

// Habilidades em abas: um grupo por vez, sem colunas lado a lado com
// alturas diferentes — não sobra faixa vazia nem cartão mais curto.
export const Abas = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  justify-content: center;
  width: 100%;
  max-width: 1000px;
  margin-bottom: 2rem;
`;

export const BotaoAba = styled.button`
  padding: 0.7rem 1.4rem;
  clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
  border: 1px solid ${({ theme }) => theme.borda};
  background: transparent;
  color: ${({ theme }) => theme.textoSuave};
  font-family: ${({ theme }) => theme.fonteCorpo};
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.texto};
    border-color: ${({ theme }) => theme.destaque};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.destaque};
    outline-offset: 2px;
  }

  ${({ $ativo, theme }) =>
    $ativo &&
    `
    color: ${theme.fundo};
    background: ${theme.destaque};
    border-color: ${theme.destaque};
  `}
`;

export const PainelAba = styled.div`
  width: 100%;
  max-width: 1000px;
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
  clip-path: polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px);
  background: ${({ theme }) => theme.fundo};
  border: 1px solid ${({ theme }) => theme.borda};
  transition: transform 0.3s ease, color 0.3s ease, border-color 0.3s ease;

  svg {
    font-size: 2rem;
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
`;

// Lista de Soft Skills: no desktop usa 2 colunas (3 fileiras), para os
// 6 itens preencherem o painel sem fileira solitária. No celular é
// 1 coluna, como a lista base.
export const ListaSoftSkills = styled(ListaSkills)`
  @media (min-width: 769px) {
    grid-template-columns: repeat(2, 1fr);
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
  clip-path: polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px);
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
