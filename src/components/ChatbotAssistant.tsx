import { useState, useRef, useEffect, useCallback } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { motion, AnimatePresence, useDragControls } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';
import { scrollBehavior } from '../lib/motion';
import { experiences, education, skillCategories, facts, type Lang } from '../data/profile';
import { missions, type Localized } from '../data/projects';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

// ── Answers built from the shared profile data ─────────────────────────────
// No fact is duplicated here: projects, experiences, education and skills all
// come from src/data/profile.ts, the same source the visible sections use.

function ageFrom(birthDate: string): number {
  const birth = new Date(birthDate);
  const now = new Date();
  const age = now.getFullYear() - birth.getFullYear();
  const beforeBirthday =
    now.getMonth() < birth.getMonth() ||
    (now.getMonth() === birth.getMonth() && now.getDate() < birth.getDate());
  return beforeBirthday ? age - 1 : age;
}

function generateResponse(question: string, t: (key: string) => string): string {
  const lang: Lang = i18n.language === 'en' ? 'en' : 'fr';
  const l = question.toLowerCase();
  const say = (value: Localized) => value[lang];

  if (/bonjour|salut|hello|bonsoir|hi\b|hey|good morning|good evening/.test(l)) {
    return lang === 'en'
      ? "Hello. I know Abdoul Ahad's background, skills and projects. What would you like to know?"
      : "Bonjour. Je connais le parcours, les compétences et les projets d'Abdoul Ahad. Que souhaitez-vous savoir ?";
  }
  if (/qui est|qui es-tu|présente|abdoul|who is|who are you|introduce/.test(l)) return say(facts.summary);

  if (/formation|étude|diplôme|école|université|académique|education|degree|school|university|academic|studies/.test(l)) {
    const lines = education.map(entry => `${say(entry.degree)} — ${entry.school} (${entry.period})`);
    return (lang === 'en' ? 'Academic background:\n\n' : 'Parcours académique :\n\n') + lines.join('\n');
  }

  if (/expérience|stage|travail|professionnel|emploi|experience|internship|work|professional|job/.test(l)) {
    const lines = experiences.map(entry => `${say(entry.organization)} – ${say(entry.title)} (${say(entry.date)})`);
    return (lang === 'en' ? 'Professional experience:\n\n' : 'Expériences professionnelles :\n\n') + lines.join('\n');
  }

  if (/maadec/.test(l)) return say(facts.maadec);

  if (/orange|sonatel|data catalog|data lineage/.test(l)) {
    return (lang === 'en' ? 'At Orange Sonatel:\n\n' : 'Chez Orange Sonatel :\n\n') + experiences[0].description[lang].join('\n');
  }
  if (/dalkia|gmao|kpi/.test(l)) {
    return (lang === 'en' ? 'At Dalkia EN:\n\n' : 'Chez Dalkia EN :\n\n') + experiences[1].description[lang].join('\n');
  }

  // A project named in the question gets its detail; otherwise a compact list.
  const compact = l.replace(/[\s-]+/g, '');
  const namedProject = missions.find(project => {
    const id = project.id.toLowerCase().replace(/[\s-]+/g, '');
    const shortTitle = project.title.toLowerCase().split(/\s+[—–-]\s+/)[0].replace(/[\s-]+/g, '');
    return compact.length >= 3 && (id.startsWith(compact) || shortTitle.startsWith(compact) || compact.includes(id));
  });
  if (namedProject) {
    return [
      namedProject.title,
      '',
      say(namedProject.context),
      '',
      say(namedProject.pitch),
      '',
      namedProject.stack.join(' · '),
      '',
      '→ ' + say(namedProject.status),
    ].join('\n');
  }

  if (/projet|project|toppal|cockpit|jamora|job ?tracker|jangàt|maad|touba|cps/.test(l)) {
    const lines = missions.map(project => `${project.number} — ${project.title}`);
    const intro = lang === 'en' ? `Projects (${missions.length}):\n\n` : `Projets (${missions.length}) :\n\n`;
    const outro = lang === 'en'
      ? '\n\nTell me which one interests you (for example “TOPPAL”) for the full case study.'
      : '\n\nDites-moi lequel vous intéresse (par exemple « TOPPAL ») pour la fiche détaillée.';
    return intro + lines.join('\n') + outro;
  }

  if (/compétence|technique|technologie|outil|langage|stack|skill|tech|technology|tool|language/.test(l)) {
    const lines = skillCategories.map(category =>
      `${lang === 'en' ? category.titleEn : category.titleFr}: ${category.skills.map(skill => skill.name).join(', ')}`);
    return (lang === 'en' ? 'Tech stack:\n\n' : 'Stack technique :\n\n') + lines.join('\n');
  }

  if (/intérêt|passion|loisir|sport|hobby|interest/.test(l)) return say(facts.interests);
  if (/langue|anglais|français|wolof|language|english|french/.test(l)) return say(facts.languages);
  if (/philosophie|valeur|motivation|vision|philosophy|value/.test(l)) return say(facts.philosophy);
  if (/contact|email|linkedin|joindre|reach/.test(l)) return say(facts.contact);

  if (/âge|age|naissance|born|birth/.test(l)) {
    const age = ageFrom(facts.birthDate);
    return lang === 'en'
      ? `Abdoul Ahad was born on November 12, 2001 (${age} years old).`
      : `Abdoul Ahad est né le 12 novembre 2001 (${age} ans).`;
  }
  if (/où|lieu|habite|localisation|rouen|nantes|gif|where|location|live|based/.test(l)) return say(facts.location);
  if (/python|hadoop|spark|big data|docker|fastapi/.test(l)) return say(facts.stackNote);
  if (/merci|thank/.test(l)) return lang === 'en' ? "You're welcome. Feel free to ask anything else." : "Avec plaisir. N'hésitez pas si vous avez d'autres questions.";
  if (/au revoir|bye|à bientôt|goodbye|see you/.test(l)) return lang === 'en' ? 'Goodbye. Have a great day.' : 'Au revoir. Bonne continuation.';
  if (/futur|objectif|ambition|carrière|future|goal|career/.test(l)) return say(facts.future);

  return t('chatbot.fallback');
}
export default function ChatbotAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 767px)').matches);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const dragControls = useDragControls();
  const { t } = useTranslation();

  const focusChatTrigger = useCallback(() => {
    const mobileTrigger = document.getElementById('mobile-chat-toggle');
    if (toggleRef.current && toggleRef.current.offsetParent !== null) toggleRef.current.focus();
    else mobileTrigger?.focus();
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)');
    const onChange = () => setIsMobile(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!isMobile || !isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobile, isOpen]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{ id: 1, text: t('chatbot.greeting'), sender: 'bot', timestamp: new Date() }]);
    }
  }, [isOpen, messages.length, t]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: scrollBehavior() });
  }, [messages]);

  // The mobile header opens the assistant instead of a floating button.
  useEffect(() => {
    const toggleFromHeader = () => setIsOpen(open => !open);
    window.addEventListener('portfolio:toggle-chatbot', toggleFromHeader);
    return () => window.removeEventListener('portfolio:toggle-chatbot', toggleFromHeader);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        focusChatTrigger();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const focusId = window.setTimeout(() => inputRef.current?.focus(), 0);

    return () => {
      window.clearTimeout(focusId);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, focusChatTrigger]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg: Message = { id: messages.length + 1, text: inputValue, sender: 'user', timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    const current = inputValue;
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const botMsg: Message = { id: messages.length + 2, text: generateResponse(current, t), sender: 'bot', timestamp: new Date() };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 700);
  };

  const renderText = (text: string) => (
    <div style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', lineHeight: 1.65 }}>
      {text.split('\n').map((line, i) => {
        if (!line.trim()) return <div key={i} style={{ height: '0.4rem' }} />;
        return (
          <div key={i} style={{ marginBottom: '1px' }}>
            {line}
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      {/* Toggle button */}
      <motion.button
        ref={toggleRef}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="chatbot-panel"
        className="hidden md:flex items-center justify-center"
        style={{
          position: 'fixed',
          right: '1.5rem',
          bottom: '1.5rem',
          zIndex: 9999,
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '4px',
          width: '46px',
          height: '46px',
          padding: 0,
          color: 'var(--color-text-muted)',
          cursor: 'pointer',
          transition: 'border-color 0.2s, color 0.2s'
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={t('a11y.toggle_chatbot')}
        onMouseEnter={e => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-accent-gold)';
          (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-accent-gold)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-border)';
          (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-text-muted)';
        }}
      >
        {isOpen ? <X size={18} /> : <MessageCircle size={18} />}
      </motion.button>

      {/* Chat window: floating panel on desktop, bottom sheet on mobile */}
      <AnimatePresence>
        {isOpen && isMobile && (
          <motion.div
            key="chat-scrim"
            className="chat-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              setIsOpen(false);
              focusChatTrigger();
            }}
            aria-hidden="true"
          />
        )}
        {isOpen && (
          <motion.div
            key="chat-panel"
            id="chatbot-panel"
            role="dialog"
            aria-label={t('chatbot.title')}
            initial={isMobile ? { y: '100%' } : { opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={isMobile ? { y: '100%' } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: isMobile ? 0.3 : 0.18, ease: 'easeOut' }}
            drag={isMobile ? 'y' : false}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.35 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 120) {
                setIsOpen(false);
                focusChatTrigger();
              }
            }}
            style={{
              position: 'fixed',
              right: isMobile ? 0 : '1.5rem',
              bottom: isMobile ? 0 : '5.5rem',
              width: isMobile ? '100%' : '360px',
              maxWidth: isMobile ? '100%' : 'calc(100vw - 3rem)',
              height: isMobile ? 'min(85dvh, 680px)' : 'min(480px, calc(100vh - 6.5rem))',
              maxHeight: isMobile ? '85dvh' : 'calc(100vh - 6.5rem)',
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderBottom: isMobile ? 'none' : '1px solid var(--color-border)',
              borderRadius: isMobile ? '16px 16px 0 0' : '4px',
              boxShadow: isMobile ? '0 -12px 40px rgba(0, 0, 0, 0.45)' : undefined,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              zIndex: 9999
            }}
          >
            {isMobile && (
              <div
                aria-hidden="true"
                onPointerDown={(event) => dragControls.start(event)}
                style={{ padding: '0.5rem 0 0.25rem', display: 'flex', justifyContent: 'center', flexShrink: 0, cursor: 'grab', touchAction: 'none' }}
              >
                <div style={{ width: '36px', height: '4px', borderRadius: '2px', background: 'var(--color-border)' }} />
              </div>
            )}
            {/* Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.875rem 1rem',
              borderBottom: '1px solid var(--color-border)',
              background: 'var(--color-bg)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Bot size={15} style={{ color: 'var(--color-accent-gold)' }} />
                <div>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', fontWeight: 500, color: 'var(--color-text)' }}>
                    {t('chatbot.title')}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-accent-gold)', display: 'block', letterSpacing: '0.06em' }}>
                    {t('chatbot.subtitle')}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  setIsOpen(false);
                  focusChatTrigger();
                }}
                aria-label={t('experience.close')}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', transition: 'color 0.2s', width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-text)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-muted)')}
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div role="log" aria-live="polite" aria-relevant="additions" style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', background: 'var(--color-bg)' }}>
              {messages.map(msg => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ display: 'flex', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start', gap: '0.5rem', alignItems: 'flex-start' }}
                >
                  {msg.sender === 'bot' && (
                    <div style={{ flexShrink: 0, marginTop: '2px' }}>
                      <Bot size={14} style={{ color: 'var(--color-text-muted)' }} />
                    </div>
                  )}
                  <div style={{
                    maxWidth: '82%',
                    padding: '0.6rem 0.8rem',
                    background: msg.sender === 'user' ? 'var(--color-accent-blue)' : 'var(--color-surface)',
                    border: `1px solid ${msg.sender === 'user' ? 'transparent' : 'var(--color-border)'}`,
                    borderRadius: '4px',
                    color: msg.sender === 'user' ? 'var(--color-on-blue)' : 'var(--color-text)'
                  }}>
                    {msg.sender === 'bot' ? renderText(msg.text) : (
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem' }}>{msg.text}</span>
                    )}
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: msg.sender === 'user' ? 'rgba(255, 255, 255, 0.75)' : 'var(--color-text-muted)', marginTop: '0.3rem', textAlign: 'right' }}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                  {msg.sender === 'user' && (
                    <div style={{ flexShrink: 0, marginTop: '2px' }}>
                      <User size={14} style={{ color: 'var(--color-text-muted)' }} />
                    </div>
                  )}
                </motion.div>
              ))}

              {isTyping && (
                <motion.div role="status" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="sr-only">{t('chatbot.typing')}</span>
                  <Bot size={14} style={{ color: 'var(--color-text-muted)' }} />
                  <div style={{ display: 'flex', gap: '3px', padding: '0.5rem 0.75rem', background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '4px' }}>
                    {[0, 0.15, 0.3].map((delay, i) => (
                      <div key={i} style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--color-text-muted)', animation: 'bounce 1.2s infinite', animationDelay: `${delay}s` }} />
                    ))}
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              style={{ display: 'flex', gap: '0.5rem', padding: '0.75rem', borderTop: '1px solid var(--color-border)', background: 'var(--color-surface)' }}
            >
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                placeholder={t('chatbot.placeholder')}
                aria-label={t('chatbot.input_label')}
                disabled={isTyping}
                style={{
                  flex: 1,
                  minHeight: '44px',
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.8rem',
                  padding: '8px 12px',
                  background: 'var(--color-bg)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '4px',
                  color: 'var(--color-text)'
                }}
                onFocus={e => (e.target.style.borderColor = 'var(--color-accent-gold)')}
                onBlur={e => (e.target.style.borderColor = 'var(--color-border)')}
              />
              <button
                type="submit"
                disabled={isTyping || !inputValue.trim()}
                aria-label={t('contact.send')}
                style={{
                  background: 'transparent',
                  border: '1px solid var(--color-border)',
                  borderRadius: '4px',
                  width: '44px',
                  height: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 0,
                  color: 'var(--color-text-muted)',
                  cursor: isTyping || !inputValue.trim() ? 'not-allowed' : 'pointer',
                  transition: 'border-color 0.2s, color 0.2s, opacity 0.2s',
                  opacity: isTyping || !inputValue.trim() ? 0.4 : 1
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-accent-gold)';
                  (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-accent-gold)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-border)';
                  (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-text-muted)';
                }}
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
