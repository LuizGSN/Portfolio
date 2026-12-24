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

  /* Spotlight: brilho azul que segue o cursor dentro dos cards.
     As variáveis --mx/--my são atualizadas no App (pointermove). */
  section article {
    position: relative;
  }
  section article::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.35s ease;
    background: radial-gradient(
      320px circle at var(--mx, 50%) var(--my, 50%),
      rgba(56, 182, 255, 0.14),
      transparent 65%
    );
  }
  section article:hover::after {
    opacity: 1;
  }
  section article > * {
    position: relative;
    z-index: 1;
  }

  /* Cursor anel substitui o nativo no desktop com mouse fino */
  @media (hover: hover) and (pointer: fine) {
    body, a, button, [role='button'] {
      cursor: none;
    }
  }

  /* Textura de metal na página inteira (só tema escuro), bem discreta */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    background: url('/imagens/textura-metal.webp') center / cover no-repeat;
    opacity: ${({ theme }) => (theme.fundo === '#04070F' ? 0.07 : 0)};
    mix-blend-mode: screen;
  }

  /* Barra de rolagem da janela do sistema */
  html {
    scrollbar-width: thin;
    scrollbar-color: ${({ theme }) => theme.destaque} ${({ theme }) => theme.fundo};
  }
  ::-webkit-scrollbar {
    width: 10px;
  }
  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.fundo};
    border-left: 1px solid ${({ theme }) => theme.borda};
  }
  ::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, ${({ theme }) => theme.destaque}, ${({ theme }) => theme.destaque2});
    border: 2px solid ${({ theme }) => theme.fundo};
    border-radius: 6px;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: ${({ theme }) => theme.destaque};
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

  /* Brilhos azuis ao fundo.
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
      radial-gradient(280px 200px at 100% 100%, ${({ theme }) => theme.brilho}, transparent 55%),
      radial-gradient(260px 180px at 100% 0%, ${({ theme }) => theme.brilhoSuave}, transparent 55%);
  }

  @media (min-width: 769px) {
    /* No desktop os brilhos voltam a ser fixos e maiores, como antes */
    body::after {
      position: fixed;
      inset: 0;
      height: auto;
      background-image:
        radial-gradient(600px 420px at 85% 92%, ${({ theme }) => theme.brilho}, transparent 70%),
        radial-gradient(520px 360px at 92% 0%, ${({ theme }) => theme.brilhoSuave}, transparent 70%);
    }
  }


  /* Janelas do Sistema no fundo (pedido do Luiz: "mais parecidas
     com a do anime, como uma janela mesmo", não anotações): painel
     translúcido azul-escuro com brilho interno, borda luminosa,
     cantos cortados, barra de título com [!] e losango, linhas de
     itens de quest/status, barrinha de progresso e botãozinho no
     rodapé — sem palavras e sem copiar arte do anime. Atrás do
     conteúdo, blur leve e baixa opacidade, abrindo e fechando
     devagar. Decorativas, pointer-events none. */
  .fundo-quest {
    opacity: ${({ theme }) => (theme.fundo === '#04070F' ? 1 : 0.35)};
    position: fixed;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
  }
  .caixa-quest {
    position: absolute;
    display: flex;
    flex-direction: column;
    gap: 9px;
    padding: 0 16px 14px;
    color: ${({ theme }) => theme.destaque};
    border: 1px solid transparent;
    background:
      linear-gradient(165deg, rgba(56, 182, 255, 0.09), rgba(4, 12, 28, 0.45) 55%, rgba(56, 182, 255, 0.05)) padding-box,
      ${({ theme }) => theme.cartaoBorda} border-box;
    box-shadow:
      inset 0 0 26px rgba(56, 182, 255, 0.18),
      inset 0 0 26px rgba(191, 233, 255, 0.10),
      inset 0 1px 0 rgba(190, 227, 255, 0.25);
    clip-path: polygon(18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 18px);
    opacity: 0.2;
    filter: blur(2px);
    transform-origin: top center;
    animation: abrir-fechar-quest 12s ease-in-out infinite alternate;
    will-change: transform, opacity;
  }
  /* Variante antiga azul/roxo alternada removida: janela de fundo
     segue o mesmo card da paleta Janela do Sistema do site todo. */
  /* Barra de título da janela: faixa mais clara, [!] e losango */
  .janela-topo {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 -16px 4px;
    padding: 7px 14px;
    background: linear-gradient(90deg, currentColor, transparent 130%);
    border-bottom: 1px solid currentColor;
  }
  .janela-alerta {
    font-family: ${({ theme }) => theme.fonteDisplay};
    font-weight: 700;
    font-size: 0.95rem;
    line-height: 1;
    color: #eaf6ff;
    text-shadow: 0 0 8px currentColor;
  }
  .janela-titulo {
    height: 7px;
    width: 42%;
    background: rgba(234, 246, 255, 0.85);
    box-shadow: 0 0 8px currentColor;
  }
  .janela-losango {
    margin-left: auto;
    width: 8px;
    height: 8px;
    flex: none;
    background: currentColor;
    transform: rotate(45deg);
    box-shadow: 0 0 8px currentColor;
  }
  /* Linhas de itens da quest/status (sem palavras) */
  .janela-linha {
    height: 6px;
    background: currentColor;
    opacity: 0.55;
    box-shadow: 0 0 6px currentColor;
  }
  .janela-linha--longa { width: 78%; }
  .janela-linha--media { width: 58%; opacity: 0.42; }
  .janela-linha--curta { width: 38%; opacity: 0.32; }
  /* Barrinha de progresso da janela */
  .janela-barra {
    margin-top: auto;
    height: 8px;
    border: 1px solid currentColor;
    padding: 1px;
  }
  .janela-barra > span {
    display: block;
    height: 100%;
    background: repeating-linear-gradient(115deg, currentColor 0 6px, transparent 6px 9px), currentColor;
    opacity: 0.75;
    box-shadow: 0 0 8px currentColor;
  }
  /* Botãozinho decorativo no rodapé da janela */
  .janela-botao {
    align-self: center;
    width: 44%;
    height: 15px;
    border: 1px solid currentColor;
    background: linear-gradient(180deg, currentColor, transparent 160%);
    clip-path: polygon(7px 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%, 0 7px);
    opacity: 0.8;
  }
  @keyframes abrir-fechar-quest {
    0% { transform: scaleY(0.06) translateY(-6px); opacity: 0.05; }
    18% { transform: scaleY(1) translateY(0); opacity: 0.22; }
    72% { transform: scaleY(1) translateY(0); opacity: 0.17; }
    100% { transform: scaleY(0.06) translateY(-6px); opacity: 0.04; }
  }
  /* Celular: menos janelas e blur menor, para ficar leve e não poluir */
  @media (max-width: 768px) {
    .caixa-quest { filter: blur(1.5px); opacity: 0.14; }
    .caixa-quest:nth-child(n + 5) { display: none; }
  }

  /* Luz que segue o mouse pelo portfólio todo (só desktop, ver
     App.jsx): azul no perfil de suporte, roxa no de desenvolvedor. */
  .luz-cursor {
    position: fixed;
    top: 0;
    left: 0;
    width: 560px;
    height: 560px;
    z-index: 60;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.45s ease;
    background: radial-gradient(circle, ${({ theme }) => theme.brilho} 0%, transparent 62%);
    will-change: transform;
  }
  html[data-area='dev'] .luz-cursor {
    background: radial-gradient(circle, ${({ theme }) => theme.brilhoSuave} 0%, transparent 62%);
  }
  @media (hover: none), (pointer: coarse) {
    .luz-cursor { display: none; }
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
  /* ATENCAO: os cards de Projetos ficam FORA destas regras de proposito.
     Sao <article> com opacity/transform proprios (ponta = 0.45); a regra
     .revelado abaixo forcava opacity: 1 com especificidade maior, entao
     as pontas nunca apagavam e o giro virava uma embaralhada de cards
     opacos sobrepostos no iPhone. A entrada da secao continua pelo
     filho direto (o palco do coverflow). */
  @media (prefers-reduced-motion: no-preference) {
    html.com-reveal section[id]:not(#inicio) > *,
    html.com-reveal #resultados article,
    html.com-reveal #formacao article,
    html.com-reveal #experiencia article {
      opacity: 0;
    }
    html.com-reveal section[id]:not(#inicio).secao-visivel > * {
      animation: revelar-secao 0.7s cubic-bezier(0.22, 0.8, 0.3, 1) both;
      animation-delay: calc(var(--i, 0) * 0.12s);
    }
    html.com-reveal #resultados.secao-visivel article,
    html.com-reveal #formacao.secao-visivel article {
      animation: revelar-secao 0.7s cubic-bezier(0.22, 0.8, 0.3, 1) both;
    }
    html.com-reveal #resultados.secao-visivel article:nth-child(1),
    html.com-reveal #formacao.secao-visivel article:nth-child(1) { animation-delay: 0.05s; }
    html.com-reveal #resultados.secao-visivel article:nth-child(2),
    html.com-reveal #formacao.secao-visivel article:nth-child(2) { animation-delay: 0.18s; }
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

    .caixa-quest {
      animation: none;
      opacity: 0.1;
    }

    .luz-cursor {
      display: none;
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
