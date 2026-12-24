import Hero from '../componentes/Hero/Hero';
import Resultados from '../componentes/Resultados/Resultados';
import Sobre from '../componentes/Sobre/Sobre';
import Experiencia from '../componentes/Experiencia/Experiencia';
import Habilidades from '../componentes/Habilidades/Habilidades';
import Projetos from '../componentes/Projetos/Projetos';
import Formacao from '../componentes/Formacao/Formacao';
import Contato from '../componentes/Contato/Contato';
import { MarqueeFerramentas } from '../componentes/Premium/Premium';

function PaginaInicial() {
  return (
    <>
      <Hero />
      <MarqueeFerramentas />
      <Resultados />
      <Sobre />
      <Experiencia />
      <Habilidades />
      <Projetos />
      <Formacao />
      <Contato />
    </>
  );
}

export default PaginaInicial;
