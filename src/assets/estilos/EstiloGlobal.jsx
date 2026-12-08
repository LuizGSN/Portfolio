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

  /* Grade sutil ao fundo (estilo Codewonders), fixa na tela */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    background-image:
      linear-gradient(${({ theme }) => theme.grade} 1px, transparent 1px),
      linear-gradient(90deg, ${({ theme }) => theme.grade} 1px, transparent 1px);
    background-size: 64px 64px, 64px 64px;
  }

  /* Brilhos verde/roxo ao fundo (estilo Codewonders).
     No celular os brilhos rolam junto com a página, ficam restritos ao
     topo (só decoram o Hero), com raio menor e encostados nos cantos,
     para nunca ficarem parados atrás de texto rolando e prejudicarem
     a leitura. */
  body::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100dvh;
    z-index: 0;
    pointer-events: none;
    background-image:
      radial-gradient(280px 200px at 100% 100%, ${({ theme }) => theme.brilhoVerde}, transparent 55%),
      radial-gradient(260px 180px at 100% 0%, ${({ theme }) => theme.brilhoRoxo}, transparent 55%);
  }

  @media (min-width: 769px) {
    /* No desktop os brilhos voltam a ser fixos e maiores, como antes */
    body::after {
      position: fixed;
      inset: 0;
      height: auto;
      background-image:
        radial-gradient(600px 420px at 85% 92%, ${({ theme }) => theme.brilhoVerde}, transparent 70%),
        radial-gradient(520px 360px at 92% 0%, ${({ theme }) => theme.brilhoRoxo}, transparent 70%);
    }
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
