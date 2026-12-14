import styled from 'styled-components';

export const SecaoSobre = styled.section`
  padding: 6rem 5%;
  display: flex;
  align-items: center;
`;

export const ContainerSobre = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  width: 100%;
`;

export const ConteudoSobre = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: center;

  @media (min-width: 769px) {
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
  }
`;

export const TextoSobre = styled.div`
  text-align: center;

  p {
    margin-bottom: 1.8rem;
    line-height: 1.8;
    color: ${({ theme }) => theme.texto};
    font-size: 1.1rem;
  }

  .underline {
    text-decoration: underline;
    text-decoration-color: ${({ theme }) => theme.destaque};
    text-underline-offset: 4px;
    font-weight: 500;
  }

  @media (min-width: 769px) {
    text-align: left;
  }
`;

export const Highlights = styled.div`
  background: ${({ theme }) => theme.cartaoFundo} padding-box,
    ${({ theme }) => theme.cartaoBorda} border-box;
  padding: 15px;
  clip-path: polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px);
  margin: 20px 0;
  border: 1px solid transparent;
  border-left: 3px solid transparent;

  p {
    margin: 10px 0;
    font-size: 0.95em;
    color: ${({ theme }) => theme.texto};
    display: flex;
    align-items: center;
    gap: 8px;

    &::before {
      content: '•';
      color: ${({ theme }) => theme.destaque};
      font-weight: bold;
    }
  }

  hr {
    border: 1px solid ${({ theme }) => theme.borda};
    margin: 15px 0;
  }
`;

export const ImagemSobre = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  order: -1;
  margin-bottom: 2rem;

  img {
    width: 100%;
    max-width: 280px;
    clip-path: polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px);
    border: 1px solid transparent;
    background: ${({ theme }) => theme.cartaoBorda} border-box;
    transition: transform 0.3s ease;

    &:hover {
      transform: translateY(-5px);
    }
  }

  @media (min-width: 769px) {
    order: 0;
    margin-bottom: 0;

    img {
      max-width: 440px;
    }
  }
`;
