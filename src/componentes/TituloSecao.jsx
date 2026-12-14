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
  counter-increment: secao;
  &::before {
    content: counter(secao, decimal-leading-zero) ' //';
    display: block;
    font-size: 0.95rem;
    letter-spacing: 0.35em;
    color: ${({ theme }) => theme.destaque};
    margin-bottom: 0.6rem;
    text-shadow: 0 0 14px ${({ theme }) => theme.destaque};
  }

  &::after {
    content: '';
    display: block;
    width: 56px;
    height: 3px;
    background: linear-gradient(90deg, ${({ theme }) => theme.destaque}, ${({ theme }) => theme.destaque2});
    box-shadow: 0 0 14px ${({ theme }) => theme.destaque};
    margin: 1rem auto 0;
    border-radius: 2px;
  }
`;

export default TituloSecao;
