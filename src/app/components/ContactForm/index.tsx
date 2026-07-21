import { useState, FormEvent } from "react";
import { toast } from 'react-toastify';
import RingLoader from "react-spinners/RingLoader";
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import TextInput from "./TextInput";
import TextArea from "./TextArea";
import { ScrambleText } from "../Decrypt";

type Mode = 'choice' | 'wizard' | 'direct' | 'email';

const STEPS = [
  { key: 'type', options: ['roblox', 'web', 'app', 'software', 'ai'], ns: 'types' },
  { key: 'scope', options: ['mvp', 'complete', 'scale'], ns: 'scopes' },
  { key: 'timeline', options: ['asap', 'months', 'flexible'], ns: 'timelines' },
] as const;

const stepVariants = {
  enter: { opacity: 0, x: 60 },
  center: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, x: -60, transition: { duration: 0.25, ease: 'easeIn' } },
};

export default function ContactForm() {
  const t = useTranslations('home.contact');
  const [mode, setMode] = useState<Mode>('choice');
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selections, setSelections] = useState<Record<string, string | null>>({
    type: null,
    scope: null,
    timeline: null,
  });
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const totalSteps = STEPS.length + 1;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const selectOption = (stepKey: string, option: string) => {
    setSelections((prev) => ({ ...prev, [stepKey]: option }));
    setTimeout(() => setStep((s) => Math.min(s + 1, totalSteps - 1)), 180);
  };

  const stepLabel = (index: number) =>
    index === 0 ? t('stepType') : index === 1 ? t('stepScope') : index === 2 ? t('stepTimeline') : t('stepDetails');

  const selectionLabel = (stepIndex: number) => {
    const s = STEPS[stepIndex];
    const value = selections[s.key];
    return value ? t(`${s.ns}.${value}`) : null;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selections.type || !selections.scope || !selections.timeline) {
      toast.error(t('selectAll'));
      setStep(0);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          projectType: t(`types.${selections.type}`),
          scope: t(`scopes.${selections.scope}`),
          timeline: t(`timelines.${selections.timeline}`),
        }),
      });
      if (!res.ok) throw new Error('Request failed');

      toast.success(t('success'));
      setFormData({ firstName: "", lastName: "", email: "", phone: "", message: "" });
      setSelections({ type: null, scope: null, timeline: null });
      setStep(0);
      setMode('choice');
    } catch (error) {
      console.error('Error sending email:', error);
      toast.error(t('error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEmailSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Request failed');

      toast.success(t('success'));
      setFormData({ firstName: "", lastName: "", email: "", phone: "", message: "" });
      setMode('choice');
    } catch (error) {
      console.error('Error sending email:', error);
      toast.error(t('error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/557193485320?text=${encodeURIComponent('Olá! Vim pelo site da Icarus.')}`;

  if (mode === 'choice') {
    return (
      <div className="w-full max-w-3xl z-30 flex flex-col gap-4 px-2">
        <motion.button
          type="button"
          onClick={() => setMode('wizard')}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="group border border-icarus-line hover:border-icarus-bright bg-icarus-surface/60 transition-colors p-6 md:p-8 flex items-center justify-between gap-6 text-left"
        >
          <div className="flex flex-col gap-2">
            <span className="chrome-mono text-[10px] text-icarus-bright">{t('choiceWizardKicker')}</span>
            <span className="clash-display text-2xl md:text-4xl text-white group-hover:text-icarus-bright transition-colors">
              {t('choiceWizardTitle')}
            </span>
            <span className="text-sm text-icarus-muted">{t('choiceWizardDescription')}</span>
          </div>
          <span className="text-icarus-bright text-2xl md:text-4xl transition-transform group-hover:translate-x-2 shrink-0">→</span>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => setMode('direct')}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="group border border-icarus-line hover:border-icarus-bright bg-icarus-surface/60 transition-colors p-6 md:p-8 flex items-center justify-between gap-6 text-left"
        >
          <div className="flex flex-col gap-2">
            <span className="chrome-mono text-[10px] text-icarus-bright">{t('choiceDirectKicker')}</span>
            <span className="clash-display text-2xl md:text-4xl text-white group-hover:text-icarus-bright transition-colors">
              {t('choiceDirectTitle')}
            </span>
            <span className="text-sm text-icarus-muted">{t('choiceDirectDescription')}</span>
          </div>
          <span className="text-icarus-bright text-2xl md:text-4xl transition-transform group-hover:translate-x-2 shrink-0">→</span>
        </motion.button>
      </div>
    );
  }

  if (mode === 'direct') {
    return (
      <div className="w-full max-w-3xl z-30 flex flex-col gap-4 px-2">
        <button
          type="button"
          onClick={() => setMode('choice')}
          className="chrome-mono w-fit text-[10px] text-white/50 hover:text-white transition-colors mb-2"
        >
          ← {t('back')}
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group border border-icarus-line hover:border-[#25D366] bg-icarus-surface/60 transition-colors p-6 md:p-8 flex items-center gap-6"
        >
          <FaWhatsapp className="text-4xl md:text-6xl text-[#25D366] shrink-0" />
          <div className="flex flex-col gap-1">
            <span className="clash-display text-2xl md:text-4xl text-white group-hover:text-[#25D366] transition-colors">
              WhatsApp
            </span>
            <span className="text-sm text-icarus-muted">{t('directWhatsappDescription')}</span>
          </div>
          <span className="ml-auto text-white/40 text-2xl group-hover:text-[#25D366] group-hover:translate-x-2 transition-all shrink-0">↗</span>
        </a>
        <button
          type="button"
          onClick={() => setMode('email')}
          className="group border border-icarus-line hover:border-icarus-bright bg-icarus-surface/60 transition-colors p-6 md:p-8 flex items-center gap-6 text-left"
        >
          <FaEnvelope className="text-4xl md:text-6xl text-icarus-bright shrink-0" />
          <div className="flex flex-col gap-1">
            <span className="clash-display text-2xl md:text-4xl text-white group-hover:text-icarus-bright transition-colors">
              Email
            </span>
            <span className="text-sm text-icarus-muted">{t('directEmailDescription')}</span>
          </div>
          <span className="ml-auto text-white/40 text-2xl group-hover:text-icarus-bright group-hover:translate-x-2 transition-all shrink-0">→</span>
        </button>
      </div>
    );
  }

  if (mode === 'email') {
    return (
      <div className="w-full max-w-3xl z-30 flex flex-col gap-8 px-2">
        <div className="border border-icarus-line bg-icarus-surface/60">
          <div className="flex items-center justify-between px-5 py-3 border-b border-icarus-line">
            <button
              type="button"
              onClick={() => setMode('direct')}
              className="chrome-mono text-[10px] text-icarus-bright hover:text-white transition-colors"
            >
              ← ICARUS://EMAIL
            </button>
            <FaEnvelope className="text-icarus-bright text-sm" />
          </div>
          <form onSubmit={handleEmailSubmit} className="p-5 md:p-8 flex flex-col gap-8">
            <p className="chrome-mono text-[11px] text-icarus-bright">
              <ScrambleText text={t('emailFormTitle')} duration={500} />
            </p>
            <div className="flex flex-col gap-8 md:flex-row md:gap-4">
              <TextInput label={t('firstName')} id="e-firstName" name="firstName" value={formData.firstName} onChange={handleInputChange} required />
              <TextInput label={t('lastName')} id="e-lastName" name="lastName" value={formData.lastName} onChange={handleInputChange} />
            </div>
            <TextInput label={t('email')} id="e-email" name="email" value={formData.email} onChange={handleInputChange} required />
            <TextArea label={t('message')} id="e-message" name="message" rows={6} value={formData.message} onChange={handleInputChange} required />
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setMode('direct')}
                className="chrome-mono text-[10px] text-white/50 hover:text-white transition-colors"
              >
                ← {t('back')}
              </button>
              <div className="flex items-center gap-4">
                <div className={`transition-all duration-500 ${isSubmitting ? 'opacity-100' : 'opacity-0'}`}>
                  <RingLoader color="#5163FF" size={28} loading={isSubmitting} aria-label="Loading Spinner" />
                </div>
                <button
                  type="submit"
                  className="chrome-mono select-none text-xs px-8 py-3 transition-all duration-300 text-white bg-icarus-blue hover:bg-icarus-bright hover:blue-glow"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? t('sending') : t('send')} ↗
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl z-30 flex flex-col gap-8 px-2">
      <div className="border border-icarus-line bg-icarus-surface/60">
        {/* Terminal header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-icarus-line">
          <button
            type="button"
            onClick={() => setMode('choice')}
            className="chrome-mono text-[10px] text-icarus-bright hover:text-white transition-colors"
          >
            ← ICARUS://PROJECT_BUILDER
          </button>
          <span className="chrome-mono text-[10px] text-white/50">
            {String(step + 1).padStart(2, '0')} / {String(totalSteps).padStart(2, '0')}
          </span>
        </div>

        {/* Progress bar */}
        <div className="h-[2px] bg-icarus-line">
          <motion.div
            className="h-full bg-icarus-blue"
            animate={{ width: `${((step + 1) / totalSteps) * 100}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>

        {/* Breadcrumb of confirmed selections */}
        <div className="flex flex-wrap items-center gap-3 px-5 py-3 border-b border-icarus-line min-h-[44px]">
          <span className="chrome-mono text-[10px] text-white/40">&gt;</span>
          {STEPS.map((s, i) => {
            const label = selectionLabel(i);
            if (!label) return null;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => setStep(i)}
                className="chrome-mono text-[10px] px-2 py-1 border border-icarus-bright/40 text-icarus-bright hover:bg-icarus-blue hover:text-white transition-colors"
              >
                <ScrambleText text={label} duration={400} />
              </button>
            );
          })}
          {!selectionLabel(0) && (
            <span className="chrome-mono text-[10px] text-white/30">{t('summaryEmpty')}</span>
          )}
        </div>

        {/* Step content */}
        <div className="p-5 md:p-8 min-h-[380px]">
          <AnimatePresence mode="wait">
            {step < STEPS.length ? (
              <motion.div
                key={step}
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="flex flex-col gap-6"
              >
                <p className="chrome-mono text-[11px] text-icarus-bright">
                  <ScrambleText text={`${String(step + 1).padStart(2, '0')} — ${stepLabel(step)}`} duration={500} />
                </p>
                <div className="flex flex-col">
                  {STEPS[step].options.map((option, i) => {
                    const selected = selections[STEPS[step].key] === option;
                    return (
                      <motion.button
                        key={option}
                        type="button"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04, duration: 0.2 }}
                        onClick={() => selectOption(STEPS[step].key, option)}
                        className={`group flex items-center justify-between gap-4 py-4 md:py-5 border-b border-icarus-line text-left transition-all duration-200 hover:pl-3 ${
                          selected ? 'pl-3 bg-icarus-blue/10' : ''
                        }`}
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="chrome-mono text-[10px] text-white/40">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className={`clash-display text-xl md:text-3xl transition-colors ${
                            selected ? 'text-icarus-bright' : 'text-white group-hover:text-icarus-bright'
                          }`}>
                            {t(`${STEPS[step].ns}.${option}`)}
                          </span>
                        </span>
                        <span className={`text-icarus-bright text-xl transition-all duration-200 ${
                          selected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-hover:translate-x-1'
                        }`}>
                          →
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="chrome-mono w-fit text-[10px] text-white/50 hover:text-white transition-colors"
                  >
                    ← {t('back')}
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.form
                key="details"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                onSubmit={handleSubmit}
                className="flex flex-col gap-8"
              >
                <p className="chrome-mono text-[11px] text-icarus-bright">
                  <ScrambleText text={`04 — ${t('stepDetails')}`} duration={500} />
                </p>
                <div className="flex flex-col gap-8 md:flex-row md:gap-4">
                  <TextInput label={t('firstName')} id="firstName" name="firstName" value={formData.firstName} onChange={handleInputChange} required />
                  <TextInput label={t('lastName')} id="lastName" name="lastName" value={formData.lastName} onChange={handleInputChange} required />
                </div>
                <div className="flex flex-col gap-8 md:flex-row md:gap-4">
                  <TextInput label={t('email')} id="email" name="email" value={formData.email} onChange={handleInputChange} required />
                  <TextInput label={t('phone')} id="phone" name="phone" value={formData.phone} onChange={handleInputChange} />
                </div>
                <TextArea label={t('message')} id="message" name="message" rows={5} value={formData.message} onChange={handleInputChange} required />
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(STEPS.length - 1)}
                    className="chrome-mono text-[10px] text-white/50 hover:text-white transition-colors"
                  >
                    ← {t('back')}
                  </button>
                  <div className="flex items-center gap-4">
                    <div className={`transition-all duration-500 ${isSubmitting ? 'opacity-100' : 'opacity-0'}`}>
                      <RingLoader color="#5163FF" size={28} loading={isSubmitting} aria-label="Loading Spinner" />
                    </div>
                    <button
                      type="submit"
                      className="chrome-mono select-none text-xs px-8 py-3 transition-all duration-300 text-white bg-icarus-blue hover:bg-icarus-bright hover:blue-glow"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? t('sending') : t('send')} ↗
                    </button>
                  </div>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
