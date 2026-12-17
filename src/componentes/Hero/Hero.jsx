import { useEffect, useState } from 'react';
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

// Status por perfil: trocar Suporte Técnico <-> Desenvolvedor Full Stack
// muda os valores das barras e dos contadores (animados), não só a cor.
// Inglês fluente fica 100 nos dois perfis, como o Luiz pediu.
const atributos = [
  { suporte: 94, dev: 85, grupo: 'suporte' },
  { suporte: 88, dev: 80, grupo: 'suporte' },
  { suporte: 72, dev: 90, grupo: 'dev' },
  { suporte: 100, dev: 100, grupo: 'ambos' },
];

function Hero() {
  const { t, idioma } = useIdioma();
  const [areaDev, setAreaDev] = useState(false);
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
        <JanelaHero $dev={areaDev} onPointerMove={seguirBrilho}>
        <BrilhoJanela aria-hidden="true" />
        <ConteudoHero>
          <AvisoHero $dev={areaDev} aria-hidden="true">[!]</AvisoHero>
          <KickerHero>{t.hero.kicker}</KickerHero>
          <TituloHero $repetir={repetirLinha} onClick={() => setRepetirLinha((v) => !v)}>LUIZ GONZAGA</TituloHero>
          <TextoHero>{t.hero.texto}</TextoHero>

          <AcoesHero>
            <BotaoHero as="a" href="#projetos" aria-label={t.hero.verProjetos}>
              {t.hero.verProjetos}
            </BotaoHero>
            <LinkVerMais
              as="button"
              type="button"
              onClick={handleDownloadCV}
              aria-label={t.hero.baixarCurriculo}
            >
              <FaFileDownload />
              {t.hero.baixarCurriculo}
            </LinkVerMais>
          </AcoesHero>

          <RedesSociais>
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
          </RedesSociais>
          <TrocaArea role="group" aria-label={t.hero.areaDestaque}>
            <BotaoArea type="button" $ativo={!areaDev} aria-pressed={!areaDev} onClick={() => setAreaDev(false)}>{t.hero.areaSuporte}</BotaoArea>
            <BotaoArea type="button" $ativo={areaDev} $dev aria-pressed={areaDev} onClick={() => setAreaDev(true)}>{t.hero.areaDev}</BotaoArea>
          </TrocaArea>
          <Atributos>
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
          </Atributos>
        </ConteudoHero>
        </JanelaHero>
        <FaixaFerramentas aria-hidden="true">
          <div>{[...t.hero.faixa, ...t.hero.faixa].map((f, i) => <span key={i}>{f}</span>)}</div>
        </FaixaFerramentas>
      </HeroContainer>
    </SecaoHero>
  );
}

export default Hero;
