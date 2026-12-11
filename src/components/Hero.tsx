import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Download } from 'lucide-react';
import { missions } from '../data/projects';
import { experiences } from '../data/profile';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 }
  }
};

const lineVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

export default function Hero() {
  const { t } = useTranslation();
  const stats = [
    { value: String(experiences.length), label: t('hero.stats.experiences') },
    { value: String(missions.length), label: t('hero.stats.projects') },
    { value: '2', label: t('hero.stats.countries') },
  ];

  return (
    <section
      id="home"
      style={{ background: 'transparent' }}
      className="hero-section min-h-screen flex items-start md:items-center px-6 md:px-16 lg:px-24 pt-24 md:pt-16 lg:pt-14"
    >
      <div className="relative z-10 grid w-full items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          <motion.span
            variants={lineVariants}
            style={{
              fontFamily: 'var(--font-mono)',
              color: 'var(--color-accent-gold)',
              fontSize: '0.8rem',
              letterSpacing: '0.1em',
              display: 'block',
              marginBottom: '1.5rem'
            }}
          >
            {t('hero.index')}
          </motion.span>

          <motion.h1
            variants={lineVariants}
            style={{
              fontFamily: 'var(--font-display)',
              color: 'var(--color-text)',
              fontSize: 'clamp(3rem, 6.2vw, 5.5rem)',
              fontWeight: 300,
              lineHeight: 1.02,
              letterSpacing: '-0.025em',
              marginBottom: '1.75rem'
            }}
          >
            Abdoul Ahad<br />Mbacké DIOUF
          </motion.h1>

          <motion.div
            variants={lineVariants}
            style={{ display: 'flex', alignItems: 'flex-start', gap: '1.1rem', marginBottom: '2rem' }}
          >
            <span
              aria-hidden="true"
              style={{ width: '48px', height: '1px', background: 'var(--color-accent-gold)', marginTop: '0.7rem', flexShrink: 0 }}
            />
            <p style={{ margin: 0, fontFamily: 'var(--font-body)', color: 'var(--color-text)', fontSize: '1.05rem', lineHeight: 1.5 }}>
              {t('hero.role')}
              <span style={{
                display: 'block',
                marginTop: '0.35rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--color-text-muted)'
              }}>
                {t('hero.focus')}
              </span>
            </p>
          </motion.div>

          <motion.div
            variants={lineVariants}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2.4rem' }}
          >
            <a href="#projects" className="btn-primary">
              {t('hero.cta')}
            </a>
            <a
              href="/Documents/CV_Abdoul_Ahad_Data.pdf"
              download="CV_Abdoul_Ahad_Data.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Download size={15} />
              {t('hero.cv')}
            </a>
          </motion.div>

          <motion.div
            variants={lineVariants}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'clamp(1.5rem, 2.5vw, 2.5rem)',
              paddingTop: '2rem',
              borderTop: '1px solid var(--color-border)',
            }}
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                  fontWeight: 300,
                  color: 'var(--color-accent-gold)',
                  lineHeight: 1,
                  marginBottom: '0.3rem',
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--color-text-muted)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          variants={lineVariants}
          className="hero-visual flex"
        >
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-arc" aria-hidden="true" />
          <div className="hero-portrait">
            <img
              src="Images/hero-cutout.webp"
              alt="Portrait d'Abdoul Ahad Mbacké Diouf en costume bleu"
              width={1200}
              height={1800}
              loading="eager"
              decoding="async"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
