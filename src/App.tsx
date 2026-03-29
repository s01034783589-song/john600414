import { motion, AnimatePresence } from "motion/react";
import {
  Building2,
  MapPin,
  Phone,
  Printer,
  Calendar,
  User,
  ChevronRight,
  Menu,
  X,
  HardHat,
  Home,
  Briefcase,
  Globe,
  Users,
  ShieldCheck,
  ChevronDown
} from "lucide-react";
import { useState, useEffect } from "react";
import { COMPANY_INFO, HISTORY, MAJOR_PROJECTS } from "./constants";

type Language = "ko" | "en";

export default function App() {
  const [lang, setLang] = useState<Language>("ko");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visibleProjects, setVisibleProjects] = useState(6);
  const [selectedCert, setSelectedCert] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const t = (text: { ko: string; en: string }) => text[lang];

  const navLinks = [
    { name: { ko: "홈", en: "Home" }, href: "#home" },
    { name: { ko: "회사소개", en: "About" }, href: "#about" },
    { name: { ko: "조직도", en: "Organization" }, href: "#org" },
    { name: { ko: "사업분야", en: "Business" }, href: "#business" },
    { name: { ko: "연혁", en: "History" }, href: "#history" },
    { name: { ko: "주요실적", en: "Projects" }, href: "#projects" },
    { name: { ko: "인증/등록", en: "Certificates" }, href: "#certificates" },
    { name: { ko: "연락처", en: "Contact" }, href: "#contact" },
  ];

  const orgChart = {
    top: [
      { ko: "회장 송재성", en: "Chairman Song Jae-sung" },
      { ko: "대표이사 김지용", en: "CEO Kim Ji-yong" },
      { ko: "감사", en: "Auditor" }
    ],
    middle: [
      { ko: "사내이사 이호범", en: "Inside Director Lee Ho-beom" },
      { ko: "사외이사 이은성", en: "Outside Director Lee Eun-seong" },
      { ko: "기술이사 오정태", en: "CTO Oh Jeong-tae" }
    ],
    divisions: [
      {
        name: { ko: "관리본부", en: "Management HQ" },
        teams: [
          { ko: "경리회계팀", en: "Accounting Team" },
          { ko: "총무인사팀", en: "HR & Admin Team" }
        ]
      },
      {
        name: { ko: "공사본부", en: "Construction HQ" },
        teams: [
          { ko: "공사관리팀", en: "Project Mgmt" },
          { ko: "자재관리팀", en: "Materials Mgmt" },
          { ko: "하자관리팀", en: "Maintenance Team" }
        ]
      }
    ]
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? "bg-white/90 py-3 shadow-sm backdrop-blur-md" : "bg-transparent py-6"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <a href="#home" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 font-bold text-white shadow-lg shadow-blue-200">
              JH
            </div>
            <span className={`text-xl font-bold tracking-tight ${scrolled ? "text-slate-900" : "text-white"}`}>
              {t(COMPANY_INFO.name)}
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${scrolled ? "text-slate-600" : "text-slate-200"}`}
              >
                {t(link.name)}
              </a>
            ))}

            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === "ko" ? "en" : "ko")}
              className={`flex items-center gap-1 text-sm font-bold transition-colors hover:text-blue-600 ${scrolled ? "text-slate-900" : "text-white"}`}
            >
              <Globe className="h-4 w-4" />
              {lang === "ko" ? "EN" : "KO"}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <button
              onClick={() => setLang(lang === "ko" ? "en" : "ko")}
              className={`flex items-center gap-1 text-sm font-bold ${scrolled ? "text-slate-900" : "text-white"}`}
            >
              <Globe className="h-4 w-4" />
              {lang === "ko" ? "EN" : "KO"}
            </button>
            <button
              className={`rounded-lg p-2 ${scrolled ? "text-slate-600" : "text-white"}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute left-0 top-full w-full overflow-hidden border-t bg-white p-6 shadow-xl md:hidden"
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-lg font-medium text-slate-600"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t(link.name)}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/메인배경.jpg"
            alt="Hero Background"
            className="h-full w-full object-cover brightness-[0.4]"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-4 inline-block rounded-full bg-blue-600/20 px-4 py-1 text-sm font-semibold tracking-wider text-blue-400 backdrop-blur-sm">
              SINCE 1996
            </span>
            <h1 className="mb-6 text-5xl font-extrabold tracking-tight md:text-7xl lg:text-8xl">
              {lang === "ko" ? (
                <>미래를 짓는 <br /><span className="text-blue-500">정훈건설</span></>
              ) : (
                <>Building the Future <br /><span className="text-blue-500">Jeonghun</span></>
              )}
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-300 md:text-xl">
              {t(COMPANY_INFO.mission)}
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#about"
                className="group flex items-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-slate-900 transition-all hover:bg-slate-100 active:scale-95"
              >
                {lang === "ko" ? "회사소개 보기" : "About Us"}
                <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#projects"
                className="rounded-full border border-white/30 bg-white/10 px-8 py-4 font-bold text-white backdrop-blur-md transition-all hover:bg-white/20 active:scale-95"
              >
                {lang === "ko" ? "주요 실적" : "Major Projects"}
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="h-10 w-6 rounded-full border-2 border-white/30 p-1">
            <div className="mx-auto h-2 w-1 rounded-full bg-white"></div>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Company Introduction</h2>
              <h3 className="mb-8 text-4xl font-bold leading-tight md:text-5xl">
                {lang === "ko" ? (
                  <>고객의 신뢰를 바탕으로 <br />최고의 가치를 창조합니다.</>
                ) : (
                  <>Creating the Best Value <br />Based on Customer Trust.</>
                )}
              </h3>
              <p className="mb-10 text-lg leading-relaxed text-slate-600">
                {t(COMPANY_INFO.mission)}
              </p>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{lang === "ko" ? "대표이사" : "CEO"}</h4>
                    <p className="text-slate-600">{t(COMPANY_INFO.ceo)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{lang === "ko" ? "설립일" : "Established"}</h4>
                    <p className="text-slate-600">{t(COMPANY_INFO.establishmentDate)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{lang === "ko" ? "본사" : "Head Office"}</h4>
                    <p className="text-sm text-slate-600">{t(COMPANY_INFO.headOffice)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{lang === "ko" ? "면허 정보" : "Licenses"}</h4>
                    <div className="space-y-1">
                      {COMPANY_INFO.businessRegistration.map((reg, idx) => (
                        <p key={idx} className="text-xs text-slate-600">{t(reg)}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square overflow-hidden rounded-3xl shadow-2xl"
            >
              <img
                src="https://picsum.photos/seed/office/1000/1000"
                alt="Office"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-8 left-8 right-8 rounded-2xl bg-white/90 p-6 shadow-lg backdrop-blur-md">
                <p className="text-lg font-medium italic text-slate-800">
                  {lang === "ko"
                    ? "\"우리는 단순한 건물을 짓는 것이 아니라, 사람들의 꿈과 미래를 짓습니다.\""
                    : "\"We don't just build buildings, we build people's dreams and futures.\""}
                </p>
                <p className="mt-2 text-sm font-bold text-blue-600">
                  {lang === "ko" ? "- 정훈건설 임직원 일동" : "- All staff of Jeonghun Construction"}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Organization Chart Section */}
      <section id="org" className="bg-slate-50 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Organization</h2>
            <h3 className="text-4xl font-bold md:text-5xl">{lang === "ko" ? "조직도" : "Organization Chart"}</h3>
          </div>

          <div className="flex flex-col items-center">
            {/* Top Row: Chairman, CEO, Auditor */}
            <div className="grid w-full max-w-4xl gap-4 sm:grid-cols-3">
              {orgChart.top.map((person, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`flex h-24 items-center justify-center rounded-2xl text-xl font-bold text-white shadow-xl ${idx === 1 ? "bg-blue-600" : "bg-slate-800"}`}
                >
                  {t(person)}
                </motion.div>
              ))}
            </div>

            <div className="h-12 w-0.5 bg-slate-300"></div>

            {/* Middle Row: Directors */}
            <div className="grid w-full max-w-4xl gap-4 sm:grid-cols-3">
              {orgChart.middle.map((person, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex h-20 items-center justify-center rounded-2xl bg-slate-400 text-lg font-bold text-white shadow-lg"
                >
                  {t(person)}
                </motion.div>
              ))}
            </div>

            <div className="h-12 w-0.5 bg-slate-300"></div>

            {/* Divisions */}
            <div className="grid w-full gap-8 md:grid-cols-2">
              {orgChart.divisions.map((div, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mb-6 flex h-20 w-full items-center justify-center rounded-2xl bg-slate-200 text-xl font-bold text-slate-800 shadow-md"
                  >
                    {t(div.name)}
                  </motion.div>
                  <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {div.teams.map((team, tIdx) => (
                      <motion.div
                        key={tIdx}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: tIdx * 0.1 }}
                        className="flex h-16 items-center justify-center rounded-xl bg-white p-4 text-center text-sm font-bold text-slate-600 shadow-sm border border-slate-100"
                      >
                        {t(team)}
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Business Areas */}
      <section id="business" className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Business Areas</h2>
            <h3 className="text-4xl font-bold md:text-5xl">{lang === "ko" ? "전문성을 바탕으로 한 사업 영역" : "Business Areas Based on Expertise"}</h3>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              { title: { ko: "토목공사", en: "Civil Engineering" }, desc: { ko: "도로, 교량, 하수처리시설 등 국가 기반 시설을 구축하여 더 나은 생활 환경을 만듭니다.", en: "Building national infrastructure such as roads, bridges, and sewage treatment facilities." }, icon: <MapPin className="h-8 w-8" />, color: "bg-blue-600" },
              { title: { ko: "건축공사", en: "Architecture" }, desc: { ko: "주거, 상업, 공공 건축물 등 창의적이고 견고한 건축 공간을 창조합니다.", en: "Creating creative and solid architectural spaces such as residential, commercial, and public buildings." }, icon: <Home className="h-8 w-8" />, color: "bg-indigo-600" },
              { title: { ko: "부동산개발", en: "Real Estate Development" }, desc: { ko: "토지 매입부터 기획, 설계, 시공, 분양까지 종합적인 개발 솔루션을 제공합니다.", en: "Providing comprehensive development solutions from land acquisition to planning, design, and sales." }, icon: <Briefcase className="h-8 w-8" />, color: "bg-slate-800" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group rounded-3xl bg-slate-50 p-10 shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl"
              >
                <div className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg ${item.color}`}>
                  {item.icon}
                </div>
                <h4 className="mb-4 text-2xl font-bold">{t(item.title)}</h4>
                <p className="leading-relaxed text-slate-600">
                  {t(item.desc)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History Section */}
      <section id="history" className="bg-slate-900 py-24 text-white md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-blue-500">Company History</h2>
            <h3 className="text-4xl font-bold md:text-5xl">{lang === "ko" ? "정훈건설의 발자취" : "Our History"}</h3>
          </div>

          <div className="relative border-l-2 border-white/10 pl-8 md:pl-12">
            {HISTORY.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="relative mb-12 last:mb-0"
              >
                <div className="absolute -left-[41px] md:-left-[49px] top-1 h-4 w-4 rounded-full border-4 border-slate-900 bg-blue-600 shadow-sm"></div>
                <div className="flex flex-col gap-2 md:flex-row md:gap-8">
                  <div className="shrink-0">
                    <span className="text-2xl font-black text-white">{item.year}</span>
                    <span className="ml-2 text-sm font-bold text-blue-400">{item.monthDay}</span>
                  </div>
                  <p className="text-lg text-slate-400">{t(item.description)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 flex flex-col items-end justify-between gap-6 md:flex-row">
            <div>
              <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Major Projects</h2>
              <h3 className="text-4xl font-bold md:text-5xl">{lang === "ko" ? "주요 시공 실적" : "Major Projects"}</h3>
            </div>
            <p className="max-w-md text-right text-slate-600">
              {lang === "ko"
                ? "정훈건설은 수많은 프로젝트를 성공적으로 수행하며 대한민국의 랜드마크를 만들어가고 있습니다."
                : "Jeonghun Construction is creating Korea's landmarks by successfully performing numerous projects."}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {MAJOR_PROJECTS.slice(0, visibleProjects).map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (idx % 3) * 0.1 }}
                className="group relative overflow-hidden rounded-3xl bg-white border border-slate-100 shadow-sm transition-all hover:shadow-xl"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={t(project.name)}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-blue-600">{t(project.client)}</span>
                  <h4 className="mb-4 text-xl font-bold text-slate-900">{t(project.name)}</h4>
                </div>
              </motion.div>
            ))}
          </div>

          {visibleProjects < MAJOR_PROJECTS.length && (
            <div className="mt-16 text-center">
              <button
                onClick={() => setVisibleProjects(prev => prev + 6)}
                className="group flex items-center gap-2 mx-auto rounded-full bg-slate-900 px-10 py-4 font-bold text-white transition-all hover:bg-slate-800 active:scale-95"
              >
                {lang === "ko" ? "실적 더 보기" : "Load More Projects"}
                <ChevronDown className="h-5 w-5 transition-transform group-hover:translate-y-1" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Certificates</h2>
            <h3 className="text-4xl font-bold md:text-5xl">{lang === "ko" ? "인증 및 등록" : "Certificates & Registrations"}</h3>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { file: "건설업등록증.jpg", name: { ko: "건설업 등록증", en: "Construction Business Registration" } },
              { file: "부동산개발업등록증.jpg", name: { ko: "부동산개발업 등록증", en: "Real Estate Development Registration" } },
              { file: "사업자등록증.jpg", name: { ko: "사업자 등록증", en: "Business Registration Certificate" } },
              { file: "해외건설업신고확인증.jpg", name: { ko: "해외건설업 신고확인증", en: "Overseas Construction Notification Certificate" } },
            ].map((cert) => (
              <motion.div
                key={cert.file}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-lg"
                onClick={() => setSelectedCert(`/certificates/${cert.file}`)}
              >
                <div className="relative overflow-hidden bg-slate-50">
                  <img
                    src={`/certificates/${cert.file}`}
                    alt={t(cert.name)}
                    className="h-64 w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/10">
                    <span className="rounded-full bg-white/90 px-4 py-2 text-sm font-bold text-slate-700 opacity-0 transition-opacity group-hover:opacity-100">
                      {lang === "ko" ? "크게 보기" : "View"}
                    </span>
                  </div>
                </div>
                <div className="p-5 text-center">
                  <p className="font-bold text-slate-800">{t(cert.name)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate Lightbox */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-h-[90vh] max-w-2xl overflow-auto rounded-2xl bg-white p-2 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-1 shadow"
                onClick={() => setSelectedCert(null)}
              >
                <X className="h-5 w-5 text-slate-700" />
              </button>
              <img src={selectedCert} alt="certificate" className="h-auto w-full rounded-xl" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Section */}
      <section id="contact" className="bg-slate-50 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">Contact Us</h2>
            <h3 className="text-4xl font-bold md:text-5xl">{lang === "ko" ? "연락처" : "Contact Information"}</h3>
          </div>

          <div className="grid gap-12 lg:grid-cols-3">
            <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white shadow-sm">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Phone className="h-8 w-8" />
              </div>
              <h4 className="mb-2 text-xl font-bold uppercase text-slate-400 tracking-wider">Phone</h4>
              <p className="text-2xl font-black text-slate-900">{COMPANY_INFO.contact}</p>
            </div>

            <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white shadow-sm">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Printer className="h-8 w-8" />
              </div>
              <h4 className="mb-2 text-xl font-bold uppercase text-slate-400 tracking-wider">Fax</h4>
              <p className="text-2xl font-black text-slate-900">{COMPANY_INFO.fax}</p>
            </div>

            <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white shadow-sm">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <MapPin className="h-8 w-8" />
              </div>
              <h4 className="mb-2 text-xl font-bold uppercase text-slate-400 tracking-wider">Address</h4>
              <p className="text-lg font-bold text-slate-900 leading-relaxed">{t(COMPANY_INFO.headOffice)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-600 font-bold text-white">
                JH
              </div>
              <span className="text-lg font-bold tracking-tight">
                {t(COMPANY_INFO.name)}
              </span>
            </div>
            <p className="text-sm text-slate-400">
              © 2026 {t(COMPANY_INFO.name)}. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
