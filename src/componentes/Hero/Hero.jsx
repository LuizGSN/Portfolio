import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);

const sobe = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 110, damping: 17 } },
};
const cascata = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 1.25 } } };
import {
  SecaoHero,
  JanelaHero,
  BrilhoJanela,
  AvisoHero,
  TrocaArea,
  BotaoArea,
  Atributos,
  Atributo,
  FaixaFerramentas,
  HeroContainer,
  ConteudoHero,
  KickerHero,
  TituloHero,
  TextoHero,
  LinkVerMais,
  BotaoHero,
  AcoesHero,
  RedesSociais,
  IconeRedeSocial,
} from './estilos';
import { FaGithub, FaLinkedin, FaFileDownload } from 'react-icons/fa';
import NumeroAnimado from '../NumeroAnimado';
import { useIdioma } from '../../idioma/Idioma';
import { Magnetico } from '../Premium/Premium';

// Status por perfil: trocar Suporte Técnico <-> Desenvolvedor Full Stack
// muda os valores das barras e dos contadores (animados), não só a cor.
// Inglês fluente fica 100 nos dois perfis, como o Luiz pediu.
const atributos = [
  { suporte: 94, dev: 85, grupo: 'suporte' },
  { suporte: 88, dev: 80, grupo: 'suporte' },
  { suporte: 72, dev: 90, grupo: 'dev' },
  { suporte: 100, dev: 100, grupo: 'ambos' },
];

const BotaoMotion = motion.create(BotaoHero);

function Hero() {
  const { t, idioma } = useIdioma();
  const [areaDev, setAreaDev] = useState(false);
  const reduzirMovimento = useReducedMotion();
  const tituloRef = useRef(null);
  const kickerRef = useRef(null);

  // GSAP: nome sobe letra a letra, kicker decodifica (ScrambleText) e a
  // janela do hero sai em parallax conforme a página rola.
  useEffect(() => {
    if (reduzirMovimento) return undefined;
    const ctx = gsap.context(() => {
      const split = new SplitText(tituloRef.current, { type: 'chars' });
      gsap.from(split.chars, {
        yPercent: 115,
        opacity: 0,
        duration: 0.9,
        ease: 'power4.out',
        stagger: 0.04,
        delay: 1.35,
        onComplete: () => split.revert(),
      });
      gsap.to(kickerRef.current, {
        duration: 1.4,
        scrambleText: { text: kickerRef.current.textContent, chars: '01<>/[]{}=+*#', speed: 0.6 },
        delay: 1.2,
      });
      gsap.to('.janela-hero', {
        y: 70,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: true },
      });
    });
    return () => ctx.revert();
  }, [reduzirMovimento]); // eslint-disable-line react-hooks/exhaustive-deps -- roda uma vez, após o preloader
  const [repetirLinha, setRepetirLinha] = useState(false);
  // Expõe a área escolhida para o fundo global: a luz que segue o mouse
  // (desktop) fica azul no perfil de suporte e roxa no de desenvolvedor.
  useEffect(() => {
    document.documentElement.dataset.area = areaDev ? 'dev' : 'suporte';
  }, [areaDev]);
  // Brilho que segue o toque/cursor dentro da janela do hero, como na
  // prévia: só atualiza as variáveis --mx/--my do gradiente.
  const seguirBrilho = (evento) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const caixa = evento.currentTarget.getBoundingClientRect();
    evento.currentTarget.style.setProperty('--mx', `${evento.clientX - caixa.left}px`);
    evento.currentTarget.style.setProperty('--my', `${evento.clientY - caixa.top}px`);
  };
  const handleDownloadCV = () => {
    // Currículo no idioma da página: PT baixa o CV em português,
    // EN baixa o CV em inglês.
    const emIngles = idioma === 'en';
    const cvUrl = emIngles ? '/docs/LuizGSN-CV-EN.pdf' : '/docs/LuizGSN-CV.pdf';
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = emIngles ? 'LuizGSN-CV-EN.pdf' : 'LuizGSN-CV-novo.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <SecaoHero id="inicio">
      <HeroContainer>
        <JanelaHero className="janela-hero" $dev={areaDev} onPointerMove={seguirBrilho}>
        <BrilhoJanela aria-hidden="true" />
        <motion.div variants={cascata} initial={reduzirMovimento ? false : "hidden"} animate="show"><ConteudoHero>
          <AvisoHero $dev={areaDev} aria-hidden="true">[!]</AvisoHero>
          <motion.div variants={sobe}><KickerHero ref={kickerRef}>{t.hero.kicker}</KickerHero></motion.div>
          <TituloHero ref={tituloRef} $repetir={repetirLinha} onClick={() => setRepetirLinha((v) => !v)}>LUIZ GONZAGA</TituloHero>
          <motion.div variants={sobe}><TextoHero>{t.hero.texto}</TextoHero></motion.div>

          <motion.div variants={sobe}><AcoesHero>
            <Magnetico><BotaoMotion as="a" href="#projetos" aria-label={t.hero.verProjetos} whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 320, damping: 18 }}>
              {t.hero.verProjetos}
            </BotaoMotion></Magnetico>
            <LinkVerMais
              as="button"
              type="button"
              onClick={handleDownloadCV}
              aria-label={t.hero.baixarCurriculo}
            >
              <FaFileDownload />
              {t.hero.baixarCurriculo}
            </LinkVerMais>
          </AcoesHero></motion.div>

          <motion.div variants={sobe}><RedesSociais>
            <IconeRedeSocial
              href="https://github.com/LuizGSN"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </IconeRedeSocial>
            <IconeRedeSocial
              href="https://www.linkedin.com/in/luizgsn/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </IconeRedeSocial>
          </RedesSociais></motion.div>
          <motion.div variants={sobe}><TrocaArea role="group" aria-label={t.hero.areaDestaque}>
            <BotaoArea type="button" $ativo={!areaDev} aria-pressed={!areaDev} onClick={() => setAreaDev(false)}>{t.hero.areaSuporte}</BotaoArea>
            <BotaoArea type="button" $ativo={areaDev} $dev aria-pressed={areaDev} onClick={() => setAreaDev(true)}>{t.hero.areaDev}</BotaoArea>
          </TrocaArea></motion.div>
          <motion.div variants={sobe}><Atributos>
            {atributos.map((a, indice) => {
              const valor = areaDev ? a.dev : a.suporte;
              const rotulo = t.hero.atributos[indice];
              return (
              <Atributo key={rotulo} $dev={areaDev} $valor={valor} $apagado={a.grupo !== 'ambos' && (areaDev ? a.grupo === 'suporte' : a.grupo === 'dev')}>
                <span>{rotulo}</span><span><NumeroAnimado valor={valor} /></span>
                <i aria-hidden="true"><b /></i>
              </Atributo>
              );
            })}
          </Atributos></motion.div>
        </ConteudoHero></motion.div>
        </JanelaHero>
        <FaixaFerramentas aria-hidden="true">
          <div>{[...t.hero.faixa, ...t.hero.faixa].map((f, i) => <span key={i}>{f}</span>)}</div>
        </FaixaFerramentas>
      </HeroContainer>
    </SecaoHero>
  );
}

export default Hero;
