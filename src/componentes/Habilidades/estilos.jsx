import styled from 'styled-components';

// Inventário enxuto: uma janela única do Sistema, sem abas. O grupo em
// destaque acompanha o perfil escolhido no hero — Suporte em azul,
// Desenvolvedor em roxo (html[data-area='dev']) — sem esconder nada.
const corte = (px) =>
  `polygon(${px}px 0, 100% 0, 100% calc(100% - ${px}px), calc(100% - ${px}px) 100%, 0 100%, 0 ${px}px)`;

export const SecaoHabilidades = styled.section`
  padding: 6rem 5%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Subtitulo = styled.p`
  max-width: 720px;
  margin: -1.25rem 0 2rem;
  text-align: center;
  color: ${({ theme }) => theme.textoSuave};
  font-family: ${({ theme }) => theme.fonteCorpo};
  line-height: 1.6;
`;

export const JanelaInventario = styled.div`
  width: 100%;
  max-width: 1000px;
  clip-path: ${corte(18)};
  background: ${({ theme }) => theme.superficie};
  border: 1px solid ${({ theme }) => theme.borda};
  box-shadow: ${({ theme }) => theme.sombra};
  padding: 0 1.25rem 1.5rem;

  @media (min-width: 769px) {
    padding: 0 2rem 2rem;
  }
`;

export const BarraJanela = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
  margin: 0 -1.25rem 1.5rem;
  padding: 0.8rem 1.25rem;
  background: linear-gradient(90deg, ${({ theme }) => theme.brilhoVerde}, transparent 70%);
  border-bottom: 1px solid ${({ theme }) => theme.borda};
  font-family: ${({ theme }) => theme.fonteDisplay};
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.texto};

  span {
    color: ${({ theme }) => theme.destaque};
    font-weight: 700;
    text-shadow: 0 0 12px ${({ theme }) => theme.destaque};
  }

  small {
    margin-left: auto;
    color: ${({ theme }) => theme.textoSuave};
    font-family: ${({ theme }) => theme.fonteCorpo};
    letter-spacing: normal;
    text-transform: none;
  }

  html[data-area='dev'] & {
    background: linear-gradient(90deg, ${({ theme }) => theme.brilhoRoxo}, transparent 70%);

    span {
      color: ${({ theme }) => theme.destaque2};
      text-shadow: 0 0 12px ${({ theme }) => theme.destaque2};
    }
  }

  @media (min-width: 769px) {
    margin: 0 -2rem 1.75rem;
    padding: 0.9rem 2rem;
  }
`;

export const Grupo = styled.div`
  padding: 1.25rem 0;
  transition: opacity 0.4s ease;

  & + & {
    border-top: 1px solid ${({ theme }) => theme.borda};
  }

  ${({ $destaque }) =>
    $destaque === 'dev' &&
    `
    html[data-area='dev'] & {
      opacity: 1;
    }
  `}

  ${({ $destaque }) =>
    $destaque === 'suporte' &&
    `
    html[data-area='dev'] & {
      opacity: 0.55;
    }
  `}
`;

export const CabecalhoGrupo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

export const TituloGrupo = styled.h3`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: clamp(1.2rem, 2.5vw, 1.5rem);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.texto};
  margin: 0;
`;

export const SeloGrupo = styled.span`
  display: inline-block;
  padding: 0.2rem 0.65rem;
  clip-path: ${corte(6)};
  border: 1px solid ${({ theme, $roxo }) => ($roxo ? theme.destaque2 : theme.destaque)};
  color: ${({ theme, $roxo }) => ($roxo ? theme.destaque2 : theme.destaque)};
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  transform: rotate(-2deg);
`;

export const DescricaoGrupo = styled.p`
  margin: 0.5rem 0 1.1rem;
  color: ${({ theme }) => theme.textoSuave};
  font-family: ${({ theme }) => theme.fonteCorpo};
  line-height: 1.55;
`;

export const GradeItens = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0.75rem;

  @media (max-width: 480px) {
    grid-template-columns: repeat(auto-fit, minmax(128px, 1fr));
  }
`;

export const ItemInventario = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
  padding: 0.8rem 0.9rem;
  clip-path: ${corte(10)};
  background: ${({ theme }) => theme.fundo};
  border: 1px solid ${({ theme }) => theme.borda};
  color: ${({ theme }) => theme.texto};
  font-family: ${({ theme }) => theme.fonteCorpo};
  font-size: 0.95rem;
  font-weight: 500;
  transition: transform 0.3s ease, color 0.3s ease, border-color 0.3s ease;

  svg {
    flex: none;
    font-size: 1.35rem;
    color: ${({ theme }) => theme.destaque};
    transition: color 0.3s ease;
  }

  span {
    overflow-wrap: anywhere;
  }

  &:hover {
    transform: translateY(-2px);
    border-color: ${({ theme }) => theme.destaque};
  }

  html[data-area='dev'] & {
    svg {
      color: ${({ theme }) => theme.destaque2};
    }

    &:hover {
      border-color: ${({ theme }) => theme.destaque2};
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover {
      transform: none;
    }
  }
`;

export const Subgrupo = styled.div`
  & + & {
    margin-top: 1.1rem;
  }
`;

export const TituloSubgrupo = styled.h4`
  margin: 0 0 0.6rem;
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textoSuave};
`;

export const ListaEvidencias = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;

  @media (min-width: 769px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const ItemEvidencia = styled.div`
  display: flex;
  gap: 0.8rem;
  align-items: flex-start;
  padding: 0.95rem 1rem;
  clip-path: ${corte(12)};
  background: ${({ theme }) => theme.fundo};
  border: 1px solid ${({ theme }) => theme.borda};

  svg {
    flex: none;
    margin-top: 0.15rem;
    font-size: 1.3rem;
    color: ${({ theme }) => theme.destaque};
  }

  strong {
    display: block;
    color: ${({ theme }) => theme.texto};
    font-family: ${({ theme }) => theme.fonteCorpo};
    margin-bottom: 0.25rem;
  }

  p {
    margin: 0;
    color: ${({ theme }) => theme.textoSuave};
    font-family: ${({ theme }) => theme.fonteCorpo};
    font-size: 0.92rem;
    line-height: 1.55;
  }

  html[data-area='dev'] & svg {
    color: ${({ theme }) => theme.destaque2};
  }
`;
