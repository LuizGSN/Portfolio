// Tokens de design centralizados. Todos os componentes devem usar só theme.*
// (nada de cores fixas nem de variáveis CSS --cor-*).

export const temaEscuro = {
  fundo: '#04070F',
  superficie: '#0A1428',
  borda: 'rgba(56, 182, 255, 0.35)',
  texto: '#F2FAFF',
  textoSuave: '#A9CCE8',
  destaque: '#38B6FF',
  destaque2: '#BFE9FF',
  grade: 'rgba(56, 182, 255, 0.06)',
  brilhoVerde: 'rgba(56, 182, 255, 0.08)',
  brilhoRoxo: 'rgba(56, 182, 255, 0.05)',
  whatsapp: '#25D366',
  /* Paleta "Janela do Sistema" (aprovada 14/12/2026): preto profundo,
     card escuro neutro com borda azul luminosa fina, sem roxo nem
     gradiente azul->roxo. destaque2 é o azul-gelo de apoio (modo dev). */
  cartaoFundo: 'linear-gradient(#0A1428, #0A1428)',
  cartaoBorda: 'linear-gradient(rgba(56, 182, 255, 0.55), rgba(56, 182, 255, 0.55))',
  cartaoBrilho: 'linear-gradient(rgba(56, 182, 255, 0.07), rgba(56, 182, 255, 0.07))',
  fonteDisplay: "'Clash Display', 'Rajdhani', 'Space Grotesk', sans-serif",
  fonteCorpo: "'Inter', sans-serif",
  raioMedio: '4px',
  raioGrande: '6px',
  sombra: '0 18px 48px rgba(0, 0, 0, 0.16)',
  sombraElevada: '0 24px 64px rgba(0, 0, 0, 0.24)',
};

export const temaClaro = {
  fundo: '#EEF6FD',
  superficie: '#FFFFFF',
  borda: 'rgba(3, 105, 161, 0.25)',
  texto: '#07182E',
  textoSuave: '#3D5A76',
  destaque: '#0369A1',
  destaque2: '#38B6FF',
  grade: 'rgba(3, 105, 161, 0.07)',
  brilhoVerde: 'rgba(56, 182, 255, 0.06)',
  brilhoRoxo: 'rgba(56, 182, 255, 0.04)',
  whatsapp: '#128C7E',
  cartaoFundo: 'linear-gradient(#FFFFFF, #FFFFFF)',
  cartaoBorda: 'linear-gradient(rgba(3, 105, 161, 0.45), rgba(3, 105, 161, 0.45))',
  cartaoBrilho: 'linear-gradient(rgba(56, 182, 255, 0.08), rgba(56, 182, 255, 0.08))',
  fonteDisplay: "'Clash Display', 'Rajdhani', 'Space Grotesk', sans-serif",
  fonteCorpo: "'Inter', sans-serif",
  raioMedio: '4px',
  raioGrande: '6px',
  sombra: '0 16px 42px rgba(15, 23, 42, 0.08)',
  sombraElevada: '0 22px 52px rgba(15, 23, 42, 0.13)',
};
