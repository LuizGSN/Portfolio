import { useEffect, useRef, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import gsap from 'gsap';
import { useIdioma } from '../../idioma/Idioma';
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
  width: min(300px, 76vw);
  height: 14px;
  border: 1px solid rgba(56, 182, 255, 0.55);
  background:
    repeating-linear-gradient(90deg, transparent 0 26px, rgba(4, 7, 15, 0.9) 26px 29px),
    rgba(56, 182, 255, 0.12);
  overflow: hidden;
  clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
`;

const encher = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
`;

const BarraBoot = styled.div`
  height: 100%;
  background:
    repeating-linear-gradient(90deg, transparent 0 26px, rgba(4, 7, 15, 0.85) 26px 29px),
    linear-gradient(90deg, #0284c7, #38b6ff, #bfe9ff);
  box-shadow: 0 0 16px #38b6ff;
  transform-origin: left;
  animation: ${encher} 3.1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
`;

const PorcentagemBoot = styled.p`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: #38b6ff;
  text-shadow: 0 0 14px rgba(56, 182, 255, 0.8);
  margin: 0;
`;

const StatusBoot = styled.p`
  font-size: 0.8rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: #a9cce8;
  margin: 0;
`;

export function Preloader() {
  const [porcentagem, setPorcentagem] = useState(0);
  const [saindo, setSaindo] = useState(false);
  const [montado, setMontado] = useState(true);
  const nomeRef = useRef(null);

  useEffect(() => {
    if (reduzMovimento()) {
      setMontado(false);
      return undefined;
    }
    document.body.style.overflow = 'hidden';
    const ctx = gsap.context(() => {
      gsap.to(nomeRef.current, {
        duration: 2.7,
        scrambleText: { text: 'LUIZGSN', chars: '01<>/[]{}=+*#', speed: 0.7 },
      });
    });
    const inicio = performance.now();
    const relogio = setInterval(() => {
      const progresso = Math.min(1, (performance.now() - inicio) / 3100);
      // desacelera no fim, igual barra de XP de verdade
      setPorcentagem(Math.round((1 - Math.pow(1 - progresso, 2.2)) * 100));
      if (progresso >= 1) clearInterval(relogio);
    }, 40);
    const t1 = setTimeout(() => setSaindo(true), 3450);
    const t2 = setTimeout(() => {
      setMontado(false);
      document.body.style.overflow = '';
    }, 3950);
    return () => {
      ctx.revert();
      clearInterval(relogio);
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
      <PorcentagemBoot>{porcentagem}%</PorcentagemBoot>
      <StatusBoot>[ carregando XP do jogador ]</StatusBoot>
    </TelaBoot>
  );
}

/* ---------- Cursor mira do sistema (desktop) ----------
   Quatro cantos de janela do Solo Leveling que miram o alvo:
   fecham sobre elemento clicável, como lock-on de quest. */
const Mira = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 38px;
  height: 38px;
  margin: -19px 0 0 -19px;
  pointer-events: none;
  z-index: 9998;
  opacity: 0;
  transition: opacity 0.3s ease;
  &.ativo { opacity: 1; }
  .cantos {
    position: absolute;
    inset: 0;
    transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  }
  &.clicavel .cantos { transform: scale(0.72) rotate(45deg); }
  .canto {
    position: absolute;
    width: 11px;
    height: 11px;
    border: 2px solid #38b6ff;
    filter: drop-shadow(0 0 6px rgba(56, 182, 255, 0.8));
  }
  .canto:nth-child(1) { top: 0; left: 0; border-right: none; border-bottom: none; }
  .canto:nth-child(2) { top: 0; right: 0; border-left: none; border-bottom: none; }
  .canto:nth-child(3) { bottom: 0; left: 0; border-right: none; border-top: none; }
  .canto:nth-child(4) { bottom: 0; right: 0; border-left: none; border-top: none; }
  .ponto {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 4px;
    height: 4px;
    margin: -2px 0 0 -2px;
    background: #38b6ff;
    box-shadow: 0 0 8px #38b6ff;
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
      gsap.to(el, { x: e.clientX, y: e.clientY, duration: 0.28, ease: 'power3.out' });
      const clicavel = e.target.closest('a, button, [role="button"]');
      el.classList.toggle('clicavel', Boolean(clicavel));
    };
    const clicar = () =>
      gsap.fromTo(el.querySelector('.cantos'), { scale: 0.55 }, { scale: 1, duration: 0.45, ease: 'elastic.out(1, 0.45)', clearProps: 'scale' });
    window.addEventListener('pointermove', mover, { passive: true });
    window.addEventListener('pointerdown', clicar);
    return () => {
      window.removeEventListener('pointermove', mover);
      window.removeEventListener('pointerdown', clicar);
    };
  }, []);
  return (
    <Mira ref={ref} aria-hidden="true">
      <div className="cantos">
        <span className="canto" /><span className="canto" />
        <span className="canto" /><span className="canto" />
      </div>
      <span className="ponto" />
    </Mira>
  );
}


/* ---------- Marquee de ferramentas fixa ----------
   Desktop: trilho vertical na lateral esquerda, subindo sem parar.
   Celular: barra fina fixa embaixo. Sempre visível (HUD do sistema). */
const rolarVertical = keyframes`
  from { transform: translateY(0); }
  to { transform: translateY(-50%); }
`;

const rolarHorizontal = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

const Faixa = styled.div`
  position: fixed;
  z-index: 900;
  overflow: hidden;
  background: ${({ theme }) => theme.fundo}cc;
  backdrop-filter: blur(8px);
  /* celular: barra embaixo */
  left: 0;
  right: 0;
  bottom: 0;
  height: 34px;
  border-top: 1px solid ${({ theme }) => theme.borda};
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  div {
    display: inline-flex;
    align-items: center;
    height: 34px;
    gap: 2.2rem;
    padding-right: 2.2rem;
    white-space: nowrap;
    animation: ${rolarHorizontal} 26s linear infinite;
  }
  span {
    font-family: ${({ theme }) => theme.fonteDisplay};
    font-weight: 700;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    font-size: 0.72rem;
    color: ${({ theme }) => theme.textoSuave};
  }
  span::after {
    content: '◆';
    margin-left: 2.2rem;
    color: ${({ theme }) => theme.destaque};
    font-size: 0.55rem;
    vertical-align: middle;
  }
  &:hover div { animation-play-state: paused; }
  /* desktop: trilho vertical na esquerda */
  @media (min-width: 1100px) {
    right: auto;
    bottom: 0;
    top: 0;
    width: 38px;
    height: auto;
    border-top: none;
    border-right: 1px solid ${({ theme }) => theme.borda};
    mask-image: linear-gradient(180deg, transparent, #000 8%, #000 92%, transparent);
    div {
      flex-direction: column;
      width: 38px;
      height: auto;
      gap: 2.2rem;
      padding-right: 0;
      padding-bottom: 2.2rem;
      animation: ${rolarVertical} 30s linear infinite;
    }
    span {
      writing-mode: vertical-rl;
      text-orientation: upright;
      letter-spacing: 0.35em;
    }
    span::after {
      margin-left: 0;
      margin-top: 2.2rem;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    div { animation: none; }
  }
`;

export function MarqueeFerramentas() {
  const { t } = useIdioma();
  const lista = [...t.hero.faixa, ...t.hero.faixa, ...t.hero.faixa, ...t.hero.faixa];
  return (
    <Faixa aria-hidden="true">
      <div>{lista.map((f, i) => <span key={i}>{f}</span>)}</div>
    </Faixa>
  );
}
