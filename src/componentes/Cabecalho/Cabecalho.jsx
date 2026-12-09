import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  NavbarContainer,
  NavLogo,
  NavMenu,
  NavItem,
  MobileMenuButton,
  MobileMenu,
  ThemeToggle,
} from './estilos';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';

const navItems = [
  { label: 'Início', path: '/', isHash: false },
  { label: 'Resultados', path: '#resultados', isHash: true },
  { label: 'Sobre', path: '#sobre', isHash: true },
  { label: 'Experiência', path: '#experiencia', isHash: true },
  { label: 'Habilidades', path: '#habilidades', isHash: true },
  { label: 'Projetos', path: '#projetos', isHash: true },
  { label: 'Formação', path: '#formacao', isHash: true },
  { label: 'Contato', path: '#contato', isHash: true },
];

export default function Cabecalho({ alternarTema, temaDark }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const location = useLocation();
  const botaoMenuRef = useRef(null);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { root: null, rootMargin: '0px', threshold: 0.5 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        botaoMenuRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (location.hash) {
      setActiveSection(location.hash);
    } else if (window.scrollY < 100) {
      setActiveSection(null);
    }
  }, [location]);

  const handleNavigation = (path, isHash = false) => {
    setMobileOpen(false);

    if (isHash) {
      const element = document.getElementById(path.replace('#', ''));
      element?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isActive = (path, isHash) => {
    if (path === '/' && !isHash) {
      return window.scrollY < 100 && !activeSection;
    }
    if (isHash) {
      return activeSection === path || location.hash === path;
    }
    return location.pathname === path;
  };

  return (
    <>
      <NavbarContainer $scrolled={scrolled}>
        <NavLogo
          as={Link}
          to="/"
          onClick={(e) => { e.preventDefault(); handleNavigation('/'); }}
        >
          <span>Luiz</span>Gonzaga
        </NavLogo>

        <NavMenu>
          {navItems.map((item) => (
            <NavItem
              key={item.path}
              href={item.path}
              $active={isActive(item.path, item.isHash)}
              onClick={(e) => { e.preventDefault(); handleNavigation(item.path, item.isHash); }}
            >
              {item.label}
            </NavItem>
          ))}

          <ThemeToggle
            onClick={alternarTema}
            $temaDark={temaDark}
            aria-label={temaDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
          >
            <FiSun className="sun" />
            <FiMoon className="moon" />
          </ThemeToggle>
        </NavMenu>

        <MobileMenuButton
          ref={botaoMenuRef}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </MobileMenuButton>
      </NavbarContainer>

      <MobileMenu $open={mobileOpen} aria-hidden={!mobileOpen}>
        {navItems.map((item) => (
          <NavItem
            key={item.path}
            as="button"
            $active={isActive(item.path, item.isHash)}
            onClick={() => handleNavigation(item.path, item.isHash)}
          >
            {item.label}
          </NavItem>
        ))}
        <ThemeToggle
          onClick={alternarTema}
          $temaDark={temaDark}
          aria-label={temaDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
        >
          <FiSun className="sun" />
          <FiMoon className="moon" />
        </ThemeToggle>
      </MobileMenu>
    </>
  );
}
