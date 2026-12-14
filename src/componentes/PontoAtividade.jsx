import styled, { keyframes } from 'styled-components';

// Bolinha de "em atividade" (status online) dos itens atuais:
// cargo no Emilio Ribas e ADS em andamento. Azul luminoso no perfil
// de suporte, roxa no de desenvolvedor (html[data-area='dev']).
// Em prefers-reduced-motion o pulso para (regra global) e a bolinha
// continua visível.
const pulsarAtividade = keyframes`
  0% { box-shadow: 0 0 8px currentColor, 0 0 0 0 rgba(61, 169, 252, 0.55); }
  70% { box-shadow: 0 0 8px currentColor, 0 0 0 9px rgba(61, 169, 252, 0); }
  100% { box-shadow: 0 0 8px currentColor, 0 0 0 0 rgba(61, 169, 252, 0); }
`;

const Ponto = styled.span`
  display: inline-block;
  flex: none;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  color: ${({ theme }) => theme.destaque};
  background: ${({ theme }) => theme.destaque};
  animation: ${pulsarAtividade} 1.8s ease-out infinite;

  html[data-area='dev'] & {
    color: ${({ theme }) => theme.destaque2};
    background: ${({ theme }) => theme.destaque2};
  }
`;

function PontoAtividade() {
  return <Ponto role="img" aria-label="em atividade" title="em atividade" />;
}

export default PontoAtividade;
