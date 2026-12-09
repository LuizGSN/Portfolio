import styled from 'styled-components';

// Título de seção compartilhado (antes copiado e colado em 5 arquivos).
// Centralizado em todas as seções: fica alinhado com o conteúdo
// centralizado das seções (Experiência, Habilidades, Projetos, Contato)
// e com o texto do Sobre, que já é centralizado no celular.
const TituloSecao = styled.h2`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: clamp(1.6rem, 3vw, 2.25rem);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-align: center;
  color: ${({ theme }) => theme.texto};
  margin-bottom: 2.5rem;

  &::after {
    content: '';
    display: block;
    width: 56px;
    height: 3px;
    background: ${({ theme }) => theme.destaque};
    margin: 1rem auto 0;
    border-radius: 2px;
  }
`;

export default TituloSecao;
