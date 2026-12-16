import React, { useEffect, useMemo, useState } from 'react';
import { useT, usePrefs } from './lib/prefs';
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  FileText,
  Lock,
  MapPin,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { JORDAN_VENTURES, VentureProject } from './data/jordanVentures';
import { JordanInteractiveMap } from './components/JordanInteractiveMap';
import { OpportunityJourneyEngine } from './components/OpportunityJourneyEngine';
import { DualDashboardPreview } from './components/DualDashboardPreview';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { DealRoomModal } from './components/DealRoomModal';
import { SubmitOpportunityModal } from './components/SubmitOpportunityModal';
import heroImg from './assets/images/hero_jordan_venture_1791711973387.jpg';

const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

export default function App() {
  const t = useT();
  const { lang, theme, toggleLang, toggleTheme } = usePrefs();
  const ar = lang === 'ar';
  const [selectedProjectForDetail, setSelectedProjectForDetail] = useState<VentureProject | null>(null);
  const [selectedProjectForDealRoom, setSelectedProjectForDealRoom] = useState<VentureProject | null>(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [activeProjects, setActiveProjects] = useState<VentureProject[]>(JORDAN_VENTURES);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock the page behind the mobile navigation sheet.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleAddNewVenture = (newProj: VentureProject) => {
    setActiveProjects((prev) => [newProj, ...prev]);
    setSelectedProjectForDetail(newProj);
  };

  const handleOpenDealRoomFromAnywhere = (proj?: VentureProject) => {
    setSelectedProjectForDealRoom(proj || activeProjects[0]);
  };

  const featured = JORDAN_VENTURES[0];
  const cards = activeProjects.slice(0, 4);

  const marketStats = useMemo(() => {
    const capital = activeProjects.reduce((sum, p) => sum + p.capitalAmountUSD, 0);
    const matches = activeProjects.reduce((sum, p) => sum + p.matchedInvestorsCount, 0);
    const regions = new Set(activeProjects.map((p) => p.governorate)).size;
    return [
      {
        value: `$${(capital / 1_000_000).toFixed(2)}M`,
        label: t('Capital in active flow'),
      },
      {
        value: `${activeProjects.length}`,
        label: t('Vetted ventures'),
      },
      {
        value: `${matches}`,
        label: t('Accredited matches'),
      },
      {
        value: `${regions}`,
        label: t('Governorates covered'),
      },
    ];
  }, [activeProjects, t]);

  const trustItems = [
    {
      icon: ShieldCheck,
      title: t('Biometric & Commercial Verification'),
      body: t("Direct sync with the Hashemite Kingdom's Ministry of Industry & Trade (MIT) commercial registry. Real founder identity, shareholder register, and credit status verified."),
    },
    {
      icon: FileText,
      title: t('Independent Financial Audit'),
      body: t('24-month bank statement verification, certified EBITDA calculations, lease checks, and unit-level economics verified by accredited accounting partners.'),
    },
    {
      icon: Lock,
      title: t('Controlled Virtual Deal Rooms'),
      body: t('No public leak of pitch decks or cap tables. Data rooms unlock only upon mutual opt-in, investor thesis validation, and bilateral NDA execution.'),
    },
  ];

  const quotes = [
    {
      text: t('"Before Vestra Connect, pitching our Jordan Valley agritech expansion meant sending pitch decks into WhatsApp voids. Vestra structured our 14 dunums into an institutional format; we closed our $420k growth tranche in 21 days."'),
      who: t('Tariq Al-Muhtaseb'),
      role: t('Co-founder, Wadi Verdant AgriTech · Jordan Valley'),
      stats: [t('$420k tranche'), t('21 days to close')],
    },
    {
      text: t('"As an angel syndicate lead in Amman, we filter 40 messy decks a month. Vestra eliminates the noise. Every deal comes with audited commercial registration, vetted cap tables, and clean risk ratings."'),
      who: t('Karim Qasrawi'),
      role: t('Syndicate Lead, Amman Angel Network · Amman'),
    },
    {
      text: t('"The interactive deal room made international co-investment from Dubai seamless. The legal documents and local compliance were already verified by the platform before we executed term sheets."'),
      who: t('Layla Al-Khatib'),
      role: t('Partner, Levant Health Ventures · Amman & GCC'),
    },
  ];

  const navLinks = [
    ['#jordan-map', t('Jordan Network')],
    ['#journey-engine', t('Journey Engine')],
    ['#marketplace', t('Vetted Deals')],
    ['#trust-system', t('Trust Engine')],
    ['#dashboards', t('Workspaces')],
  ];

  const iconBtn =
    'h-10 w-10 inline-flex items-center justify-center rounded-xl bg-panel2 text-dim hover:text-ink hover:bg-chip transition-colors';

  const eyebrow = 'text-xs font-bold tracking-[0.2em] uppercase text-accent';
  const sectionHead = 'text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.05] text-balance';

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      <header
        className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
          scrolled || menuOpen ? 'bg-bg/90 backdrop-blur-xl shadow-s1' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
          <a href="#top" className="text-xl font-bold tracking-tight text-ink whitespace-nowrap shrink-0 flex items-center gap-2.5">
            <span className="w-3 h-3 rounded-full bg-accent shadow-[0_0_18px_var(--accent)]" aria-hidden="true"></span>
            <span>Vestra Connect</span>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-dim">
            {navLinks.map(([href, label]) => (
              <a key={href} href={href} className="hover:text-ink transition-colors whitespace-nowrap">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleTheme}
              className={iconBtn}
              aria-label={theme === 'dark' ? t('Switch to light mode') : t('Switch to dark mode')}
              title={theme === 'dark' ? t('Switch to light mode') : t('Switch to dark mode')}
            >
              {theme === 'dark' ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>
            <button
              onClick={toggleLang}
              className="h-10 px-3.5 inline-flex items-center rounded-xl bg-panel2 text-sm font-semibold text-dim hover:text-ink hover:bg-chip transition-colors"
              aria-label={t('Toggle Language')}
              title={t('Toggle Language')}
            >
              {ar ? 'English' : 'عربي'}
            </button>
            <button
              onClick={() => setIsSubmitModalOpen(true)}
              className="hidden sm:inline-flex h-10 px-5 items-center text-sm font-semibold text-on-accent bg-accent hover:bg-accent-hi rounded-xl transition-colors shadow-s1 whitespace-nowrap"
            >
              {t('Submit Opportunity')}
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className={`${iconBtn} lg:hidden`}
              aria-label={menuOpen ? t('Close menu') : t('Open menu')}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
            >
              {menuOpen ? <X className="w-[18px] h-[18px]" /> : <Menu className="w-[18px] h-[18px]" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div id="mobile-nav" className="lg:hidden absolute inset-x-0 top-full bg-panel shadow-s3 px-5 sm:px-8 pt-3 pb-7">
            <nav className="flex flex-col">
              {navLinks.map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3.5 text-lg font-semibold text-ink2 hover:text-ink transition-colors flex items-center justify-between"
                >
                  <span>{label}</span>
                  <ArrowRight className="w-4 h-4 text-faint rtl:-scale-x-100" />
                </a>
              ))}
            </nav>
            <button
              onClick={() => {
                setMenuOpen(false);
                setIsSubmitModalOpen(true);
              }}
              className="mt-4 w-full h-12 rounded-2xl bg-accent hover:bg-accent-hi text-on-accent font-semibold transition-colors"
            >
              {t('Submit Opportunity')}
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* HERO: promise on the left, a live, verified deal dossier on the right */}
        <section id="top" className="relative overflow-hidden pt-10 pb-14 sm:pt-14 lg:pt-16 lg:pb-20">
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <div className="absolute -top-32 start-[6%] w-[560px] h-[560px] bg-glow-a rounded-full blur-[140px]"></div>
            <div className="absolute top-0 end-[4%] w-[520px] h-[520px] bg-glow-b rounded-full blur-[140px]"></div>
          </div>

          <div className="max-w-7xl mx-auto px-5 sm:px-8 relative grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-7">
              <span className="inline-flex items-center gap-2.5 rounded-full bg-panel2 ps-2.5 pe-4 py-2 text-xs font-semibold text-ink2">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden="true"></span>
                {t("Jordan's verified venture network")}
              </span>

              <h1 className="text-[2.75rem] leading-[1.03] sm:text-6xl xl:text-[4.4rem] font-extrabold tracking-[-0.035em] text-balance">
                {ar ? (
                  <>حوّل الأفكار الواعدة إلى <span className="text-accent">فرص استثمارية موثوقة</span></>
                ) : (
                  <>Turn promising ideas into <span className="text-accent">trusted investment</span> opportunities.</>
                )}
              </h1>

              <p className="text-lg sm:text-xl text-dim max-w-[34rem] leading-relaxed">
                {ar
                  ? 'تساعد Vestra Connect المؤسسين وأصحاب الأعمال والمستثمرين على الانتقال من فكرة خام إلى محادثات استثمارية جادة عبر التحقق، والملفات المنظّمة، والمطابقة الذكية، وغرف الصفقات الآمنة.'
                  : 'Vestra Connect moves founders and capital from raw, messy business ideas to verified, investable opportunities through standardized profiles, intelligent matchmaking, and bank-grade deal rooms.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#jordan-map"
                  className="h-12 px-6 rounded-2xl bg-accent hover:bg-accent-hi text-on-accent font-semibold text-base transition-colors shadow-s2 inline-flex items-center gap-2.5"
                >
                  <span>{ar ? 'استكشف شبكة الأردن التفاعلية' : 'Explore Jordan Live Deals'}</span>
                  <ArrowRight className="w-[18px] h-[18px] rtl:-scale-x-100" />
                </a>
                <button
                  onClick={() => setIsSubmitModalOpen(true)}
                  className="h-12 px-6 rounded-2xl bg-panel2 hover:bg-chip text-ink font-semibold text-base transition-colors inline-flex items-center gap-2.5"
                >
                  <Briefcase className="w-[18px] h-[18px] text-accent" />
                  <span>{ar ? 'هيكلة فكرة مؤسس' : 'Structure a Founder Idea'}</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-x-7 gap-y-3 pt-2 text-sm text-dim">
                {[
                  [ShieldCheck, t('Ministry registry sync')],
                  [FileText, t('Independently audited')],
                  [Lock, t('NDA-gated data rooms')],
                ].map(([Icon, label], i) => {
                  const I = Icon as typeof ShieldCheck;
                  return (
                    <span key={i} className="inline-flex items-center gap-2">
                      <I className="w-4 h-4 text-accent" />
                      <span className="font-medium text-ink2">{label as string}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Live deal dossier */}
            <div className="lg:col-span-6 relative lg:ps-6">
              <div className="absolute -inset-8 bg-glow-b blur-[90px] rounded-full pointer-events-none" aria-hidden="true"></div>

              <div className="relative rounded-[2rem] bg-panel shadow-s3 overflow-hidden">
                <div className="relative h-56 sm:h-64">
                  <img
                    src={heroImg}
                    alt={t('Active Amman Deal Hub')}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-overlay/70 via-overlay/10 to-transparent"></div>

                  <div className="absolute top-4 start-4 inline-flex items-center gap-2 rounded-full bg-bg/70 backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-ink">
                    <span className="w-1.5 h-1.5 rounded-full bg-ok animate-pulse" aria-hidden="true"></span>
                    {t('Live now')} · {t('Amman')}
                  </div>

                  <div className="absolute top-4 end-4 inline-flex items-center gap-1.5 rounded-full bg-bg/70 backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-ok">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    {t('Audited Dossier ✓')}
                  </div>

                  <div className="absolute bottom-4 start-4 end-4 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
                        {t(featured.category)} · {t(featured.locationName)}
                      </div>
                      <div className="text-lg sm:text-xl font-bold text-white truncate">
                        {ar ? featured.arabicName : featured.name}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-5">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      [t('Raise'), featured.targetCapital],
                      [t('Stage'), t(featured.stage)],
                      [t('Matches'), `${featured.matchedInvestorsCount}`],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-2xl bg-panel2 px-3 py-3">
                        <div className="text-xs text-faint font-medium">{label}</div>
                        <div className="text-sm sm:text-base font-bold tabular-nums mt-0.5">{value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-dim">{t('Profile Completeness')}</span>
                      <span className="font-semibold text-ok tabular-nums">
                        {featured.completeness}% {t('Verified')}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-chip overflow-hidden">
                      <div className="h-full rounded-full bg-accent" style={{ width: `${featured.completeness}%` }}></div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      onClick={() => handleOpenDealRoomFromAnywhere(featured)}
                      className="flex-1 h-11 rounded-xl bg-accent hover:bg-accent-hi text-on-accent text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <Lock className="w-4 h-4" />
                      <span>{t('View live deal')}</span>
                    </button>
                    <button
                      onClick={() => setSelectedProjectForDetail(featured)}
                      className="h-11 px-4 rounded-xl bg-panel2 hover:bg-chip text-ink2 text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <span>{t('Dossier')}</span>
                      <ArrowRight className="w-4 h-4 rtl:-scale-x-100" />
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Proof band */}
          <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-12 lg:mt-16">
            <div
              className="rounded-[1.75rem] bg-bg2 shadow-s1 p-7 sm:p-9 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8"
            >
              {marketStats.map((stat) => (
                <div key={stat.label} className="space-y-1.5">
                  <div className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums">{stat.value}</div>
                  <div className="text-sm text-dim leading-snug">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MAP */}
        <section id="jordan-map" className="py-20 lg:py-28 bg-bg2">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
            <div className="max-w-3xl space-y-5">
              <div className={eyebrow}>{t('01 — Jordan network')}</div>
              <h2 className={sectionHead}>
                {ar ? 'خريطة الأردن الذكية: نقاط المشاريع وحركة الصفقات الحية' : 'Live Jordan Opportunity & Capital Flow Network'}
              </h2>
              <p className="text-lg text-dim leading-relaxed max-w-2xl">
                {ar
                  ? 'شاهد كيف تتوزع المشاريع الريادية في عمان، إربد، وادي الأردن، العقبة، المفرق، والسلط، وتتبع حركة رؤوس الأموال ومسارات الاستثمار بين مراكز التمويل والمشاريع الحية.'
                  : 'Explore active vetted ventures across Amman, Irbid, the Jordan Valley, Aqaba, Mafraq, and As-Salt. Watch live capital packets traverse real economic and syndication corridors.'}
              </p>
            </div>

            <div>
              <JordanInteractiveMap
                onSelectProject={(p) => setSelectedProjectForDetail(p)}
                onOpenDealRoom={(p) => handleOpenDealRoomFromAnywhere(p)}
                lang={lang}
              />
            </div>
          </div>
        </section>

        {/* JOURNEY */}
        <section id="journey-engine" className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className={`${eyebrow} mb-7`}>{t('02 — Opportunity journey')}</div>
            <div>
              <OpportunityJourneyEngine lang={lang} onLaunchDealRoom={() => handleOpenDealRoomFromAnywhere()} />
            </div>
          </div>
        </section>

        {/* MARKETPLACE */}
        <section id="marketplace" className="py-20 lg:py-28 bg-bg2">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-5">
                <div className={eyebrow}>{t('03 — Vetted pipeline')}</div>
                <h2 className={sectionHead}>
                  {ar ? 'فرص استثمارية استثنائية جاهزة للدخول' : 'High-Conviction Investment Opportunities'}
                </h2>
                <p className="text-lg text-dim leading-relaxed">
                  {ar
                    ? 'كل فرصة تمر عبر فحص السجل التجاري، مراجعة القوائم المالية، وفحص الهوية قبل وصولها إلى المستثمرين.'
                    : 'Every listing undergoes rigorous document verification, financial audits, and management review before opening for syndication.'}
                </p>
              </div>
              <button
                onClick={() => setIsSubmitModalOpen(true)}
                className="h-11 px-5 rounded-xl bg-panel text-accent hover:bg-panel2 font-semibold text-sm transition-colors shadow-s1 self-start sm:self-auto inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>{t('Submit Your Opportunity')}</span>
                <ArrowRight className="w-4 h-4 rtl:-scale-x-100" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {cards.map((project, i) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProjectForDetail(project)}
                  className="group cursor-pointer rounded-[1.75rem] bg-panel shadow-s2 overflow-hidden flex flex-col transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-s3"
                >
                  <div className="relative h-52 sm:h-60 overflow-hidden">
                    <img
                      src={project.image}
                      alt={ar ? project.arabicName : project.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-overlay/55 via-transparent to-transparent"></div>
                    <span className="absolute top-4 start-4 px-3 py-1.5 rounded-full bg-panel/85 backdrop-blur-md text-xs font-semibold text-ink">
                      {t(project.category)}
                    </span>
                    <span className="absolute top-4 end-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-panel/85 backdrop-blur-md text-xs font-semibold text-ok">
                      <BadgeCheck className="w-3.5 h-3.5" />
                      <span className="tabular-nums">{project.completeness}% {t('Verified')}</span>
                    </span>
                    <span className="absolute bottom-4 start-4 inline-flex items-center gap-1.5 rounded-full bg-bg/60 backdrop-blur-md px-2.5 py-1 text-xs font-medium text-white/90">
                      <MapPin className="w-3.5 h-3.5" />
                      {t(project.locationName)}
                    </span>
                  </div>

                  <div className="p-6 sm:p-7 flex flex-col gap-5 flex-1">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold tracking-tight leading-tight group-hover:text-accent transition-colors">
                        {ar ? project.arabicName : project.name}
                      </h3>
                      <p className="text-base text-dim leading-relaxed line-clamp-3">
                        {ar ? project.arabicSummary : project.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        [t('Raise'), project.targetCapital],
                        [t('Stage'), t(project.stage)],
                        [t('Matches'), `${project.matchedInvestorsCount}`],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-xl bg-panel2 px-3 py-2.5">
                          <div className="text-xs text-faint">{label}</div>
                          <div className="text-sm font-bold tabular-nums mt-0.5 truncate">{value}</div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-auto pt-1 flex items-center justify-between gap-4">
                      <span className="text-sm text-dim inline-flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-accent" />
                        <span>{t('Risk')}:</span>
                        <span className="font-semibold text-ink2">{t(project.riskLevel)}</span>
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenDealRoomFromAnywhere(project);
                        }}
                        className="h-10 px-4 rounded-xl bg-panel2 hover:bg-accent hover:text-on-accent text-ink2 text-sm font-semibold transition-colors inline-flex items-center gap-2"
                      >
                        <Lock className="w-4 h-4" />
                        <span>{t('View Deal Room')}</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TRUST */}
        <section id="trust-system" className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
            <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-5">
              <div className={eyebrow}>{t('04 — Trust engine')}</div>
              <h2 className={sectionHead}>
                {ar ? 'الثقة تُبنى قبل أي تعارف أو استثمار' : 'Trust is Established Before the First Handshake'}
              </h2>
              <p className="text-lg text-dim leading-relaxed">
                {ar
                  ? 'نظام خماسي المراحل يحمي وقت المؤسس ورأس مال المستثمر من خلال التحقق القانوني، تدقيق الحسابات، وتقييم المخاطر المستقل.'
                  : 'A 5-layer verification framework that safeguards founder intellectual property while delivering institutional-grade clarity to angel syndicates and venture funds.'}
              </p>
            </div>

            <div className="lg:col-span-7 lg:ps-8 space-y-5">
              {trustItems.map(({ icon: Icon, title, body }, i) => (
                <div
                  key={title}
                  className="group rounded-[1.5rem] bg-panel shadow-s1 p-6 sm:p-7 flex gap-5 hover:shadow-s2 transition-shadow"
                >
                  <div className="shrink-0 flex flex-col items-center gap-3">
                    <span className="w-12 h-12 rounded-2xl bg-accent/12 text-accent inline-flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-bold text-faint tabular-nums">0{i + 1}</span>
                  </div>
                  <div className="space-y-2 pt-0.5">
                    <h3 className="text-xl font-bold tracking-tight">{title}</h3>
                    <p className="text-base text-dim leading-relaxed">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DASHBOARDS */}
        <section id="dashboards" className="py-20 lg:py-28 bg-bg2">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-7">
            <div className={eyebrow}>{t('05 — Workspaces')}</div>
            <div>
              <DualDashboardPreview onOpenProject={(p) => setSelectedProjectForDetail(p)} lang={lang} />
            </div>
          </div>
        </section>

        {/* VOICES */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
            <div className="max-w-3xl space-y-5">
              <div className={eyebrow}>{t('06 — Reference notes')}</div>
              <h2 className={sectionHead}>
                {ar ? 'أصوات من بيئة ريادة الأعمال الأردنية' : 'Backed by Jordan’s Most Serious Builders & Angels'}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <figure
                className="lg:col-span-7 rounded-[2rem] bg-panel shadow-s2 p-8 sm:p-11 flex flex-col justify-between gap-9"
              >
                <div className="space-y-6">
                  <span className="block text-5xl leading-none font-extrabold text-accent/30" aria-hidden="true">“</span>
                  <blockquote className="text-2xl sm:text-[1.75rem] font-semibold tracking-tight leading-[1.35] text-balance">
                    {quotes[0].text}
                  </blockquote>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {quotes[0].stats?.map((stat) => (
                      <span
                        key={stat}
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent/12 text-accent px-3 py-1.5 text-xs font-semibold"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {stat}
                      </span>
                    ))}
                  </div>
                  <figcaption className="flex items-center gap-3.5">
                    <span className="w-11 h-11 shrink-0 rounded-full bg-accent/15 text-accent inline-flex items-center justify-center text-sm font-bold">
                      {initials(quotes[0].who)}
                    </span>
                    <div>
                      <div className="font-bold">{quotes[0].who}</div>
                      <div className="text-dim text-sm mt-0.5">{quotes[0].role}</div>
                    </div>
                  </figcaption>
                </div>
              </figure>

              <div className="lg:col-span-5 flex flex-col gap-6">
                {quotes.slice(1).map((q, i) => (
                  <figure
                    key={q.who}
                    className="rounded-[1.75rem] bg-panel2 p-7 flex-1 flex flex-col justify-between gap-6"
                  >
                    <blockquote className="text-base text-ink2 leading-relaxed">{q.text}</blockquote>
                    <figcaption className="flex items-center gap-3">
                      <span className="w-9 h-9 shrink-0 rounded-full bg-chip text-ink2 inline-flex items-center justify-center text-xs font-bold">
                        {initials(q.who)}
                      </span>
                      <div>
                        <div className="font-bold text-sm">{q.who}</div>
                        <div className="text-dim text-xs mt-0.5">{q.role}</div>
                      </div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="py-20 lg:py-28 bg-bg2">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
            <div className="max-w-3xl space-y-5">
              <div className={eyebrow}>{t('07 — Access')}</div>
              <h2 className={sectionHead}>
                {ar ? 'مصمم لتسهيل تدفق رؤوس الأموال' : 'Aligned Directly with Deal Completion'}
              </h2>
              <p className="text-lg text-dim leading-relaxed">
                {ar
                  ? 'لا رسوم اشتراك مخفية. نكسب عندما تُغلق الصفقة، وليس عندما تُقدَّم.'
                  : 'No hidden subscription tiers. We are paid when capital closes, not when a deck is uploaded.'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              <div className="flex flex-col gap-7 rounded-[1.75rem] bg-panel/60 p-7 sm:p-8">
                <div>
                  <div className="text-xs font-bold tracking-[0.16em] uppercase text-faint">{t('FOR ENTREPRENEURS')}</div>
                  <h3 className="text-2xl font-bold tracking-tight mt-2">{t('Venture Launch')}</h3>
                  <div className="text-3xl font-extrabold tracking-tight mt-4 tabular-nums">{t('$0 Upfront')}</div>
                  <p className="text-base text-dim mt-3 leading-relaxed">
                    {t('Free intake, structure formatting, and verification checklist. Standard 2.5% success fee only when capital closes.')}
                  </p>
                </div>
                <ul className="space-y-3 text-base text-ink2">
                  {['Opportunity Journey Engine intake', 'Jordan Network Map placement', 'Encrypted Virtual Deal Room'].map((x) => (
                    <li key={x} className="flex items-start gap-3">
                      <CheckCircle2 className="w-[18px] h-[18px] text-accent shrink-0 mt-1" />
                      <span>{t(x)}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => setIsSubmitModalOpen(true)}
                  className="mt-auto h-12 px-6 rounded-2xl bg-panel hover:bg-panel2 text-ink font-semibold shadow-s1 transition-colors"
                >
                  {t('Start Verification Free')}
                </button>
              </div>

              <div className="flex flex-col gap-7 rounded-[2rem] bg-panel shadow-s3 p-7 sm:p-9">
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="text-xs font-bold tracking-[0.16em] uppercase text-accent">{t('FOR ACCREDITED ANGELS')}</span>
                    <span className="px-2.5 py-1 rounded-full bg-accent/15 text-accent text-[11px] font-bold">
                      {t('RECOMMENDED')}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold tracking-tight mt-2">{t('Investor Syndicate')}</h3>
                  <div className="text-3xl font-extrabold tracking-tight mt-4 text-accent">{t('Verified Access')}</div>
                  <p className="text-base text-dim mt-3 leading-relaxed">
                    {t('Direct access to vetted pipeline across Jordan, automated diligence dossiers, and custom allocation slots.')}
                  </p>
                </div>
                <ul className="space-y-3 text-base text-ink2">
                  {['Full Jordan Deal Flow access', 'Direct Due Diligence Data Vaults', 'One-click syndicate term sheets', 'Monthly private investor briefings in Amman'].map((x) => (
                    <li key={x} className="flex items-start gap-3">
                      <CheckCircle2 className="w-[18px] h-[18px] text-accent shrink-0 mt-1" />
                      <span>{t(x)}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => handleOpenDealRoomFromAnywhere()}
                  className="mt-auto h-12 px-6 rounded-2xl bg-accent hover:bg-accent-hi text-on-accent font-semibold shadow-s2 transition-colors"
                >
                  {t('Request Investor Pass')}
                </button>
              </div>

              <div className="flex flex-col gap-7 rounded-[1.75rem] bg-panel/60 p-7 sm:p-8">
                <div>
                  <div className="text-xs font-bold tracking-[0.16em] uppercase text-faint">{t('FOR INSTITUTIONS & INCUBATORS')}</div>
                  <h3 className="text-2xl font-bold tracking-tight mt-2">{t('Ecosystem Partner')}</h3>
                  <div className="text-3xl font-extrabold tracking-tight mt-4">{t('Custom API')}</div>
                  <p className="text-base text-dim mt-3 leading-relaxed">
                    {t('For sovereign funds, university tech transfer offices, and regional accelerators to manage deal flow pipelines.')}
                  </p>
                </div>
                <ul className="space-y-3 text-base text-ink2">
                  {['White-label intake engine', 'API export to portfolio ERPs', 'Dedicated compliance review officer'].map((x) => (
                    <li key={x} className="flex items-start gap-3">
                      <CheckCircle2 className="w-[18px] h-[18px] text-accent shrink-0 mt-1" />
                      <span>{t(x)}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => setIsSubmitModalOpen(true)}
                  className="mt-auto h-12 px-6 rounded-2xl bg-panel hover:bg-panel2 text-ink font-semibold shadow-s1 transition-colors"
                >
                  {t('Contact Institutional Team')}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CLOSE */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div
              className="relative overflow-hidden rounded-[2.25rem] bg-panel shadow-s3 px-7 py-12 sm:px-14 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-9 items-center"
            >
              <div className="absolute -top-24 -end-24 w-[440px] h-[440px] bg-glow-b rounded-full blur-[110px] pointer-events-none" aria-hidden="true"></div>
              <div className="lg:col-span-7 relative space-y-5">
                <div className={eyebrow}>{t('Vestra Connect')}</div>
                <h2 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-[-0.035em] leading-[1.02] text-balance">
                  {ar ? 'ابدأ ببناء علاقات استثمارية موثوقة اليوم' : 'Start Building Trusted Investment Connections Today.'}
                </h2>
                <p className="text-base text-dim max-w-lg leading-relaxed">
                  {t('Ideas Enter. Trust Is Built. Deals Move Forward.')}
                </p>
              </div>
              <div className="lg:col-span-5 relative flex flex-col gap-3">
                <button
                  onClick={() => setIsSubmitModalOpen(true)}
                  className="h-14 px-7 rounded-2xl bg-accent hover:bg-accent-hi text-on-accent font-semibold text-base shadow-s2 transition-colors inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
                >
                  <span>{ar ? 'انضم كرائد أعمال' : 'Join as Entrepreneur'}</span>
                  <ArrowRight className="w-5 h-5 rtl:-scale-x-100" />
                </button>
                <button
                  onClick={() => handleOpenDealRoomFromAnywhere()}
                  className="h-14 px-7 rounded-2xl bg-panel2 hover:bg-chip text-ink font-semibold text-base transition-colors inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
                >
                  <Lock className="w-5 h-5 text-accent" />
                  <span>{ar ? 'انضم كمستثمر معتمد' : 'Join as Accredited Investor'}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-sunken py-14 text-sm text-dim">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12">
            <div className="space-y-4">
              <div className="text-lg font-bold text-ink flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-accent"></span>
                <span>Vestra Connect</span>
              </div>
              <p className="leading-relaxed max-w-xs">
                {t('The institutional venture operating system transforming raw business ideas into verified, investable opportunities across Jordan and MENA.')}
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-faint">
                <Users className="w-4 h-4" />
                <span>{ar ? 'بُني في عمّان' : 'Built in Amman'}</span>
              </div>
            </div>

            <div>
              <div className="font-semibold text-ink mb-4">{t('Ecosystem')}</div>
              <ul className="space-y-3">
                <li><a href="#jordan-map" className="hover:text-ink transition-colors">{t('Jordan Venture Map')}</a></li>
                <li><a href="#journey-engine" className="hover:text-ink transition-colors">{t('Journey Engine')}</a></li>
                <li><a href="#marketplace" className="hover:text-ink transition-colors">{t('Curated Pipeline')}</a></li>
                <li><a href="#trust-system" className="hover:text-ink transition-colors">{t('Trust Engine')}</a></li>
              </ul>
            </div>

            <div>
              <div className="font-semibold text-ink mb-4">{t('Governance & Legal')}</div>
              <ul className="space-y-3">
                <li>{t('Jordan Electronic Transactions Law #15')}</li>
                <li>{t('Ministry of Industry & Trade Compliance')}</li>
                <li>{t('Bilateral NDA Standard Protocol')}</li>
                <li>{t('256-Bit Encrypted Data Rooms')}</li>
              </ul>
            </div>

            <div>
              <div className="font-semibold text-ink mb-4">{t('Amman Headquarters')}</div>
              <p className="leading-relaxed">
                {t('King Hussein Business Park (KHBP)')}<br />
                {t('Building 23, Tech Cluster')}<br />
                {t('Amman, Hashemite Kingdom of Jordan')}<br />
                <span className="text-accent mt-2 block" dir="ltr">deals@vestraconnect.jo</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-faint">
            <div>{t('© 2026 Vestra Connect MENA. All rights reserved.')}</div>
            <div>{t('Ideas Enter. Trust Is Built. Deals Move Forward.')}</div>
          </div>
        </div>
      </footer>

      <ProjectDetailModal
        project={selectedProjectForDetail}
        isOpen={!!selectedProjectForDetail}
        onClose={() => setSelectedProjectForDetail(null)}
        onOpenDealRoom={(p) => handleOpenDealRoomFromAnywhere(p)}
        lang={lang}
      />

      {selectedProjectForDealRoom && (
        <DealRoomModal
          project={selectedProjectForDealRoom}
          isOpen={!!selectedProjectForDealRoom}
          onClose={() => setSelectedProjectForDealRoom(null)}
          lang={lang}
        />
      )}

      <SubmitOpportunityModal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
        onSubmitNewVenture={handleAddNewVenture}
        lang={lang}
      />
    </div>
  );
}
