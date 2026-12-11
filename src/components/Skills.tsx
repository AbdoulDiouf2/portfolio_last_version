import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

import { skillCategories } from '../data/profile';

function levelLabel(level: number, t: (k: string) => string): string {
  switch (level) {
    case 1: return t('skills.level_beginner');
    case 2: return t('skills.level_intermediate');
    case 3: return t('skills.level_advanced');
    case 4: return t('skills.level_expert');
    case 5: return t('skills.level_expert');
    default: return '';
  }
}

function levelColor(level: number): string {
  if (level >= 4) return 'var(--color-accent-gold)';
  if (level === 3) return 'var(--color-text-muted)';
  return 'var(--color-border)';
}

const qualities = ['Rigueur', 'Dynamisme', "Esprit d'équipe", "Capacité d'adaptation", "Amélioration continue"];
const qualitiesEn = ['Rigour', 'Drive', 'Team spirit', 'Adaptability', 'Continuous improvement'];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const { t, i18n } = useTranslation();
  const isEn = i18n.language === 'en';

  const filters = [
    { name: 'all', label: t('skills.filter_all') },
    { name: 'programming', label: t('skills.filter_programming') },
    { name: 'data', label: t('skills.filter_data') },
    { name: 'devops', label: t('skills.filter_dev') },
    { name: 'tools', label: t('skills.filter_tools') },
  ];

  const visible = skillCategories.filter(c => activeFilter === 'all' || c.category === activeFilter);

  return (
    <section
      id="skills"
      style={{ background: 'var(--color-section-surface)', borderTop: '1px solid var(--color-border)' }}
      className="py-24 px-6 md:px-16 lg:px-24"
    >
      {/* Header */}
      <div style={{ marginBottom: '3rem' }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          color: 'var(--color-text-muted)',
          fontSize: '0.75rem',
          letterSpacing: '0.1em',
          display: 'block',
          marginBottom: '0.75rem'
        }}>
          03 —
        </span>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--color-text)',
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 300,
          letterSpacing: '-0.02em',
          marginBottom: '0.5rem'
        }}>
          {t('skills.title')}
        </h2>
        <p style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
          {t('skills.subtitle')}
        </p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.5rem' }}>
        {filters.map(f => (
          <button
            key={f.name}
            type="button"
            onClick={() => setActiveFilter(f.name)}
            aria-pressed={activeFilter === f.name}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              letterSpacing: '0.05em',
              padding: '6px 14px',
              minHeight: '44px',
              display: 'inline-flex',
              alignItems: 'center',
              border: `1px solid ${activeFilter === f.name ? 'var(--color-accent-gold)' : 'var(--color-border)'}`,
              borderRadius: '2px',
              background: activeFilter === f.name ? 'transparent' : 'transparent',
              color: activeFilter === f.name ? 'var(--color-accent-gold)' : 'var(--color-text-muted)',
              cursor: 'pointer',
              transition: 'border-color 0.2s, color 0.2s, background-color 0.2s'
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Skill grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <AnimatePresence mode="wait">
          {visible.map(cat => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              style={{
                background: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                borderRadius: '4px',
                padding: '1.5rem'
              }}
            >
              <h3 style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--color-text)',
                fontSize: '0.875rem',
                fontWeight: 500,
                marginBottom: '1.25rem',
                paddingBottom: '0.75rem',
                borderBottom: '1px solid var(--color-border)'
              }}>
                {isEn ? cat.titleEn : cat.titleFr}
              </h3>

              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {cat.skills.map(skill => (
                  <li key={skill.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text)', letterSpacing: '0.02em' }}>
                        {skill.name}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text-muted)', letterSpacing: '0.04em' }}>
                        {levelLabel(skill.level, t)}
                      </span>
                    </div>
                    {/* Progress bar */}
                    <div style={{ width: '100%', height: '2px', background: 'var(--color-border)', borderRadius: '1px' }}>
                      <div style={{
                        height: '2px',
                        borderRadius: '1px',
                        width: '100%',
                        transform: `scaleX(${skill.level * 0.2})`,
                        transformOrigin: 'left',
                        background: levelColor(skill.level),
                        transition: 'transform 0.4s ease'
                      }} />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Personal qualities */}
      <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '2rem' }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          color: 'var(--color-text-muted)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          display: 'block',
          marginBottom: '1rem'
        }}>
          {t('skills.qualities_title')}
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {(isEn ? qualitiesEn : qualities).map((q) => (
            <span key={q} style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--color-text-muted)',
              border: '1px solid var(--color-border)',
              borderRadius: '2px',
              padding: '4px 10px',
              letterSpacing: '0.04em'
            }}>
              {q}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
