import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { textos } from './textos';

// Idioma do portfólio (pt/en): a escolha fica salva no navegador;
// na primeira visita, detecta o idioma do navegador (en* abre em
// inglês, qualquer outro abre em português). Trocar o idioma muda
// só os textos (dicionário em textos.js) e o lang/título/meta da
// página — layout e identidade não mudam.
const IdiomaContexto = createContext({
  idioma: 'pt',
  t: textos.pt,
  alternarIdioma: () => {},
  definirIdioma: () => {},
});

function lerIdiomaInicial() {
  if (typeof window === 'undefined') return 'pt';
  const salvo = window.localStorage.getItem('idioma');
  if (salvo === 'pt' || salvo === 'en') return salvo;
  const navegador = window.navigator?.language || '';
  return navegador.toLowerCase().startsWith('en') ? 'en' : 'pt';
}

function atualizarMeta(seletor, atributo, valor) {
  const elemento = document.querySelector(seletor);
  if (elemento) elemento.setAttribute(atributo, valor);
}

export function IdiomaProvider({ children }) {
  const [idioma, setIdioma] = useState(lerIdiomaInicial);

  useEffect(() => {
    const meta = textos[idioma].meta;
    document.documentElement.lang = meta.lang;
    document.title = meta.titulo;
    atualizarMeta('meta[name="description"]', 'content', meta.descricao);
    atualizarMeta('meta[property="og:title"]', 'content', meta.titulo);
    atualizarMeta('meta[property="og:description"]', 'content', meta.descricaoSocial);
    atualizarMeta('meta[property="og:locale"]', 'content', meta.locale);
    atualizarMeta('meta[name="twitter:title"]', 'content', meta.titulo);
    atualizarMeta('meta[name="twitter:description"]', 'content', meta.descricaoSocial);
  }, [idioma]);

  const definirIdioma = useCallback((proximo) => {
    if (proximo !== 'pt' && proximo !== 'en') return;
    window.localStorage.setItem('idioma', proximo);
    setIdioma(proximo);
  }, []);

  const alternarIdioma = useCallback(() => {
    setIdioma((atual) => {
      const proximo = atual === 'pt' ? 'en' : 'pt';
      window.localStorage.setItem('idioma', proximo);
      return proximo;
    });
  }, []);

  const valor = useMemo(
    () => ({ idioma, t: textos[idioma], alternarIdioma, definirIdioma }),
    [idioma, alternarIdioma, definirIdioma],
  );

  return <IdiomaContexto.Provider value={valor}>{children}</IdiomaContexto.Provider>;
}

export function useIdioma() {
  return useContext(IdiomaContexto);
}
