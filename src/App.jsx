import { useState, useCallback, useEffect } from 'react';
import { ThemeProvider } from 'styled-components';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { temaClaro, temaEscuro } from './assets/estilos/Tema';
import EstiloGlobal from './assets/estilos/EstiloGlobal';
import Cabecalho from './componentes/Cabecalho/Cabecalho';
import Rodape from './componentes/Rodape/Rodape';
import PaginaInicial from './paginas/PaginaInicial';
import { SpeedInsights } from '@vercel/speed-insights/react';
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

function App() {
  const [temaDark, setTemaDark] = useState(lerTemaInicial);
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

  const alternarTema = useCallback(() => {
    setTemaDark((atual) => {
      const proximo = !atual;
      window.localStorage.setItem('theme', proximo ? 'dark' : 'light');
      return proximo;
    });
  }, []);

  return (
    <ThemeProvider theme={temaDark ? temaEscuro : temaClaro}>
      <EstiloGlobal />
      <div className="barra-progresso" style={{ width: `${progresso}%` }} aria-hidden="true" />
      <Router>
        <Cabecalho alternarTema={alternarTema} temaDark={temaDark} />
        <Routes>
          <Route path="/" element={<PaginaInicial />} />
        </Routes>
        <Rodape />
      </Router>
      <SpeedInsights />
      <Analytics />
    </ThemeProvider>
  );
}

export default App;
