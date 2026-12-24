import { useEffect, useRef } from 'react';
import styled from 'styled-components';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

// Título de seção compartilhado (antes copiado e colado em 5 arquivos).
// Centralizado em todas as seções: fica alinhado com o conteúdo
// centralizado das seções (Experiência, Habilidades, Projetos, Contato)
// e com o texto do Sobre, que já é centralizado no celular.
const TituloEstilizado = styled.h2`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: clamp(1.6rem, 3vw, 2.25rem);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-align: center;
  color: ${({ theme }) => theme.texto};
  margin-bottom: 2.5rem;
  counter-increment: secao;
  &::before {
    content: counter(secao, decimal-leading-zero) ' //';
    display: block;
    font-size: 0.95rem;
    letter-spacing: 0.35em;
    color: ${({ theme }) => theme.destaque};
    margin-bottom: 0.6rem;
    text-shadow: 0 0 14px ${({ theme }) => theme.destaque};
  }

  &::after {
    content: '';
    display: block;
    width: 56px;
    height: 3px;
    background: linear-gradient(90deg, ${({ theme }) => theme.destaque}, ${({ theme }) => theme.destaque2});
    box-shadow: 0 0 14px ${({ theme }) => theme.destaque};
    margin: 1rem auto 0;
    border-radius: 2px;
  }
`;

// Título decodifica ao entrar na tela (ScrambleText), na linguagem da
// Janela do Sistema. Respeita prefers-reduced-motion.
function TituloSecao({ children, ...props }) {
  const ref = useRef(null);
  const jaDecodificou = useRef(false);
  useEffect(() => {
    if (jaDecodificou.current) return undefined;
    jaDecodificou.current = true;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        duration: 2.0,
        scrambleText: { text: String(children), chars: '01<>/[]{}=+*#', speed: 0.45 },
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
      });
    });
    return () => ctx.revert();
  }, [children]);
  return (
    <TituloEstilizado ref={ref} {...props}>
      {children}
    </TituloEstilizado>
  );
}

export default TituloSecao;
