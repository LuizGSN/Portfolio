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
    background-size: 64px 64px, 64px 64px, 180px 180px, 260px 260px;
    background-image:
      linear-gradient(${({ theme }) => theme.grade} 1px, transparent 1px),
      linear-gradient(90deg, ${({ theme }) => theme.grade} 1px, transparent 1px),
      radial-gradient(circle, ${({ theme }) => theme.destaque} 1px, transparent 1.6px),
      radial-gradient(circle, ${({ theme }) => theme.destaque2} 1px, transparent 1.6px);
    opacity: 0.35;
    /* Partículas cintilando (twinkle da prévia): só a opacidade respira,
       sem canvas e sem movimento individual dos pontos. */
    animation: cintilar-particulas 4.5s ease-in-out infinite alternate;
  }

  @keyframes cintilar-particulas {
    from { opacity: 0.26; }
    to { opacity: 0.5; }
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

  /* Barra de progresso de leitura */
  .barra-progresso {
    position: fixed; top: 0; left: 0; height: 3px; z-index: 200;
    background: linear-gradient(90deg, ${({ theme }) => theme.destaque}, ${({ theme }) => theme.destaque2});
    box-shadow: 0 0 12px ${({ theme }) => theme.destaque};
    transition: width 0.1s linear;
  }
  /* Entrada das seções em cascata ao rolar, igual à prévia aprovada:
     revealIn 0,7s escalonado por filho (--i vem do App.jsx) e cards
     com atraso próprio; itens da Experiência entram de lado
     (questIn). Só esconde com JS ativo (html.com-reveal) e sem
     prefers-reduced-motion — nos outros casos tudo já nasce visível.
     Substitui o animation-timeline anterior, que não rodava no
     Safari do iPhone e não tinha cascata. */
  @media (prefers-reduced-motion: no-preference) {
    html.com-reveal section[id]:not(#inicio) > *,
    html.com-reveal #projetos article,
    html.com-reveal #resultados article,
    html.com-reveal #formacao article,
    html.com-reveal #experiencia article {
      opacity: 0;
    }
    html.com-reveal section[id]:not(#inicio).secao-visivel > * {
      animation: revelar-secao 0.7s cubic-bezier(0.22, 0.8, 0.3, 1) both;
      animation-delay: calc(var(--i, 0) * 0.12s);
    }
    html.com-reveal #projetos.secao-visivel article,
    html.com-reveal #resultados.secao-visivel article,
    html.com-reveal #formacao.secao-visivel article {
      animation: revelar-secao 0.7s cubic-bezier(0.22, 0.8, 0.3, 1) both;
    }
    html.com-reveal #projetos.secao-visivel article:nth-child(1),
    html.com-reveal #resultados.secao-visivel article:nth-child(1),
    html.com-reveal #formacao.secao-visivel article:nth-child(1) { animation-delay: 0.05s; }
    html.com-reveal #projetos.secao-visivel article:nth-child(2),
    html.com-reveal #resultados.secao-visivel article:nth-child(2),
    html.com-reveal #formacao.secao-visivel article:nth-child(2) { animation-delay: 0.18s; }
    html.com-reveal #projetos.secao-visivel article:nth-child(3),
    html.com-reveal #resultados.secao-visivel article:nth-child(3),
    html.com-reveal #formacao.secao-visivel article:nth-child(3) { animation-delay: 0.31s; }
    html.com-reveal #resultados.secao-visivel article:nth-child(4),
    html.com-reveal #formacao.secao-visivel article:nth-child(4) { animation-delay: 0.44s; }
    html.com-reveal #experiencia.secao-visivel article {
      animation: entrar-missao 0.55s cubic-bezier(0.22, 0.8, 0.3, 1) both;
    }
    html.com-reveal #experiencia.secao-visivel article:nth-child(2) { animation-delay: 0.1s; }
    html.com-reveal #experiencia.secao-visivel article:nth-child(3) { animation-delay: 0.2s; }
    html.com-reveal #experiencia.secao-visivel article:nth-child(4) { animation-delay: 0.3s; }
    html.com-reveal section[id].secao-visivel > *.revelado,
    html.com-reveal #projetos.secao-visivel article.revelado,
    html.com-reveal #resultados.secao-visivel article.revelado,
    html.com-reveal #formacao.secao-visivel article.revelado,
    html.com-reveal #experiencia.secao-visivel article.revelado {
      opacity: 1;
      animation: none;
    }
    @keyframes revelar-secao {
      from { opacity: 0; transform: translateY(22px); }
      to { opacity: 1; transform: none; }
    }
    @keyframes entrar-missao {
      from { opacity: 0; transform: translateX(-16px); }
      to { opacity: 1; transform: none; }
    }
  }
  body { counter-reset: secao; }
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
