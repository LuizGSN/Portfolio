import { useEffect, useRef, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import gsap from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';

gsap.registerPlugin(ScrambleTextPlugin);

const reduzMovimento = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/* ---------- Preloader: sistema iniciando ---------- */
const TelaBoot = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: #04070f;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.2rem;
  transition: opacity 0.45s ease, visibility 0.45s;
  opacity: ${({ $saindo }) => ($saindo ? 0 : 1)};
  visibility: ${({ $saindo }) => ($saindo ? 'hidden' : 'visible')};
  pointer-events: ${({ $saindo }) => ($saindo ? 'none' : 'auto')};
`;

const NomeBoot = styled.p`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: clamp(1.4rem, 6vw, 2.2rem);
  font-weight: 700;
  letter-spacing: 0.18em;
  color: #f2faff;
  margin: 0;
  span { color: #38b6ff; }
`;

const TrilhoBoot = styled.div`
  width: min(260px, 70vw);
  height: 3px;
  background: rgba(56, 182, 255, 0.18);
  overflow: hidden;
`;

const encher = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
`;

const BarraBoot = styled.div`
  height: 100%;
  background: #38b6ff;
  box-shadow: 0 0 16px #38b6ff;
  transform-origin: left;
  animation: ${encher} 0.95s cubic-bezier(0.22, 1, 0.36, 1) forwards;
`;

const StatusBoot = styled.p`
  font-size: 0.8rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #a9cce8;
  margin: 0;
`;

export function Preloader() {
  const [saindo, setSaindo] = useState(false);
  const [montado, setMontado] = useState(true);
  const nomeRef = useRef(null);

  useEffect(() => {
    if (reduzMovimento() || sessionStorage.getItem('boot-visto')) {
      setMontado(false);
      return undefined;
    }
    sessionStorage.setItem('boot-visto', '1');
    document.body.style.overflow = 'hidden';
    const ctx = gsap.context(() => {
      gsap.to(nomeRef.current, {
        duration: 0.9,
        scrambleText: { text: 'LUIZGSN', chars: '01<>/[]{}=+*#', speed: 0.7 },
      });
    });
    const t1 = setTimeout(() => setSaindo(true), 1050);
    const t2 = setTimeout(() => {
      setMontado(false);
      document.body.style.overflow = '';
    }, 1550);
    return () => {
      ctx.revert();
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = '';
    };
  }, []);

  if (!montado) return null;
  return (
    <TelaBoot $saindo={saindo} aria-hidden="true">
      <NomeBoot ref={nomeRef}>LUIZ<span>GSN</span></NomeBoot>
      <TrilhoBoot><BarraBoot /></TrilhoBoot>
      <StatusBoot>[ sistema iniciando ]</StatusBoot>
    </TelaBoot>
  );
}

/* ---------- Cursor anel (desktop) ---------- */
const Anel = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 34px;
  height: 34px;
  margin: -17px 0 0 -17px;
  border: 1.5px solid rgba(56, 182, 255, 0.75);
  border-radius: 50%;
  pointer-events: none;
  z-index: 9998;
  transition: width 0.25s ease, height 0.25s ease, margin 0.25s ease,
    background 0.25s ease, opacity 0.3s ease;
  opacity: 0;
  &.ativo { opacity: 1; }
  &.clicavel {
    width: 54px;
    height: 54px;
    margin: -27px 0 0 -27px;
    background: rgba(56, 182, 255, 0.1);
  }
  @media (hover: none), (pointer: coarse) {
    display: none;
  }
`;

export function CursorAnel() {
  const ref = useRef(null);
  useEffect(() => {
    if (reduzMovimento() || !window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) {
      return undefined;
    }
    const el = ref.current;
    const mover = (e) => {
      el.classList.add('ativo');
      gsap.to(el, { x: e.clientX, y: e.clientY, duration: 0.35, ease: 'power3.out' });
      const clicavel = e.target.closest('a, button, [role="button"]');
      el.classList.toggle('clicavel', Boolean(clicavel));
    };
    window.addEventListener('pointermove', mover, { passive: true });
    return () => window.removeEventListener('pointermove', mover);
  }, []);
  return <Anel ref={ref} aria-hidden="true" />;
}

/* ---------- Marquee de ferramentas ---------- */
const Faixa = styled.div`
  overflow: hidden;
  border-top: 1px solid rgba(56, 182, 255, 0.16);
  border-bottom: 1px solid rgba(56, 182, 255, 0.16);
  padding: 0.9rem 0;
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
`;

const rolar = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

const Trilha = styled.div`
  display: flex;
  width: max-content;
  animation: ${rolar} 30s linear infinite;
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Item = styled.span`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textoSuave};
  padding: 0 1.4rem;
  white-space: nowrap;
  b { color: ${({ theme }) => theme.destaque}; font-weight: 600; }
`;

const FERRAMENTAS = [
  'GLPI', 'Active Directory', 'Microsoft 365', 'React', 'Node.js',
  'Python', 'PostgreSQL', 'TypeScript', 'Docker', 'Windows', 'Redes', 'SLA',
];

export function MarqueeFerramentas() {
  const lista = [...FERRAMENTAS, ...FERRAMENTAS];
  return (
    <Faixa aria-hidden="true">
      <Trilha>
        {lista.map((nome, i) => (
          <Item key={`${nome}-${i}`}>{nome} <b>{'//'}</b></Item>
        ))}
      </Trilha>
    </Faixa>
  );
}

/* ---------- Botão magnético (wrapper) ---------- */
const Envolucro = styled.span`
  display: inline-block;
`;

export function Magnetico({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    if (reduzMovimento() || !window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) {
      return undefined;
    }
    const el = ref.current;
    const mover = (e) => {
      const caixa = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - caixa.left - caixa.width / 2) * 0.32,
        y: (e.clientY - caixa.top - caixa.height / 2) * 0.32,
        duration: 0.4,
        ease: 'power3.out',
      });
    };
    const sair = () =>
      gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', mover);
    el.addEventListener('pointerleave', sair);
    return () => {
      el.removeEventListener('pointermove', mover);
      el.removeEventListener('pointerleave', sair);
    };
  }, []);
  return <Envolucro ref={ref}>{children}</Envolucro>;
}
