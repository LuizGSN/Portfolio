import { useEffect, useRef, useState } from 'react';

// Contador animado da prévia aprovada: conta até o valor em 1,4s com
// ease-out cúbico quando entra na tela (IntersectionObserver, uma vez).
// Começa mostrando o valor final (sem JS/reduced-motion nada fica errado)
// e quem pediu menos movimento vê o número direto, sem contagem.
function NumeroAnimado({ valor }) {
  const ref = useRef(null);
  const [atual, setAtual] = useState(valor);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setAtual(valor);
      return undefined;
    }
    let raf;
    let iniciado = false;
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting && !iniciado) {
            iniciado = true;
            const inicio = performance.now();
            const passo = (agora) => {
              const progresso = Math.min(1, (agora - inicio) / 1400);
              const ease = 1 - Math.pow(1 - progresso, 3);
              setAtual(Math.round(valor * ease));
              if (progresso < 1) raf = requestAnimationFrame(passo);
            };
            raf = requestAnimationFrame(passo);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [valor]);

  return <span ref={ref}>{atual.toLocaleString('pt-BR')}</span>;
}

export default NumeroAnimado;
