import React from 'react';
import { Menu, X, Github, Linkedin, Mail, Phone, Briefcase, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';
import { scrollBehavior } from '../lib/motion';
import ThemeToggle from './ThemeToggle';

export default function Header() {
  const [isOpen, setIsOpen] = React.useState(false);
  const { t } = useTranslation();

  const navLinks = [
    { key: 'nav.home', href: '#home' },
    { key: 'nav.about', href: '#about' },
    { key: 'nav.skills', href: '#skills' },
    { key: 'nav.experience', href: '#experience' },
    { key: 'nav.projects', href: '#projects' },
    { key: 'nav.contact', href: '#contact' }
  ];

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const id = targetId.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      if (isOpen) setIsOpen(false);
      window.scrollTo({ top: el.offsetTop, behavior: scrollBehavior() });
    }
  };

  const toggleLang = () => {
    const next = i18n.language === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(next);
    localStorage.setItem('lang', next);
  };

  const lang = i18n.language === 'fr' ? 'fr' : 'en';

  return (
    <header
      style={{ background: 'var(--color-bg)', borderBottom: '1px solid var(--color-border)' }}
      className="fixed w-full top-0 z-50"
    >
      <nav className="container mx-auto px-6 py-3 md:py-3 lg:py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleSmoothScroll(e, '#home')}
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--color-text)',
              fontSize: '1.25rem',
              fontWeight: 400,
              textDecoration: 'none',
              letterSpacing: '0.05em',
              display: 'inline-flex',
              alignItems: 'center',
              minHeight: '44px'
            }}
          >
            AAMD
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-3 lg:gap-8">
            <div className="flex gap-3 lg:gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--color-text-muted)',
                    fontSize: '0.8rem',
                    textDecoration: 'none',
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-text)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-muted)')}
                >
                  {t(link.key)}
                </a>
              ))}
            </div>

            {/* Lang toggle */}
            <button
              onClick={toggleLang}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.05em',
                padding: '10px 6px',
                minHeight: '44px',
                display: 'inline-flex',
                alignItems: 'center'
              }}
              aria-label={t('a11y.toggle_language')}
            >
              <span style={{ color: lang === 'fr' ? 'var(--color-accent-gold)' : 'var(--color-text-muted)' }}>FR</span>
              <span aria-hidden="true" style={{ color: 'var(--color-text-muted)', margin: '0 4px' }}>/</span>
              <span style={{ color: lang === 'en' ? 'var(--color-accent-gold)' : 'var(--color-text-muted)' }}>EN</span>
            </button>

            <ThemeToggle />

            <div className="hidden md:flex">
              <SocialLinks />
            </div>
          </div>

          {/* Mobile actions: chat + menu. The group hides from md up. */}
          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <button
              id="mobile-chat-toggle"
              onClick={() => window.dispatchEvent(new CustomEvent('portfolio:toggle-chatbot'))}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}
              aria-label={t('a11y.toggle_chatbot')}
              aria-haspopup="dialog"
            >
              <MessageCircle size={22} />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}
              aria-label={t('a11y.toggle_menu')}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div
            id="mobile-menu"
            style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '4px' }}
            className="md:hidden mt-4 p-4"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  style={{
                    fontFamily: 'var(--font-body)',
                    color: 'var(--color-text-muted)',
                    fontSize: '0.9rem',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    minHeight: '44px'
                  }}
                >
                  {t(link.key)}
                </a>
              ))}
              <div className="flex items-center justify-between pt-2" style={{ borderTop: '1px solid var(--color-border)' }}>
                <SocialLinks />
                <button
                  onClick={toggleLang}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    minHeight: '44px',
                    display: 'inline-flex',
                    alignItems: 'center'
                  }}
                >
                  <span style={{ color: lang === 'fr' ? 'var(--color-accent-gold)' : 'var(--color-text-muted)' }}>FR</span>
                  <span aria-hidden="true" style={{ color: 'var(--color-text-muted)', margin: '0 4px' }}>/</span>
                  <span style={{ color: lang === 'en' ? 'var(--color-accent-gold)' : 'var(--color-text-muted)' }}>EN</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

const socialLinkStyle: React.CSSProperties = {
  color: 'var(--color-text-muted)',
  transition: 'color 0.2s',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '44px',
  height: '44px',
};

const SocialLinks = () => {
  const { t } = useTranslation();
  return (
  <div className="social-links flex items-center gap-1">
    <a href="https://maadec.vercel.app/" target="_blank" rel="noopener noreferrer" title="MAADEC" aria-label="MAADEC"
      style={socialLinkStyle}
      onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-accent-gold)')}
      onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-muted)')}
    >
      <Briefcase size={18} />
    </a>
    <a href="https://github.com/AbdoulDiouf2" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
      style={socialLinkStyle}
      onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-text)')}
      onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-muted)')}
    >
      <Github size={18} />
    </a>
    <a href="https://www.linkedin.com/in/abdoul-ahad-mback%C3%A9-diouf-5b04b4213/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
      style={socialLinkStyle}
      onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-text)')}
      onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-muted)')}
    >
      <Linkedin size={18} />
    </a>
    <a href="mailto:aad.mbacke691@gmail.com" aria-label="Email"
      style={socialLinkStyle}
      onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-text)')}
      onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-muted)')}
    >
      <Mail size={18} />
    </a>
    <a href="tel:+33749051879" aria-label={t('contact.phone')}
      style={socialLinkStyle}
      onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-text)')}
      onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-muted)')}
    >
      <Phone size={18} />
    </a>
  </div>
  );
};
