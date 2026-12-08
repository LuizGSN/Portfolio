import { useState, useCallback } from 'react';
import { ThemeProvider } from 'styled-components';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { temaClaro, temaEscuro } from './assets/estilos/Tema';
import EstiloGlobal from './assets/estilos/EstiloGlobal';
import Cabecalho from './componentes/Cabecalho/Cabecalho';
import Rodape from './componentes/Rodape/Rodape';
import PaginaInicial from './paginas/PaginaInicial';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Analytics } from "@vercel/analytics/react";

// Escuro é o padrão. Lê o tema salvo (ou a preferência do sistema) antes do
// primeiro render, para não haver flash do tema errado no carregamento.
function lerTemaInicial() {
  if (typeof window === 'undefined') return true;
  const salvo = window.localStorage.getItem('theme');
  if (salvo === 'dark') return true;
  if (salvo === 'light') return false;
  if (window.matchMedia('(prefers-color-scheme: light)').matches) return false;
  return true;
}

function App() {
  const [temaDark, setTemaDark] = useState(lerTemaInicial);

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
