import { useEffect, useMemo, useState } from 'react';
import {
  Microscope,
  ExternalLink,
  ShieldCheck,
  Lock,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  MessageCircle,
  Search,
  X,
  HousePlus,
  CalendarClock,
} from 'lucide-react';
import { Lang, SPECIALTIES, SpecialtyItem, TRANSLATIONS } from './data/translations';
import { Header } from './components/Header';
import { BrandMark, LabImage } from './components/BrandMark';
import { SpecialtyIcon } from './components/SpecialtyIcon';
import {
  HomeCollectionModal,
  ResultsPortalModal,
  SpecialtyModal,
} from './components/Modals';

export default function App() {
  const [lang, setLang] = useState<Lang>('fr');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<SpecialtyItem | null>(null);
  const [resultsModalOpen, setResultsModalOpen] = useState(false);
  const [homeModalOpen, setHomeModalOpen] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const filteredSpecialties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SPECIALTIES;
    return SPECIALTIES.filter((item) => {
      const haystack = [
        item.name[lang],
        item.shortDesc[lang],
        ...item.exams[lang],
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery, lang]);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Header
        lang={lang}
        onChangeLang={setLang}
        t={t}
        onOpenResults={() => setResultsModalOpen(true)}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="accueil"
          className="relative bg-light-surface py-8 md:py-12 lg:py-[72px] px-4 md:px-6 lg:px-8 overflow-hidden"
        >
          <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-5 lg:gap-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-light-secondary-container text-light-on-secondary-container font-label text-[12px] md:text-[13px] font-semibold">
                <Microscope className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.hero_badge}</span>
              </div>

              <h1 className="font-display text-[32px] leading-[38px] tracking-[-0.4px] md:text-[36px] md:leading-[44px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-0.75px] font-bold text-brand-navy text-balance">
                {t.hero_title}
              </h1>

              <p className="font-body text-[15px] leading-[23px] lg:text-[17px] lg:leading-[26px] text-light-on-surface-variant max-w-prose text-pretty">
                {t.hero_desc}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 md:gap-4 pt-1 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setResultsModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-light-primary-container text-light-on-primary font-label text-[15px] font-semibold hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <ExternalLink className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                  <span>{t.hero_cta_results}</span>
                </button>

                <a
                  href="#analyses"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-light-surface-container-lowest text-brand-navy border border-light-outline-variant font-label text-[15px] font-semibold hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise transition-colors duration-150 whitespace-nowrap"
                >
                  <span>{t.hero_cta_services}</span>
                </a>
              </div>

              {/* Quick Patient Info Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 pt-4 border-t border-light-outline-variant/60 w-full">
                <div className="flex flex-col gap-0.5">
                  <span className="font-headline text-[20px] leading-[26px] font-semibold text-brand-navy tabular-nums">
                    11
                  </span>
                  <span className="font-body text-[13px] leading-[19px] text-light-on-surface-variant">
                    {t.stat_specialties}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-headline text-[20px] leading-[26px] font-semibold text-light-secondary">
                    {t.stat_home_title}
                  </span>
                  <span className="font-body text-[13px] leading-[19px] text-light-on-surface-variant">
                    {t.stat_home_sub}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-headline text-[20px] leading-[26px] font-semibold text-brand-navy tabular-nums">
                    {t.stat_portal_title}
                  </span>
                  <span className="font-body text-[13px] leading-[19px] text-light-on-surface-variant">
                    {t.stat_portal_sub}
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Image + Floating Home Collection Card */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl lg:rounded-3xl overflow-hidden border border-light-outline-variant/60 shadow-md bg-light-surface-container-lowest">
                <LabImage
                  src="/images/hero-lab-interior.jpg"
                  alt="Laboratoire d'analyses médicales GHERBI LAB à Blida"
                  className="w-full h-[220px] sm:h-[320px] lg:h-[460px] object-cover"
                />
              </div>

              <button
                type="button"
                onClick={() => setHomeModalOpen(true)}
                className="hidden lg:flex absolute -bottom-5 start-[-20px] bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/70 p-4 shadow-md items-center gap-4 max-w-xs text-start hover:border-brand-turquoise transition-colors cursor-pointer"
              >
                <div className="w-11 h-11 rounded-xl bg-turquoise-tint text-light-secondary flex items-center justify-center shrink-0">
                  <HousePlus className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="font-headline text-[15px] font-semibold text-brand-navy">
                    {t.float_title}
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    {t.float_sub}
                  </span>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* Patient Results Access Gateway */}
        <section
          id="resultats"
          className="px-4 md:px-6 lg:px-8 py-6 md:py-8 bg-light-surface-container-low border-y border-light-outline-variant/50"
        >
          <div className="max-w-[1240px] mx-auto bg-light-primary-container text-light-on-primary rounded-2xl lg:rounded-3xl p-5 md:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
            <div className="lg:col-span-8 flex flex-col sm:flex-row items-start gap-4 lg:gap-6">
              <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-brand-turquoise/20 text-brand-turquoise flex items-center justify-center shrink-0">
                <ShieldCheck className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-[20px] lg:text-[24px] leading-[26px] lg:leading-[30px] font-semibold text-light-on-primary">
                  {t.portal_title}
                </h2>
                <p className="font-body text-[14px] lg:text-[15px] leading-[22px] text-light-on-primary-container max-w-prose">
                  {t.portal_desc}
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => setResultsModalOpen(true)}
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-light-secondary text-light-on-secondary font-label text-[15px] font-semibold hover:bg-brand-azure focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>{t.portal_btn}</span>
                <ExternalLink className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* Laboratory Specialties (11 Categories + Patient Guide Card) */}
        <section
          id="analyses"
          className="py-12 lg:py-[72px] px-4 md:px-6 lg:px-8 bg-light-surface"
        >
          <div className="max-w-[1240px] mx-auto flex flex-col gap-6 lg:gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 lg:gap-6">
              <div className="flex flex-col gap-2 max-w-2xl">
                <span className="font-label text-[13px] font-semibold tracking-[0.2px] text-light-secondary">
                  {t.spec_eyebrow}
                </span>
                <h2 className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-bold tracking-[-0.25px] lg:tracking-[-0.4px] text-brand-navy">
                  {t.spec_title}
                </h2>
                <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant">
                  {t.spec_desc}
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-brand-navy font-label text-[13px] font-semibold w-fit shrink-0">
                <span className="tabular-nums text-light-secondary font-bold">11</span>
                <span>{t.spec_count}</span>
              </div>
            </div>

            {/* Interactive Specialty / Exam Filter */}
            <div className="relative max-w-md">
              <Search
                className="w-4 h-4 text-light-outline absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.spec_search_placeholder}
                aria-label={t.spec_search_placeholder}
                className="w-full ps-10 pe-9 py-2.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/80 font-body text-[14px] text-light-on-surface placeholder:text-light-outline focus:outline-none focus:ring-2 focus:ring-brand-turquoise"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={t.spec_clear_search}
                  className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 rounded-md text-light-on-surface-variant hover:text-brand-navy cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {filteredSpecialties.length === 0 ? (
              <div className="p-8 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/60 text-center flex flex-col items-center gap-3">
                <p className="font-body text-[15px] text-light-on-surface-variant">
                  {t.spec_empty}
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-4 py-2 rounded-xl bg-light-surface-container-low text-brand-navy font-label text-[13px] font-semibold hover:bg-light-surface-container transition-colors cursor-pointer"
                >
                  {t.spec_clear_search}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 items-stretch">
                {filteredSpecialties.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedSpecialty(item)}
                    className="group text-start bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-5 lg:p-6 shadow-sm hover:border-brand-turquoise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise transition-colors duration-150 flex flex-col justify-between gap-4 h-full cursor-pointer"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-xl bg-turquoise-tint text-light-secondary flex items-center justify-center shrink-0">
                          <SpecialtyIcon name={item.icon} className="w-[22px] h-[22px]" />
                        </div>
                        <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-brand-navy group-hover:text-light-secondary transition-colors">
                          {item.name[lang]}
                        </h3>
                      </div>
                      <p className="font-body text-[13px] leading-[19px] text-light-on-surface-variant">
                        {item.shortDesc[lang]}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-label text-[12px] font-semibold text-light-secondary pt-1">
                      <span>{t.spec_card_hint}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 rtl:rotate-180 transition-transform duration-150 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                ))}

                {/* 12th Interactive Patient Guide Card */}
                <a
                  href="#contact"
                  className="group bg-light-surface-container-low rounded-xl border border-light-outline-variant/70 p-5 lg:p-6 hover:border-brand-turquoise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise transition-colors duration-150 flex flex-col justify-between gap-4 h-full"
                >
                  <div className="flex flex-col gap-2">
                    <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-brand-navy group-hover:text-light-secondary transition-colors">
                      {t.spec_help_title}
                    </h3>
                    <p className="font-body text-[13px] leading-[19px] text-light-on-surface-variant">
                      {t.spec_help_desc}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-light-secondary">
                    <span>{t.spec_help_cta}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </a>
              </div>
            )}
          </div>
        </section>

        {/* Why Choose GHERBI LAB */}
        <section
          id="pourquoi-nous"
          className="py-12 lg:py-[72px] px-4 md:px-6 lg:px-8 bg-light-surface-container-lowest border-y border-light-outline-variant/50"
        >
          <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl lg:rounded-3xl overflow-hidden border border-light-outline-variant/60 shadow-sm bg-light-surface">
                <LabImage
                  src="/images/clinical-precision-bench.jpg"
                  alt="Paillasse analytique et précision biologique chez GHERBI LAB"
                  className="w-full h-[260px] sm:h-[320px] lg:h-[420px] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-label text-[13px] font-semibold tracking-[0.2px] text-light-secondary">
                  {t.why_eyebrow}
                </span>
                <h2 className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-bold tracking-[-0.25px] lg:tracking-[-0.4px] text-brand-navy">
                  {t.why_title}
                </h2>
                <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant max-w-prose">
                  {t.why_desc}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                <div className="p-4 rounded-xl bg-light-surface border border-light-outline-variant/50 flex flex-col gap-1.5">
                  <ShieldCheck className="w-6 h-6 text-light-secondary" aria-hidden="true" />
                  <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-brand-navy">
                    {t.why_1_t}
                  </h3>
                  <p className="font-body text-[13px] leading-[19px] text-light-on-surface-variant">
                    {t.why_1_d}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-light-surface border border-light-outline-variant/50 flex flex-col gap-1.5">
                  <Lock className="w-6 h-6 text-light-secondary" aria-hidden="true" />
                  <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-brand-navy">
                    {t.why_2_t}
                  </h3>
                  <p className="font-body text-[13px] leading-[19px] text-light-on-surface-variant">
                    {t.why_2_d}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-light-surface border border-light-outline-variant/50 flex flex-col gap-1.5">
                  <HousePlus className="w-6 h-6 text-light-secondary" aria-hidden="true" />
                  <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-brand-navy">
                    {t.why_3_t}
                  </h3>
                  <p className="font-body text-[13px] leading-[19px] text-light-on-surface-variant">
                    {t.why_3_d}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-light-surface border border-light-outline-variant/50 flex flex-col gap-1.5">
                  <Microscope className="w-6 h-6 text-light-secondary" aria-hidden="true" />
                  <h3 className="font-headline text-[18px] leading-[24px] font-semibold text-brand-navy">
                    {t.why_4_t}
                  </h3>
                  <p className="font-body text-[13px] leading-[19px] text-light-on-surface-variant">
                    {t.why_4_d}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Home Sample Collection Section */}
        <section
          id="prelevement-domicile"
          className="py-12 lg:py-[72px] px-4 md:px-6 lg:px-8 bg-light-surface-container-low"
        >
          <div className="max-w-[1240px] mx-auto bg-light-surface-container-lowest rounded-2xl lg:rounded-3xl border border-light-outline-variant/60 p-5 md:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center shadow-sm">
            <div className="lg:col-span-6 flex flex-col items-start gap-4">
              <span className="font-label text-[13px] font-semibold tracking-[0.2px] text-light-secondary">
                {t.home_eyebrow}
              </span>
              <h2 className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-bold tracking-[-0.25px] lg:tracking-[-0.4px] text-brand-navy">
                {t.home_title}
              </h2>
              <p className="font-body text-[15px] leading-[23px] text-light-on-surface-variant max-w-prose">
                {t.home_desc}
              </p>

              <ul className="flex flex-col gap-2 font-body text-[15px] leading-[23px] text-light-on-surface">
                <li className="flex items-center gap-2.5">
                  <Clock className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                  <span>{t.home_li1}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Lock className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                  <span>{t.home_li2}</span>
                </li>
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setHomeModalOpen(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 lg:px-6 py-3 rounded-xl bg-light-secondary text-light-on-secondary font-label text-[14px] lg:text-[15px] font-semibold hover:bg-light-on-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <Phone className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                  <span>{t.home_cta}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-light-outline-variant/50 bg-light-surface">
                <LabImage
                  src="/images/home-sample-collection.jpg"
                  alt="Service de prélèvement sanguin à domicile à Blida"
                  className="w-full h-[220px] sm:h-[280px] lg:h-[360px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Location Section */}
        <section
          id="contact"
          className="py-12 lg:py-[72px] px-4 md:px-6 lg:px-8 bg-light-surface"
        >
          <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-6 bg-light-surface-container-lowest rounded-2xl lg:rounded-3xl border border-light-outline-variant/60 p-5 md:p-6 lg:p-8 shadow-sm">
              <div className="flex flex-col gap-4">
                <span className="font-label text-[13px] font-semibold tracking-[0.2px] text-light-secondary">
                  {t.contact_eyebrow}
                </span>
                <h2 className="font-headline text-[24px] leading-[30px] font-semibold text-brand-navy">
                  {t.contact_title}
                </h2>

                <div className="flex flex-col gap-4 pt-2">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-light-secondary mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="flex flex-col">
                      <span className="font-label text-[13px] font-semibold text-brand-navy">
                        {t.contact_addr_lbl}
                      </span>
                      <span className="font-body text-[15px] text-light-on-surface-variant">
                        {t.contact_addr_val}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-light-secondary mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="flex flex-col">
                      <span className="font-label text-[13px] font-semibold text-brand-navy">
                        {t.contact_phone_lbl}
                      </span>
                      <span dir="ltr" className="font-mono text-[14px] font-medium text-light-on-surface-variant tabular-nums">
                        +213 (0) 25 XX XX XX / +213 (0) 5XX XX XX XX
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-light-secondary mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="flex flex-col">
                      <span className="font-label text-[13px] font-semibold text-brand-navy">
                        Email
                      </span>
                      <a
                        href="mailto:contact@gherbilab.dz"
                        dir="ltr"
                        className="font-body text-[15px] text-light-on-surface-variant hover:text-brand-navy transition-colors"
                      >
                        contact@gherbilab.dz
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-light-secondary mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="flex flex-col">
                      <span className="font-label text-[13px] font-semibold text-brand-navy">
                        {t.contact_hours_lbl}
                      </span>
                      <span className="font-body text-[15px] text-light-on-surface-variant">
                        {t.contact_hours_val}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-4 border-t border-light-surface-container-low">
                <a
                  href="https://wa.me/213500000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-success text-on-success font-label text-[13px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="tel:+21325000000"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-light-surface-container-low text-brand-navy font-label text-[13px] font-semibold hover:bg-light-surface-container transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.contact_call_btn}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setHomeModalOpen(true)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-turquoise-tint text-light-on-secondary-container font-label text-[13px] font-semibold hover:bg-light-secondary-container transition-colors whitespace-nowrap cursor-pointer"
                >
                  <CalendarClock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.contact_appointment_btn}</span>
                </button>
              </div>
            </div>

            {/* Embedded Vector Street Map Card (Zabana, Blida) */}
            <div className="lg:col-span-7 bg-light-surface-container-low rounded-2xl lg:rounded-3xl border border-light-outline-variant/60 overflow-hidden relative min-h-[280px] lg:min-h-[360px] flex items-center justify-center">
              <svg viewBox="0 0 800 420" className="w-full h-full object-cover" aria-hidden="true">
                <rect width="800" height="420" fill="#EAF1F6" />
                <path d="M0 120 L800 95" stroke="#FFFFFF" strokeWidth="14" />
                <path d="M0 280 L800 305" stroke="#FFFFFF" strokeWidth="10" />
                <path d="M180 0 L210 420" stroke="#FFFFFF" strokeWidth="12" />
                <path d="M520 0 L490 420" stroke="#FFFFFF" strokeWidth="14" />
                <path d="M350 110 L365 290" stroke="#D8E3EC" strokeWidth="8" />
                <rect x="230" y="140" width="100" height="65" rx="8" fill="#D8E3EC" />
                <rect x="385" y="135" width="90" height="75" rx="8" fill="#D8E3EC" />
                <rect x="230" y="220" width="110" height="50" rx="8" fill="#D8E3EC" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 pointer-events-none">
                <div className="bg-brand-navy text-light-on-primary px-4 py-2.5 rounded-full shadow-md flex items-center gap-2 pointer-events-auto">
                  <MapPin className="w-5 h-5 text-brand-turquoise shrink-0" aria-hidden="true" />
                  <span className="font-label text-[13px] font-semibold">{t.map_pin_label}</span>
                </div>
                <a
                  href="https://maps.google.com/?q=Zabana,Blida,Algeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pointer-events-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-light-surface-container-lowest text-brand-navy border border-light-outline-variant/80 shadow-sm font-label text-[12px] font-semibold hover:border-brand-turquoise transition-colors"
                >
                  <span>{t.map_directions_btn}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-brand-navy text-light-on-primary py-8 lg:py-12 px-4 md:px-6 lg:px-8">
        <div className="max-w-[1240px] mx-auto flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-light-on-primary/15">
            <div className="flex items-center gap-4">
              <div className="bg-light-surface-container-lowest p-1.5 rounded-xl shrink-0">
                <BrandMark className="h-10 w-10" />
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-[18px] leading-[24px] font-semibold text-light-on-primary">
                  GHERBI LAB
                </span>
                <span className="font-body text-[13px] leading-[19px] text-light-on-primary-container">
                  {t.footer_sub}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:gap-6 font-label text-[13px] font-semibold">
              <a
                href="#analyses"
                className="text-light-on-primary-container hover:text-light-on-primary transition-colors whitespace-nowrap"
              >
                {t.nav_services}
              </a>
              <button
                type="button"
                onClick={() => setResultsModalOpen(true)}
                className="text-light-on-primary-container hover:text-light-on-primary transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.cta_results_short}
              </button>
              <a
                href="#prelevement-domicile"
                className="text-light-on-primary-container hover:text-light-on-primary transition-colors whitespace-nowrap"
              >
                {t.nav_home_collection}
              </a>
              <a
                href="#contact"
                className="text-light-on-primary-container hover:text-light-on-primary transition-colors whitespace-nowrap"
              >
                {t.nav_contact}
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-body text-[13px] leading-[19px] text-light-on-primary-container">
            <span>{t.footer_rights}</span>
            <span>{t.footer_note}</span>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <SpecialtyModal
        specialty={selectedSpecialty}
        lang={lang}
        t={t}
        onClose={() => setSelectedSpecialty(null)}
        onRequestHomeCollection={() => setHomeModalOpen(true)}
      />
      <ResultsPortalModal
        open={resultsModalOpen}
        t={t}
        onClose={() => setResultsModalOpen(false)}
      />
      <HomeCollectionModal
        open={homeModalOpen}
        t={t}
        onClose={() => setHomeModalOpen(false)}
      />
    </div>
  );
}
