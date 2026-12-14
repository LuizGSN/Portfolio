// Tokens de design centralizados. Todos os componentes devem usar só theme.*
// (nada de cores fixas nem de variáveis CSS --cor-*).

export const temaEscuro = {
  fundo: '#050914',
  superficie: '#0A1226',
  borda: 'rgba(61, 169, 252, 0.35)',
  texto: '#E1E1E1',
  textoSuave: '#A7B8D8',
  destaque: '#3DA9FC',
  destaque2: '#8B5CF6',
  grade: 'rgba(61, 169, 252, 0.07)',
  brilhoVerde: 'rgba(61, 169, 252, 0.08)',
  brilhoRoxo: 'rgba(139, 92, 246, 0.09)',
  whatsapp: '#25D366',
  /* Padrão de card do portfólio todo (aprovado 14/12/2026):
     mesclado azul -> roxo em gradiente, sem alternar cores.
     Suavizado a pedido do Luiz: fundo azul-noite predominante,
     tingimento e borda discretos. */
  cartaoFundo: 'linear-gradient(135deg, rgba(61, 169, 252, 0.07), rgba(10, 18, 38, 0.98) 42%, rgba(139, 92, 246, 0.08))',
  cartaoBorda: 'linear-gradient(135deg, rgba(61, 169, 252, 0.5), rgba(139, 92, 246, 0.5))',
  cartaoBrilho: 'linear-gradient(90deg, rgba(61, 169, 252, 0.08), rgba(139, 92, 246, 0.08))',
  fonteDisplay: "'Rajdhani', 'Space Grotesk', 'Inter', sans-serif",
  fonteCorpo: "'Inter', sans-serif",
  raioMedio: '4px',
  raioGrande: '6px',
  sombra: '0 18px 48px rgba(0, 0, 0, 0.16)',
  sombraElevada: '0 24px 64px rgba(0, 0, 0, 0.24)',
};

export const temaClaro = {
  fundo: '#F7F8FA',
  superficie: '#FFFFFF',
  borda: 'rgba(15, 23, 42, 0.12)',
  texto: '#0F172A',
  textoSuave: '#475569',
  destaque: '#0369A1',
  destaque2: '#7C3AED',
  grade: 'rgba(15, 23, 42, 0.06)',
  brilhoVerde: 'rgba(3, 105, 161, 0.04)',
  brilhoRoxo: 'rgba(109, 40, 217, 0.04)',
  whatsapp: '#128C7E',
  cartaoFundo: 'linear-gradient(135deg, rgba(3, 105, 161, 0.05), #FFFFFF 45%, rgba(124, 58, 237, 0.06))',
  cartaoBorda: 'linear-gradient(135deg, rgba(3, 105, 161, 0.45), rgba(124, 58, 237, 0.45))',
  cartaoBrilho: 'linear-gradient(90deg, rgba(3, 105, 161, 0.06), rgba(124, 58, 237, 0.06))',
  fonteDisplay: "'Rajdhani', 'Space Grotesk', 'Inter', sans-serif",
  fonteCorpo: "'Inter', sans-serif",
  raioMedio: '4px',
  raioGrande: '6px',
  sombra: '0 16px 42px rgba(15, 23, 42, 0.08)',
  sombraElevada: '0 22px 52px rgba(15, 23, 42, 0.13)',
};
