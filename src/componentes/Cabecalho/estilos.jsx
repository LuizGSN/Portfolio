import styled from 'styled-components';

export const NavbarContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 5%;
  background: ${({ theme }) => theme.fundo + 'e6'};
  backdrop-filter: blur(12px);
  position: fixed;
  width: 100%;
  top: 0;
  z-index: 1000;
  transition: all 0.3s ease;
  border-bottom: 1px solid ${({ theme }) => theme.borda};
`;

export const NavLogo = styled.div`
  font-family: ${({ theme }) => theme.fonteDisplay};
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.texto};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: transform 0.3s, color 0.3s;

  &:hover {
    color: ${({ theme }) => theme.destaque};
    transform: translateY(-2px);
  }

  span {
    color: ${({ theme }) => theme.destaque};
  }
`;

export const NavMenu = styled.nav`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    display: none;
  }
`;

export const NavItem = styled.a`
  position: relative;
  font-weight: ${({ $active }) => ($active ? '600' : '500')};
  color: ${({ theme, $active }) => ($active ? theme.texto : theme.textoSuave)};
  text-decoration: none;
  font-size: 1rem;
  padding: 0.5rem 0;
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
  display: none;
  cursor: pointer;
  color: ${({ theme }) => theme.texto};
  background: none;
  border: none;
  padding: 0.5rem;
  transition: transform 0.3s;

  &:hover {
    transform: scale(1.1);
  }

  @media (max-width: 768px) {
    display: block;
  }
`;

export const MobileMenu = styled.div`
  position: fixed;
  top: 0;
  right: 0;
  width: 70%;
  height: 100dvh;
  background: ${({ theme }) => theme.superficie};
  border-left: 1px solid ${({ theme }) => theme.borda};
  z-index: 999;
  padding: 6rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  transform: ${({ $open }) => ($open ? 'translateX(0)' : 'translateX(100%)')};
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  transition: transform 0.3s ease, visibility 0.3s ease;

  ${NavItem} {
    font-size: 1.2rem;
    padding: 0.75rem 0;
    border-bottom: 1px solid ${({ theme }) => theme.borda};
    text-align: left;
  }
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
