import { createGlobalStyle } from 'styled-components';

const EstiloGlobal = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  /* Espaço para o cabeçalho fixo não cobrir o início da seção ao
     navegar por âncora (ex.: clicar em Projetos no menu) */
  section[id] {
    scroll-margin-top: 6rem;
  }

  body {
    background-color: ${({ theme }) => theme.fundo};
    color: ${({ theme }) => theme.texto};
    font-family: ${({ theme }) => theme.fonteCorpo};
    line-height: 1.6;
    transition: background-color 0.3s ease, color 0.3s ease;
    overflow-x: hidden;
  }

  /* Grade sutil + brilhos verde/roxo ao fundo (estilo Codewonders), fixa na tela */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    background-image:
      linear-gradient(${({ theme }) => theme.grade} 1px, transparent 1px),
      linear-gradient(90deg, ${({ theme }) => theme.grade} 1px, transparent 1px),
      radial-gradient(600px 420px at 85% 92%, ${({ theme }) => theme.brilhoVerde}, transparent 70%),
      radial-gradient(520px 360px at 92% 0%, ${({ theme }) => theme.brilhoRoxo}, transparent 70%);
    background-size: 64px 64px, 64px 64px, 100% 100%, 100% 100%;
  }

  #root {
    position: relative;
    z-index: 1;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  ul {
    list-style: none;
  }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.destaque};
    outline-offset: 2px;
  }

  ::selection {
    background-color: ${({ theme }) => theme.destaque};
    color: ${({ theme }) => theme.fundo};
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

export default EstiloGlobal;
