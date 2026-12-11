import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { scrollBehavior } from '../lib/motion';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <a
          href="#home"
          className="site-footer-logo"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById('home')?.scrollIntoView({ behavior: scrollBehavior() });
          }}
        >
          AAMD
        </a>

        <p className="site-footer-copy">{t('footer.copyright', { year })}</p>

        <div className="site-footer-actions">
          <a
            href="https://github.com/AbdoulDiouf2"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href="https://www.linkedin.com/in/abdoul-ahad-mback%C3%A9-diouf-5b04b4213/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          <a href="mailto:aad.mbacke691@gmail.com" aria-label={t('contact.email')}>
            <Mail size={17} />
          </a>
          <button
            type="button"
            className="site-footer-top"
            onClick={() => window.scrollTo({ top: 0, behavior: scrollBehavior() })}
          >
            {t('footer.back_to_top')}
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
