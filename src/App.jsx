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
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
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

  // Spawn das janelas do sistema (Solo Leveling): cada card materializa
  // ao entrar na tela — varredura de cima pra baixo, flicker de glitch,
  // flash azul na borda e assentamento com leve overshoot. Os coverflows
  // (Projetos/Habilidades) spawnam como palco inteiro, sem tocar no
  // transform dos cards internos.
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    // Sem layout (testes/jsdom) o ScrollTrigger não tem o que medir.
    if (!document.documentElement.scrollHeight) return undefined;
    const ctx = gsap.context(() => {
      const alvos = gsap.utils.toArray(
        '#sobre img, #experiencia article, #formacao article, #resultados article, #projetos > div, #habilidades > div, #contato > div',
      );
      alvos.forEach((alvo) => {
        gsap
          .timeline({
            scrollTrigger: { trigger: alvo, start: 'top 88%', once: true },
            defaults: { ease: 'power3.out' },
          })
          .fromTo(
            alvo,
            {
              clipPath: 'inset(0 0 100% 0)',
              y: 46,
              scale: 0.96,
              opacity: 0,
              filter: 'brightness(2.4) saturate(1.6)',
              boxShadow: '0 0 0 1px rgba(56,182,255,0.9), 0 0 42px rgba(56,182,255,0.55)',
            },
            {
              clipPath: 'inset(0 0 0% 0)',
              y: 0,
              scale: 1.012,
              opacity: 1,
              filter: 'brightness(1) saturate(1)',
              duration: 0.55,
            },
          )
          .to(alvo, { opacity: 0.35, duration: 0.05 }, '-=0.28')
          .to(alvo, { opacity: 1, duration: 0.05 })
          .to(alvo, { opacity: 0.6, duration: 0.04 })
          .to(alvo, {
            opacity: 1,
            scale: 1,
            boxShadow: '0 0 0 1px rgba(56,182,255,0), 0 0 0 rgba(56,182,255,0)',
            duration: 0.35,
            clearProps: 'clipPath,filter,boxShadow,transform,opacity',
          });
      });
    });
    return () => ctx.revert();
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
