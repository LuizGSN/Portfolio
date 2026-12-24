import styled, { keyframes } from 'styled-components';

export const NavbarContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 5%;
  background: ${({ theme }) => theme.fundo + 'f5'};
  backdrop-filter: blur(16px);
  position: fixed;
  width: 100%;
  top: 0;
  z-index: 1000;
  transition: all 0.3s ease;
  border-bottom: 1px solid ${({ theme }) => theme.borda};
`;

const varrerLogo = keyframes`
  0% { background-position: 200% center; }
  100% { background-position: -100% center; }
`;

const pulsarGSN = keyframes`
  0%, 100% { text-shadow: 0 0 6px rgba(56, 182, 255, 0.35); }
  50% { text-shadow: 0 0 18px rgba(56, 182, 255, 0.95); }
`;

export const NavLogo = styled.a`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.texto};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0;
  transition: transform 0.3s, color 0.3s;

  text-decoration: none;
  animation: ${pulsarGSN} 2.6s ease-in-out infinite;
  span {
    background: linear-gradient(100deg, ${({ theme }) => theme.destaque} 20%, #ffffff 50%, ${({ theme }) => theme.destaque} 80%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: ${varrerLogo} 3.2s linear infinite;
  }
  &:hover {
    transform: translateY(-2px) scale(1.04);
    letter-spacing: 0.14em;
  }
  transition: transform 0.3s ease, letter-spacing 0.3s ease;

  span {
    color: ${({ theme }) => theme.destaque};
  }
`;

export const NavMenu = styled.nav`
  display: none;
  align-items: center;
  gap: 2rem;

  @media (min-width: 769px) {
    display: flex;
  }

  /* Telas médias: aproxima os itens para caber logo + navegação +
     PT|EN + tema sem apertar, nos dois idiomas. */
  @media (min-width: 769px) and (max-width: 1150px) {
    gap: 1.05rem;
  }
`;

/* Ações à direita do cabeçalho: PT|EN sempre visível (celular e
   computador, sem precisar abrir o menu) ao lado do tema/menu. */
export const AcoesCabecalho = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex: none;

  /* No celular o tema continua dentro do menu compacto, para o
     PT|EN ficar visível sem apertar a barra. */
  @media (max-width: 768px) {
    .tema-cabecalho {
      display: none;
    }
  }
`;

export const IdiomaToggle = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.borda};
  background: ${({ theme }) => theme.superficie};
  clip-path: polygon(
    7px 0, 100% 0, 100% calc(100% - 7px),
    calc(100% - 7px) 100%, 0 100%, 0 7px
  );
  overflow: hidden;

  button {
    min-width: 40px;
    min-height: 40px;
    padding: 0.35rem 0.55rem;
    background: none;
    border: none;
    cursor: pointer;
    font-family: ${({ theme }) => theme.fonteDisplay};
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    color: ${({ theme }) => theme.textoSuave};
    transition: color 0.25s ease, background 0.25s ease;
  }

  button + button {
    border-left: 1px solid ${({ theme }) => theme.borda};
  }

  button[aria-pressed='true'] {
    color: ${({ theme }) => theme.destaque};
    background: ${({ theme }) => theme.brilho};
    text-shadow: 0 0 10px ${({ theme }) => theme.destaque};
  }

  button:hover {
    color: ${({ theme }) => theme.destaque};
  }
`;

export const NavItem = styled.a`
  position: relative;
  font-weight: ${({ $active }) => ($active ? '600' : '500')};
  color: ${({ theme, $active }) => ($active ? theme.texto : theme.textoSuave)};
  text-decoration: none;
  font-size: 1rem;
  padding: 0.5rem 0;

  @media (min-width: 769px) and (max-width: 1150px) {
    font-size: 0.92rem;
  }
  cursor: pointer;
  transition: all 0.3s ease;
  background: none;
  border: none;
  font-family: inherit;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: ${({ $active }) => ($active ? '100%' : '0')};
    height: 2px;
    background: ${({ theme }) => theme.destaque};
    transition: width 0.3s ease;
  }

  &:hover {
    color: ${({ theme }) => theme.destaque};

    &::after {
      width: 100%;
    }
  }
`;

export const MobileMenuButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  cursor: pointer;
  color: ${({ theme }) => theme.texto};
  background: none;
  border: none;
  padding: 0.5rem;
  transition: transform 0.3s;

  &:hover {
    transform: scale(1.1);
  }

  @media (min-width: 769px) {
    display: none;
  }
`;

export const MobileMenuBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 998;
  background: rgba(2, 6, 18, 0.45);
  backdrop-filter: blur(2px);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  transition: opacity 0.25s ease, visibility 0.25s ease;

  @media (min-width: 769px) {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

/* Painel dropdown compacto sob o cabeçalho (janela do Sistema), não tela
   cheia: estreito, alinhado à direita, altura limitada e rolagem própria. */
export const MobileMenu = styled.nav`
  position: fixed;
  top: calc(72px + 0.5rem);
  right: 1rem;
  width: min(300px, calc(100vw - 2rem));
  max-height: min(60dvh, calc(100dvh - 6rem));
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
  scroll-behavior: smooth;
  background: ${({ theme }) => theme.cartaoFundo} padding-box,
    ${({ theme }) => theme.cartaoBorda} border-box;
  backdrop-filter: blur(14px);
  border: 1px solid transparent;
  clip-path: polygon(
    10px 0, 100% 0, 100% calc(100% - 10px),
    calc(100% - 10px) 100%, 0 100%, 0 10px
  );
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.45),
    0 0 24px ${({ theme }) => theme.brilho}, 0 0 24px ${({ theme }) => theme.brilhoSuave};
  z-index: 999;
  padding: 0.5rem 0.75rem 0.625rem;
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  transform: ${({ $open }) =>
    $open ? 'translateY(0) scale(1)' : 'translateY(-10px) scale(0.98)'};
  transform-origin: top right;
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  pointer-events: ${({ $open }) => ($open ? 'auto' : 'none')};
  transition: opacity 0.25s ease, transform 0.25s ease, visibility 0.25s ease;

  ${NavItem} {
    display: flex;
    align-items: center;
    min-height: 44px;
    font-size: 0.95rem;
    padding: 0.5rem 0.375rem;
    border-bottom: 1px solid ${({ theme }) => theme.borda};
    text-align: left;
    flex-shrink: 0;
  }

  ${NavItem}:last-of-type {
    border-bottom: none;
  }

  @media (min-width: 769px) {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    scroll-behavior: auto;
  }
`;

export const MobileMenuRodape = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 0.375rem 0.125rem;
  border-top: 1px solid ${({ theme }) => theme.borda};
  flex-shrink: 0;
`;

export const ThemeToggle = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${({ theme }) => theme.superficie};
  border: 1px solid ${({ theme }) => theme.borda};
  color: ${({ theme }) => theme.texto};
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  .sun, .moon {
    position: absolute;
    transition: all 0.3s ease;
  }

  .sun {
    opacity: ${({ $temaDark }) => ($temaDark ? 0 : 1)};
    transform: ${({ $temaDark }) => ($temaDark ? 'translateY(50px)' : 'translateY(0)')};
  }

  .moon {
    opacity: ${({ $temaDark }) => ($temaDark ? 1 : 0)};
    transform: ${({ $temaDark }) => ($temaDark ? 'translateY(0)' : 'translateY(-50px)')};
  }

  &:hover {
    transform: rotate(30deg);
  }
`;
