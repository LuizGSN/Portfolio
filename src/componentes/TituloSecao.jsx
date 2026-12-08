import styled from 'styled-components';

// Título de seção compartilhado (antes copiado e colado em 5 arquivos).
const TituloSecao = styled.h2`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: clamp(1.6rem, 3vw, 2.25rem);
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  text-align: left;
  color: ${({ theme }) => theme.texto};
  margin-bottom: 3rem;

  &::after {
    content: '';
    display: block;
    width: 56px;
    height: 3px;
    background: ${({ theme }) => theme.destaque};
    margin-top: 1rem;
    border-radius: 2px;
  }
`;

export default TituloSecao;
