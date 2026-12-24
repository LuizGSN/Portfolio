import { useState, useCallback, useEffect, useRef } from 'react';
import { ThemeProvider } from 'styled-components';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { temaClaro, temaEscuro } from './assets/estilos/Tema';
import EstiloGlobal from './assets/estilos/EstiloGlobal';
import Cabecalho from './componentes/Cabecalho/Cabecalho';
import Rodape from './componentes/Rodape/Rodape';
import PaginaInicial from './paginas/PaginaInicial';
import { IdiomaProvider } from './idioma/Idioma';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { Preloader, CursorAnel } from './componentes/Premium/Premium';
import { Analytics } from "@vercel/analytics/react";

// Escuro é o padrão de verdade: só abre claro se o visitante já tiver
// escolhido o tema claro antes (salvo no navegador). A preferência do
// sistema não interfere, para a primeira impressão ser sempre o visual
// escuro aprovado. Lê antes do primeiro render, para não haver flash
// do tema errado no carregamento.
function lerTemaInicial() {
  if (typeof window === 'undefined') return true;
  const salvo = window.localStorage.getItem('theme');
  if (salvo === 'light') return false;
  return true;
}

// Janelas do Sistema decorativas do fundo (linguagem visual das
// janelas de quest/status: painel translúcido, barra de título com
// [!], linhas de itens e barrinha de progresso — sem palavras e sem
// copiar arte do anime). Desfocadas e em baixa opacidade, abrindo e
// fechando devagar atrás do conteúdo (ver EstiloGlobal).
const caixasQuest = [
  { top: '8%', left: '4%', largura: 250, altura: 170, duracao: '11s', atraso: '0s', roxo: false, barra: 72 },
  { top: '18%', right: '5%', largura: 205, altura: 275, duracao: '14s', atraso: '-4s', roxo: true, barra: 45 },
  { top: '42%', left: '2%', largura: 185, altura: 140, duracao: '12s', atraso: '-7s', roxo: true, barra: 88 },
  { top: '55%', right: '3%', largura: 265, altura: 180, duracao: '15s', atraso: '-2s', roxo: false, barra: 60 },
  { top: '74%', left: '6%', largura: 215, altura: 295, duracao: '13s', atraso: '-9s', roxo: false, barra: 34 },
  { top: '86%', right: '7%', largura: 195, altura: 150, duracao: '10s', atraso: '-5s', roxo: true, barra: 79 },
  { top: '32%', left: '44%', largura: 165, altura: 120, duracao: '16s', atraso: '-11s', roxo: false, barra: 52 },
  { top: '66%', left: '40%', largura: 225, altura: 160, duracao: '12.5s', atraso: '-3s', roxo: true, barra: 67 },
];

