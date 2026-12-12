import React, { useEffect, useState } from 'react';
import {
  X,
  Lock,
  ExternalLink,
  CheckCircle2,
  Clock,
  UtensilsCrossed,
  Info,
  Phone,
  ShieldCheck,
  CalendarClock,
} from 'lucide-react';
import { Lang, SpecialtyItem, TranslationStrings } from '../data/translations';
import { SpecialtyIcon } from './SpecialtyIcon';

/* ------------------------------------------------------------------ */
/* 1. Specialty Detail Modal                                           */
/* ------------------------------------------------------------------ */
interface SpecialtyModalProps {
  specialty: SpecialtyItem | null;
  lang: Lang;
  t: TranslationStrings;
  onClose: () => void;
  onRequestHomeCollection: () => void;
}

export const SpecialtyModal: React.FC<SpecialtyModalProps> = ({
  specialty,
  lang,
  t,
  onClose,
  onRequestHomeCollection,
}) => {
  useEffect(() => {
    if (!specialty) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [specialty, onClose]);

  if (!specialty) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-tertiary/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="specialty-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant/60 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-6 border-b border-light-outline-variant/50 bg-light-surface">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-turquoise-tint text-light-secondary flex items-center justify-center shrink-0">
              <SpecialtyIcon name={specialty.icon} className="w-6 h-6" />
            </div>
            <div>
              <h3
                id="specialty-modal-title"
                className="font-headline text-[20px] font-semibold text-brand-navy"
              >
                {specialty.name[lang]}
              </h3>
              <p className="font-body text-[14px] text-light-on-surface-variant mt-0.5">
                {specialty.shortDesc[lang]}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal_close}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-brand-navy transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-light-surface-container-low border border-light-outline-variant/40">
              <div className="flex items-center gap-2 text-light-secondary font-label text-[12px] font-semibold">
                <UtensilsCrossed className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.spec_modal_fasting_lbl}</span>
              </div>
              <p className="font-body text-[13px] text-brand-navy font-medium mt-1">
                {specialty.fasting[lang]}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-light-surface-container-low border border-light-outline-variant/40">
              <div className="flex items-center gap-2 text-light-secondary font-label text-[12px] font-semibold">
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.spec_modal_turnaround_lbl}</span>
              </div>
              <p className="font-body text-[13px] text-brand-navy font-medium mt-1">
                {specialty.turnaround[lang]}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-label text-[13px] font-semibold text-brand-navy mb-2.5">
              {t.spec_modal_exams_title}
            </h4>
            <ul className="flex flex-col gap-2">
              {specialty.exams[lang].map((exam) => (
                <li
                  key={exam}
                  className="flex items-start gap-2.5 font-body text-[14px] text-light-on-surface"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{exam}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-turquoise-tint/60 border border-brand-turquoise/25 flex items-start gap-3">
            <Info className="w-5 h-5 text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="font-label text-[12px] font-semibold text-brand-navy block">
                {t.spec_modal_prep_lbl}
              </span>
              <p className="font-body text-[13px] text-light-on-surface-variant mt-0.5">
                {specialty.prepNote[lang]}
              </p>
            </div>
          </div>
        </div>

        <div className="p-5 bg-light-surface border-t border-light-outline-variant/50 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-light-outline-variant text-brand-navy font-label text-[14px] font-semibold hover:bg-light-surface-container-low transition-colors cursor-pointer"
          >
            {t.modal_close}
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestHomeCollection();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-light-secondary text-light-on-secondary font-label text-[14px] font-semibold hover:bg-brand-azure transition-colors cursor-pointer"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{t.spec_modal_cta_home}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 2. Patient Results Gateway Modal                                    */
/* ------------------------------------------------------------------ */
interface ResultsPortalModalProps {
  open: boolean;
  t: TranslationStrings;
  onClose: () => void;
}

export const ResultsPortalModal: React.FC<ResultsPortalModalProps> = ({ open, t, onClose }) => {
  const [dossier, setDossier] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dossier.trim() || pin.trim().length < 4) {
      setError(
        'Veuillez renseigner votre numéro de dossier et votre code d’accès (min. 4 caractères).'
      );
      return;
    }
    setError('');
    setPrepared(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-tertiary/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant/60 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-light-primary-container text-light-on-primary p-6 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-brand-turquoise/20 text-brand-turquoise flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 id="portal-modal-title" className="font-headline text-[20px] font-semibold">
                {t.portal_title}
              </h3>
              <p className="font-body text-[13px] text-light-on-primary-container mt-1">
                {t.portal_modal_subtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal_close}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-light-on-primary-container hover:bg-white/10 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-5">
          {!prepared ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              <div>
                <label
                  htmlFor="portal-dossier"
                  className="block font-label text-[13px] font-semibold text-brand-navy mb-1.5"
                >
                  {t.portal_modal_dossier_lbl}
                </label>
                <input
                  id="portal-dossier"
                  type="text"
                  value={dossier}
                  onChange={(e) => setDossier(e.target.value)}
                  placeholder={t.portal_modal_dossier_ph}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-light-outline-variant bg-light-surface text-light-on-surface font-mono text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-turquoise"
                />
              </div>

              <div>
                <label
                  htmlFor="portal-pin"
                  className="block font-label text-[13px] font-semibold text-brand-navy mb-1.5"
                >
                  {t.portal_modal_pin_lbl}
                </label>
                <input
                  id="portal-pin"
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder={t.portal_modal_pin_ph}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-light-outline-variant bg-light-surface text-light-on-surface font-mono text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-turquoise"
                />
              </div>

              {error && (
                <p className="text-[13px] font-body text-light-error bg-light-error-container/60 px-3 py-2 rounded-lg">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-light-primary-container text-light-on-primary font-label text-[15px] font-semibold hover:bg-light-primary transition-colors cursor-pointer"
              >
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>{t.portal_modal_submit}</span>
              </button>
            </form>
          ) : (
            <div className="p-4 rounded-xl bg-turquoise-tint/70 border border-brand-turquoise/30 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-success font-headline text-[16px] font-semibold">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{t.portal_modal_ready}</span>
              </div>
              <p className="font-body text-[14px] text-light-on-surface-variant">
                {t.portal_modal_ready_desc}
              </p>
              <a
                href={`https://resultats.gherbilab.dz/?dossier=${encodeURIComponent(dossier.trim())}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-light-secondary text-light-on-secondary font-label text-[15px] font-semibold hover:bg-brand-azure transition-colors"
              >
                <span>{t.portal_btn}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          )}

          <div className="pt-3 border-t border-light-outline-variant/50 flex flex-col gap-2">
            <a
              href="https://resultats.gherbilab.dz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 font-label text-[13px] font-semibold text-light-secondary hover:text-brand-navy transition-colors"
            >
              <span>{t.portal_modal_direct}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <p className="font-body text-[12px] text-light-on-surface-variant text-center">
              {t.portal_modal_notice}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* 3. Home Sample Collection Request Modal                             */
/* ------------------------------------------------------------------ */
interface HomeCollectionModalProps {
  open: boolean;
  t: TranslationStrings;
  onClose: () => void;
}

export const HomeCollectionModal: React.FC<HomeCollectionModalProps> = ({ open, t, onClose }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [zone, setZone] = useState(t.home_zones[0]);
  const [address, setAddress] = useState('');
  const [slot, setSlot] = useState(t.home_slots[0]);
  const [fasting, setFasting] = useState(true);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setZone(t.home_zones[0]);
    setSlot(t.home_slots[0]);
  }, [t]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\s+/g, '');
    if (!name.trim() || cleanedPhone.length < 9 || !address.trim()) {
      setError('Veuillez renseigner le nom complet, un numéro de téléphone valide et l’adresse.');
      return;
    }
    setError('');
    const randomCode = `RDV-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(randomCode);
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setAddress('');
    setNotes('');
    setSubmittedRef(null);
    setError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-tertiary/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="home-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-light-surface-container-lowest rounded-2xl border border-light-outline-variant/60 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-light-outline-variant/50 bg-light-surface flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-turquoise-tint text-light-secondary flex items-center justify-center shrink-0">
              <CalendarClock className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 id="home-modal-title" className="font-headline text-[20px] font-semibold text-brand-navy">
                {t.home_modal_title}
              </h3>
              <p className="font-body text-[13px] text-light-on-surface-variant mt-0.5">
                {t.home_modal_sub}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal_close}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-brand-navy transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[75vh] overflow-y-auto">
          {submittedRef ? (
            <div className="flex flex-col items-center text-center gap-4 py-4">
              <div className="w-14 h-14 rounded-full bg-turquoise-tint text-success flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>
              <h4 className="font-headline text-[20px] font-semibold text-brand-navy">
                {t.home_modal_success_title}
              </h4>
              <p className="font-body text-[14px] text-light-on-surface-variant max-w-md">
                {t.home_modal_success_desc}
              </p>
              <div className="w-full p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant/50 text-start flex flex-col gap-1.5 text-[13px]">
                <div className="flex justify-between gap-2">
                  <span className="text-light-on-surface-variant">Référence</span>
                  <span className="font-mono font-medium text-brand-navy tabular-nums">{submittedRef}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-light-on-surface-variant">{t.home_modal_name}</span>
                  <span className="font-medium text-brand-navy">{name}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-light-on-surface-variant">{t.home_modal_zone}</span>
                  <span className="font-medium text-brand-navy">{zone}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-light-on-surface-variant">{t.home_modal_slot}</span>
                  <span className="font-medium text-brand-navy">{slot}</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2.5 rounded-xl border border-light-outline-variant text-brand-navy font-label text-[14px] font-semibold hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  {t.home_modal_another}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl bg-light-primary-container text-light-on-primary font-label text-[14px] font-semibold hover:bg-light-primary transition-colors cursor-pointer"
                >
                  {t.modal_close}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="hc-name"
                    className="block font-label text-[13px] font-semibold text-brand-navy mb-1.5"
                  >
                    {t.home_modal_name}
                  </label>
                  <input
                    id="hc-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-turquoise"
                  />
                </div>
                <div>
                  <label
                    htmlFor="hc-phone"
                    className="block font-label text-[13px] font-semibold text-brand-navy mb-1.5"
                  >
                    {t.home_modal_phone}
                  </label>
                  <input
                    id="hc-phone"
                    type="tel"
                    dir="ltr"
                    required
                    placeholder="+213 5XX XX XX XX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-light-outline-variant bg-light-surface text-light-on-surface font-mono text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-turquoise"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="hc-zone"
                    className="block font-label text-[13px] font-semibold text-brand-navy mb-1.5"
                  >
                    {t.home_modal_zone}
                  </label>
                  <select
                    id="hc-zone"
                    value={zone}
                    onChange={(e) => setZone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-turquoise"
                  >
                    {t.home_zones.map((z) => (
                      <option key={z} value={z}>
                        {z}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="hc-slot"
                    className="block font-label text-[13px] font-semibold text-brand-navy mb-1.5"
                  >
                    {t.home_modal_slot}
                  </label>
                  <select
                    id="hc-slot"
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-turquoise"
                  >
                    {t.home_slots.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="hc-address"
                  className="block font-label text-[13px] font-semibold text-brand-navy mb-1.5"
                >
                  {t.home_modal_address}
                </label>
                <input
                  id="hc-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-turquoise"
                />
              </div>

              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={fasting}
                  onChange={(e) => setFasting(e.target.checked)}
                  className="w-4 h-4 rounded border-light-outline-variant text-light-secondary focus:ring-brand-turquoise"
                />
                <span className="font-body text-[14px] text-light-on-surface">
                  {t.home_modal_fasting}
                </span>
              </label>

              <div>
                <label
                  htmlFor="hc-notes"
                  className="block font-label text-[13px] font-semibold text-brand-navy mb-1.5"
                >
                  {t.home_modal_notes}
                </label>
                <textarea
                  id="hc-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-turquoise resize-none"
                />
              </div>

              {error && (
                <p className="text-[13px] font-body text-light-error bg-light-error-container/60 px-3 py-2 rounded-lg">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl border border-light-outline-variant text-brand-navy font-label text-[14px] font-semibold hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  {t.modal_close}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-light-secondary text-light-on-secondary font-label text-[14px] font-semibold hover:bg-brand-azure transition-colors cursor-pointer"
                >
                  {t.home_modal_submit}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
