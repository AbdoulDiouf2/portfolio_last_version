import { useState, useEffect } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { scrollBehavior } from '../lib/motion';

export default function ScrollButton() {
  const { t } = useTranslation();
  const [isAtTop, setIsAtTop] = useState(true);
  const [showButton, setShowButton] = useState(false);
  
  // Throttle the scroll handler to one layout read per animation frame.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setShowButton(scrollY > 100);
      setIsAtTop(maxScroll > 0 ? scrollY < maxScroll / 2 : true);
    };

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    update();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  // Fonction pour aller vers le haut ou le bas selon le contexte
  const handleClick = () => {
    if (isAtTop) {
      // Si on est dans la première moitié de la page, aller en bas
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: scrollBehavior()
      });
    } else {
      // Si on est dans la seconde moitié de la page, aller en haut
      window.scrollTo({
        top: 0,
        behavior: scrollBehavior()
      });
    }
  };
  
  // Calculer l'opacité en fonction de la visibilité
  const buttonOpacity = showButton ? 1 : 0;
  
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: buttonOpacity, y: buttonOpacity ? 0 : 20 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleClick}
      className="hidden md:flex fixed md:right-6 z-40"
      style={{
        bottom: '5rem',
        pointerEvents: showButton ? 'auto' : 'none',
        background: 'transparent',
        border: '1px solid var(--color-border)',
        borderRadius: '4px',
        padding: '10px',
        color: 'var(--color-text-muted)',
        cursor: 'pointer'
      }}
      aria-label={isAtTop ? t('scroll.down') : t('scroll.up')}
    >
      {isAtTop ? <ArrowDown className="w-6 h-6" /> : <ArrowUp className="w-6 h-6" />}
    </motion.button>
  );
}
