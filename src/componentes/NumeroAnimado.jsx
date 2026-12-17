import { useEffect, useRef, useState } from 'react';
import { useIdioma } from '../idioma/Idioma';

// Contador animado da prévia aprovada: conta até o valor em 1,4s com
// ease-out cúbico quando entra na tela (IntersectionObserver, uma vez).
// Começa mostrando o valor final (sem JS/reduced-motion nada fica errado)
// e quem pediu menos movimento vê o número direto, sem contagem.
// Se o valor mudar depois de visível (troca de perfil Suporte/Dev no
// hero), anima do valor atual até o novo em 0,9s.
function NumeroAnimado({ valor }) {
  const { idioma } = useIdioma();
  const ref = useRef(null);
  const [atual, setAtual] = useState(valor);
  const atualRef = useRef(valor);
  const visivelRef = useRef(false);
  const rafRef = useRef(null);

  const animarPara = (destino, duracao) => {
    cancelAnimationFrame(rafRef.current);
    const origem = atualRef.current;
    const inicio = performance.now();
    const passo = (agora) => {
      const progresso = Math.min(1, (agora - inicio) / duracao);
      const ease = 1 - Math.pow(1 - progresso, 3);
      const numero = Math.round(origem + (destino - origem) * ease);
      atualRef.current = numero;
      setAtual(numero);
      if (progresso < 1) rafRef.current = requestAnimationFrame(passo);
    };
    rafRef.current = requestAnimationFrame(passo);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      visivelRef.current = true;
      atualRef.current = valor;
      setAtual(valor);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting && !visivelRef.current) {
            visivelRef.current = true;
            atualRef.current = 0;
            setAtual(0);
            animarPara(valor, 1400);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
    // Só na montagem: a contagem inicial é de 0 até o valor.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!visivelRef.current) {
      atualRef.current = valor;
      setAtual(valor);
      return;
    }
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      atualRef.current = valor;
      setAtual(valor);
      return;
    }
    if (atualRef.current !== valor) animarPara(valor, 900);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valor]);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return <span ref={ref}>{atual.toLocaleString(idioma === 'en' ? 'en-US' : 'pt-BR')}</span>;
}

export default NumeroAnimado;
