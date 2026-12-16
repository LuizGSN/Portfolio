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

// Status por perfil: trocar Suporte Técnico <-> Desenvolvedor Full Stack
// muda os valores das barras e dos contadores (animados), não só a cor.
// Inglês fluente fica 100 nos dois perfis, como o Luiz pediu.
const atributos = [
  { rotulo: 'Suporte técnico', suporte: 94, dev: 85, grupo: 'suporte' },
  { rotulo: 'Infraestrutura de TI', suporte: 88, dev: 80, grupo: 'suporte' },
  { rotulo: 'Desenvolvimento Full Stack', suporte: 72, dev: 90, grupo: 'dev' },
  { rotulo: 'Inglês fluente', suporte: 100, dev: 100, grupo: 'ambos' },
];
const ferramentas = ['GLPI','Active Directory','Microsoft 365','React','Node.js','PostgreSQL','Docker','Python'];

function Hero() {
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
    const cvUrl = '/docs/LuizGSN-CV.pdf';
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = 'LuizGSN-CV-novo.pdf';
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
          <KickerHero>Suporte Técnico &amp; Desenvolvedor Full Stack</KickerHero>
          <TituloHero $repetir={repetirLinha} onClick={() => setRepetirLinha((v) => !v)}>LUIZ GONZAGA</TituloHero>
          <TextoHero>
            Suporte técnico remoto com GLPI, Active Directory e Microsoft
            365, inglês fluente e base sólida em desenvolvimento Full
            Stack. Pronto para atuar de onde sua equipe estiver.
          </TextoHero>

          <AcoesHero>
            <BotaoHero as="a" href="#projetos" aria-label="Ver projetos">
              Ver projetos
            </BotaoHero>
            <LinkVerMais
              as="button"
              type="button"
              onClick={handleDownloadCV}
              aria-label="Baixar currículo"
            >
              <FaFileDownload />
              Baixar currículo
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
          <TrocaArea role="group" aria-label="Área em destaque">
            <BotaoArea type="button" $ativo={!areaDev} aria-pressed={!areaDev} onClick={() => setAreaDev(false)}>Suporte Técnico</BotaoArea>
            <BotaoArea type="button" $ativo={areaDev} $dev aria-pressed={areaDev} onClick={() => setAreaDev(true)}>Desenvolvedor Full Stack</BotaoArea>
          </TrocaArea>
          <Atributos>
            {atributos.map((a) => {
              const valor = areaDev ? a.dev : a.suporte;
              return (
              <Atributo key={a.rotulo} $dev={areaDev} $valor={valor} $apagado={a.grupo !== 'ambos' && (areaDev ? a.grupo === 'suporte' : a.grupo === 'dev')}>
                <span>{a.rotulo}</span><span><NumeroAnimado valor={valor} /></span>
                <i aria-hidden="true"><b /></i>
              </Atributo>
              );
            })}
          </Atributos>
        </ConteudoHero>
        </JanelaHero>
        <FaixaFerramentas aria-hidden="true">
          <div>{[...ferramentas, ...ferramentas].map((f, i) => <span key={i}>{f}</span>)}</div>
        </FaixaFerramentas>
      </HeroContainer>
    </SecaoHero>
  );
}

export default Hero;
