import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Modal from './Modal';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import { experiences, type Lang } from '../data/profile';

export default function Experience() {
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const [isModalOpen, setModalOpen] = useState(false);
  const { t, i18n } = useTranslation();
  const lang: Lang = i18n.language === 'en' ? 'en' : 'fr';

  const handleItemClick = useCallback((id: number) => {
    setSelectedItem(id);
    setModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
    setSelectedItem(null);
  }, []);

  const renderDescription = (desc: string[]) => {
    const elements: React.ReactNode[] = [];
    let listBuffer: string[] = [];

    const flushList = (key: string) => {
      if (listBuffer.length) {
        elements.push(
          <div key={`ul-${key}`} style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', margin: '0.25rem 0' }}>
            {listBuffer.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.6rem', alignItems: 'baseline' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-accent-gold)', flexShrink: 0 }}>—</span>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>{item}</span>
              </div>
            ))}
          </div>
        );
        listBuffer = [];
      }
    };

    desc.forEach((raw, idx) => {
      const line = raw.trim();
      const key = `${idx}`;
      if (!line) { flushList(key); elements.push(<div key={`sp-${key}`} style={{ height: '0.5rem' }} />); return; }
      if (line.startsWith('- ')) { listBuffer.push(line.slice(2)); return; }
      if (line.endsWith(':')) {
        flushList(key);
        elements.push(
          <h4 key={`h-${key}`} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text-muted)', letterSpacing: '0.06em', marginTop: '1rem', marginBottom: '0.25rem' }}>
            {line.slice(0, -1).toUpperCase()}
          </h4>
        );
        return;
      }
      flushList(key);
      elements.push(<p key={`p-${key}`} style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>{line}</p>);
    });
    flushList('end');
    return <div style={{ display: 'flex', flexDirection: 'column', gap: '0.1rem' }}>{elements}</div>;
  };

  const selected = selectedItem !== null ? experiences.find(item => item.id === selectedItem) : undefined;

  return (
    <section
      id="experience"
      style={{ background: 'var(--color-section-surface)', borderTop: '1px solid var(--color-border)' }}
      className="py-24 px-6 md:px-16 lg:px-24"
    >
      {/* Header */}
      <div style={{ marginBottom: '3rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)', fontSize: '0.75rem', letterSpacing: '0.1em', display: 'block', marginBottom: '0.75rem' }}>
          04 —
        </span>
        <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
          {t('experience.title')}
        </h2>
      </div>

      {/* Timeline list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        <AnimatePresence mode="wait">
          {experiences.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, delay: index * 0.05 }}
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => handleItemClick(item.id)}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleItemClick(item.id);
                  }
                }}
                aria-haspopup="dialog"
                className="flex flex-col md:grid md:items-start"
                style={{
                  gridTemplateColumns: '10rem 1fr auto',
                  gap: '0 1.5rem',
                  padding: '1.5rem 0',
                  width: '100%',
                  textAlign: 'left',
                  background: 'transparent',
                  borderBottom: '1px solid var(--color-border)',
                  cursor: 'pointer',
                  transition: 'background 0.15s'
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-hover)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                {/* Mobile only — badge + date inline */}
                <div className="flex items-center gap-2 md:hidden" style={{ marginBottom: '0.35rem' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: item.type === 'work' ? 'var(--color-accent-gold)' : 'var(--color-text-muted)',
                    border: `1px solid ${item.type === 'work' ? 'var(--color-accent-gold)' : 'var(--color-border)'}`,
                    borderRadius: '2px',
                    padding: '1px 6px',
                    letterSpacing: '0.06em',
                    whiteSpace: 'nowrap'
                  }}>
                    {item.type === 'work' ? t('experience.badge_work') : item.type === 'project' ? t('experience.badge_project') : t('experience.badge_education')}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text-muted)', letterSpacing: '0.03em' }}>
                    {item.date[lang]}
                  </span>
                  <ArrowUpRight size={15} aria-hidden="true" style={{ marginLeft: 'auto', color: 'var(--color-text-muted)' }} />
                </div>

                {/* Desktop only — date column */}
                <span className="hidden md:block" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text-muted)', letterSpacing: '0.03em', paddingTop: '2px', lineHeight: 1.5, whiteSpace: 'nowrap' }}>
                  {item.date[lang]}
                </span>

                {/* Title + org — always visible */}
                <div>
                  <div style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text)', fontWeight: 500, fontSize: '0.95rem', lineHeight: 1.4 }}>
                    {item.title[lang]}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text-muted)', letterSpacing: '0.04em', marginTop: '0.25rem' }}>
                    {item.organization[lang]}
                  </div>
                </div>

                {/* Desktop only — badge column */}
                <span className="hidden md:inline-flex" style={{ alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: item.type === 'work' ? 'var(--color-accent-gold)' : 'var(--color-text-muted)',
                    border: `1px solid ${item.type === 'work' ? 'var(--color-accent-gold)' : 'var(--color-border)'}`,
                    borderRadius: '2px',
                    padding: '2px 7px',
                    letterSpacing: '0.06em',
                    whiteSpace: 'nowrap'
                  }}>
                    {item.type === 'work' ? t('experience.badge_work') : item.type === 'project' ? t('experience.badge_project') : t('experience.badge_education')}
                  </span>
                  <ArrowUpRight size={15} aria-hidden="true" style={{ color: 'var(--color-text-muted)' }} />
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={selected?.title[lang] || ''}
        illustration={selected?.illustration}
        skills={selected?.skills}
        links={selected?.links?.map(link => ({ ...link, label: link.label[lang] }))}
      >
        {selected && renderDescription(selected.description[lang])}
      </Modal>
    </section>
  );
}