function App() {
  const [temaDark, setTemaDark] = useState(lerTemaInicial);
  const luzRef = useRef(null);

  // Luz que segue o mouse pelo portfólio todo, só no computador
  // (ponteiro fino com hover): camada fixa com transform via rAF,
  // pointer-events none. No celular nada muda — o brilho do toque
  // continua só dentro da janela do hero. A cor acompanha o perfil
  // escolhido (azul suporte / azul-gelo dev) via html[data-area].
  useEffect(() => {
    const luz = luzRef.current;
    if (!luz) return undefined;
    const fino = window.matchMedia?.('(hover: hover) and (pointer: fine)');
    const reduzido = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!fino?.matches || reduzido?.matches) return undefined;
    let raf = null;
    let x = -600;
    let y = -600;
    const desenhar = () => {
      raf = null;
      luz.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      luz.style.opacity = '1';
    };
    const aoMover = (evento) => {
      x = evento.clientX;
      y = evento.clientY;
      if (!raf) raf = requestAnimationFrame(desenhar);
    };
    const aoSair = () => { luz.style.opacity = '0'; };
    window.addEventListener('pointermove', aoMover, { passive: true });
    document.documentElement.addEventListener('mouseleave', aoSair);
    return () => {
      window.removeEventListener('pointermove', aoMover);
      document.documentElement.removeEventListener('mouseleave', aoSair);
      cancelAnimationFrame(raf);
    };
  }, []);
  const [progresso, setProgresso] = useState(0);
  useEffect(() => {
    const aoRolar = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgresso(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  // Entrada das seções em cascata ao rolar, como na prévia aprovada:
  // IntersectionObserver adiciona .secao-visivel uma vez e os filhos
  // diretos entram escalonados (ver EstiloGlobal). Sem JS ou com
  // prefers-reduced-motion, nada fica escondido.
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    document.documentElement.classList.add('com-reveal');
    const secoes = document.querySelectorAll('section[id]:not(#inicio)');
    secoes.forEach((secao) => {
      [...secao.children].forEach((filho, indice) => {
        filho.style.setProperty('--i', indice);
      });
    });
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('secao-visivel');
            observer.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 10% 0px' },
    );
    secoes.forEach((secao) => observer.observe(secao));
    // Ao terminar a entrada, .revelado encerra a animação de reveal
    // para o hover dos cards voltar a funcionar (fill both travaria
    // o transform).
    const aoTerminar = (evento) => {
      if (evento.animationName === 'revelar-secao' || evento.animationName === 'entrar-missao') {
        evento.target.classList.add('revelado');
      }
    };
    document.addEventListener('animationend', aoTerminar);
    return () => {
      observer.disconnect();
      document.removeEventListener('animationend', aoTerminar);
      document.documentElement.classList.remove('com-reveal');
    };
  }, []);

  // Spotlight dos cards: grava a posição do cursor em --mx/--my do card.
  useEffect(() => {
    const mover = (evento) => {
      const card = evento.target.closest?.('section article');
      if (!card) return;
      const caixa = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${evento.clientX - caixa.left}px`);
      card.style.setProperty('--my', `${evento.clientY - caixa.top}px`);
    };
    document.addEventListener('pointermove', mover, { passive: true });
    return () => document.removeEventListener('pointermove', mover);
  }, []);

  // Rolagem suave (Lenis), padrão dos sites premiados. Âncoras internas
  // deslizam com ele; reduced-motion desliga.
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    let raf;
    const loop = (tempo) => {
      lenis.raf(tempo);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const aoClicar = (evento) => {
      const link = evento.target.closest('a[href^="#"]:not([data-nav])');
      if (!link) return;
      const alvo = document.querySelector(link.getAttribute('href'));
      if (alvo) {
        evento.preventDefault();
        lenis.scrollTo(alvo, { offset: 16, duration: 1.4 });
      }
    };
    document.addEventListener('click', aoClicar);
    return () => {
      document.removeEventListener('click', aoClicar);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  const alternarTema = useCallback(() => {
    setTemaDark((atual) => {
      const proximo = !atual;
      window.localStorage.setItem('theme', proximo ? 'dark' : 'light');
      return proximo;
    });
  }, []);

  return (
    <ThemeProvider theme={temaDark ? temaEscuro : temaClaro}>
      <IdiomaProvider>
      <EstiloGlobal />
      <Preloader />
      <CursorAnel />
      <div className="barra-progresso" style={{ width: `${progresso}%` }} aria-hidden="true" />
      <div className="fundo-quest" aria-hidden="true">
        {caixasQuest.map((caixa, indice) => (
          <span
            key={indice}
            className={caixa.roxo ? 'caixa-quest caixa-quest--roxa' : 'caixa-quest'}
            style={{
              top: caixa.top,
              left: caixa.left,
              right: caixa.right,
              width: caixa.largura,
              height: caixa.altura,
              animationDuration: caixa.duracao,
              animationDelay: caixa.atraso,
            }}
          >
            <span className="janela-topo">
              <span className="janela-alerta">!</span>
              <span className="janela-titulo" />
              <span className="janela-losango" />
            </span>
            <span className="janela-linha janela-linha--longa" />
            <span className="janela-linha janela-linha--media" />
            <span className="janela-linha janela-linha--curta" />
            <span className="janela-barra">
              <span style={{ width: `${caixa.barra}%` }} />
            </span>
            <span className="janela-botao" />
          </span>
        ))}
      </div>
      <div className="luz-cursor" ref={luzRef} aria-hidden="true" />
      <Router>
        <Cabecalho alternarTema={alternarTema} temaDark={temaDark} />
        <Routes>
          <Route path="/" element={<PaginaInicial />} />
        </Routes>
        <Rodape />
      </Router>
      <SpeedInsights />
      <Analytics />
      </IdiomaProvider>
    </ThemeProvider>
  );
}

export default App;
