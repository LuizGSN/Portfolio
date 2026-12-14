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
