import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  NavbarContainer,
  NavLogo,
  NavMenu,
  NavItem,
  MobileMenuButton,
  MobileMenu,
  MobileMenuBackdrop,
  MobileMenuRodape,
  ThemeToggle,
  AcoesCabecalho,
  IdiomaToggle,
} from './estilos';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import { useIdioma } from '../../idioma/Idioma';

const navCaminhos = [
  { path: '/', isHash: false },
  { path: '#resultados', isHash: true },
  { path: '#sobre', isHash: true },
  { path: '#experiencia', isHash: true },
  { path: '#habilidades', isHash: true },
  { path: '#projetos', isHash: true },
  { path: '#formacao', isHash: true },
  { path: '#contato', isHash: true },
];

export default function Cabecalho({ alternarTema, temaDark }) {
  const { idioma, t, definirIdioma } = useIdioma();
  const navItems = navCaminhos.map((item, indice) => ({
    ...item,
    label: t.cabecalho.nav[indice],
  }));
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
    if (!mobileOpen) return undefined;

    /* Trava a rolagem da página enquanto o painel está aberto;
       a rolagem acontece dentro do próprio painel. */
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        botaoMenuRef.current?.focus();
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 769) setMobileOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = overflowAnterior;
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (location.hash) {
      setActiveSection(location.hash);
    } else if (window.scrollY < 100) {
      setActiveSection(null);
    }
  }, [location]);

  const handleNavigation = (path, isHash = false) => {
    const estavaAberto = mobileOpen;
    setMobileOpen(false);

    const navegar = () => {
      if (isHash) {
        const element = document.getElementById(path.replace('#', ''));
        element?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    /* Espera o painel fechar e a rolagem da página destravar. */
    if (estavaAberto) {
      requestAnimationFrame(() => requestAnimationFrame(navegar));
    } else {
      navegar();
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
          <span>Luiz</span>GSN
        </NavLogo>

        <NavMenu>
          {navItems.map((item) => (
            <NavItem
              key={item.path}
              href={item.path}
              data-nav="true"
              $active={isActive(item.path, item.isHash)}
              onClick={(e) => { e.preventDefault(); handleNavigation(item.path, item.isHash); }}
            >
              {item.label}
            </NavItem>
          ))}

        </NavMenu>

        <AcoesCabecalho>
          <IdiomaToggle role="group" aria-label={t.cabecalho.trocarIdioma}>
            <button
              type="button"
              aria-pressed={idioma === 'pt'}
              onClick={() => definirIdioma('pt')}
            >
              PT
            </button>
            <button
              type="button"
              aria-pressed={idioma === 'en'}
              onClick={() => definirIdioma('en')}
            >
              EN
            </button>
          </IdiomaToggle>

          <ThemeToggle
            className="tema-cabecalho"
            onClick={alternarTema}
            $temaDark={temaDark}
            aria-label={temaDark ? t.cabecalho.ativarClaro : t.cabecalho.ativarEscuro}
          >
            <FiSun className="sun" />
            <FiMoon className="moon" />
          </ThemeToggle>

          <MobileMenuButton
            ref={botaoMenuRef}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="menu-mobile"
            aria-label={mobileOpen ? t.cabecalho.fecharMenu : t.cabecalho.abrirMenu}
          >
            {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </MobileMenuButton>
        </AcoesCabecalho>
      </NavbarContainer>

      <MobileMenuBackdrop
        $open={mobileOpen}
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
      />

      <MobileMenu
        id="menu-mobile"
        $open={mobileOpen}
        aria-hidden={!mobileOpen}
        aria-label={t.cabecalho.navegacaoPrincipal}
      >
        {navItems.map((item) => (
          <NavItem
            key={item.path}
            as="button"
            $active={isActive(item.path, item.isHash)}
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => handleNavigation(item.path, item.isHash)}
          >
            {item.label}
          </NavItem>
        ))}
        <MobileMenuRodape>
          <ThemeToggle
            onClick={alternarTema}
            $temaDark={temaDark}
            tabIndex={mobileOpen ? 0 : -1}
            aria-label={temaDark ? t.cabecalho.ativarClaro : t.cabecalho.ativarEscuro}
          >
            <FiSun className="sun" />
            <FiMoon className="moon" />
          </ThemeToggle>
        </MobileMenuRodape>
      </MobileMenu>
    </>
  );
}
