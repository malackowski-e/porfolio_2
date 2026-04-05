import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Rocket, Users, FlaskConical, Zap, Sparkles } from "lucide-react";

// ===== изображения (положи файлы в src/assets) =====
import myPhoto from "./assets/me.jpg";
import resumePdf from "./assets/resume.pdf";
import onboardingImg from "./assets/onboarding.jpg";
import cicdImg from "./assets/cicd.jpg";
//
// ===== профиль =====
const PROFILE = {
  name: "Евгений Малаховский",
  // <-- акцент на SDET + PM
  tagline: "SDET · QA Automation · API/UI/E2E · CI/CD · Test Strategy · PM",
  headshotUrl: myPhoto,
  telegram: "https://t.me/evg_malik",
  location: "Россия · Готов к удалёнке",
  rightNow:
    "Senior SDET в компании CCC IS в Chicago USA: развиваю автоматизацию тестирования, повышаю качество релизов и помогаю командам выстраивать надёжные процессы. По совмещению беру PM-задачи: синхронизацию команд, приоритизацию, сроки и риски.",
  mission:
    "Строить надёжные процессы качества: от тест-стратегии и автоматизации до прозрачной коммуникации, чтобы команда выпускала изменения быстрее и безопаснее.",
  principles: [
    "Качество должно быть измеримым и прозрачным",
    "Автоматизирую то, что даёт реальную ценность",
    "Ранний фидбек снижает стоимость ошибок",
    "Сильный процесс = качество + скорость + предсказуемость",
  ],
  social: { linkedin: "https://www.linkedin.com/in/evgeni-malackowski/" },
};

// ===== кейсы =====
const CASE_STUDIES = [
  {
    title: "Ускорили релизный цикл и сделали качество предсказуемым",
    blurb:
      "Выстроили автоматизацию, усилили регрессию и сделали процесс релизов прозрачнее. В итоге — меньше ручной рутины, быстрее обратная связь и стабильнее поставка.",
    image: onboardingImg,
    tags: ["SDET", "Automation", "Release Quality"],
     link: "https://www.cccis.com/", 
  },
  {
    title: "Запустили CI/CD и усилили связку QA ↔ Dev",
    blurb:
      "Настроили pipeline, определили quality gates, усилили API/UI-проверки и сделали релизы более контролируемыми для QA и разработки.",
    image: cicdImg,
    tags: ["CI/CD", "QA", "Delivery"],
    link: "https://codikup.com/",
  },
];

// ===== материалы =====
const RESOURCES = [
  {title: "Моё резюме (PDF)", link: resumePdf },
  { title: "Тест-стратегия: что важно продумать заранее", link: "https://habr.com/ru/companies/true_engineering/articles/428053/" },
  { title: "RACI + RAID — полезно для PM-задач", link: "https://www.atlassian.com/ru/software/confluence/templates/raci-chart" },
  { title: "Как держать качество и статус релиза под контролем", link: "https://www.stickyminds.com/article/high-standards-vs-deadlines-how-maintain-quality-under-product-release-pressure" },
];

// ========================== APP ==========================
export default function App() {
  // тема: 'dark' | 'light' (по умолчанию dark, с сохранением)
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark"
  );
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  // упрощённые токены
  const bg = theme === "dark" ? "bg-neutral-950" : "bg-white";
  const text = theme === "dark" ? "text-neutral-50" : "text-neutral-900";
  const border = theme === "dark" ? "border-neutral-800" : "border-neutral-200";
  const subtle = theme === "dark" ? "text-neutral-300" : "text-neutral-700";
  const subtle2 = theme === "dark" ? "text-neutral-400" : "text-neutral-600";
  const cardBg = theme === "dark" ? "bg-neutral-900" : "bg-neutral-50";

  return (
    <div className={`min-h-screen ${bg} ${text}`}>
      <Header theme={theme} setTheme={setTheme} border={border} />
      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-16 pt-6 sm:pt-8">
        <Hero subtle={subtle} subtle2={subtle2} border={border} />
        <RightNow subtle={subtle} />
        <Mission border={border} />
        <TechStackCloud />
        <LatestWork border={border} />
        <HowIWork />
        <Resources />
        <ShallWe border={border} cardBg={cardBg} />
        <Footer />
      </main>
    </div>
  );
}

// ======================== HEADER =========================
function Header({ theme, setTheme, border }) {
  const barBg = theme === "dark" ? "bg-neutral-950/70" : "bg-white/70";
  return (
    <header className={`sticky top-0 z-50 backdrop-blur ${barBg} border-b ${border}`}>
      <nav className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <a href="#" className="font-semibold">{PROFILE.name}</a>
        <div className="flex items-center gap-5 text-sm">
          <a href="#work" className="hover:underline">Проекты</a>
          <a href="#resources" className="hover:underline">Материалы</a>
          <a href="#about" className="hover:underline">Обо мне</a>
          <a href="#contact" className="hover:underline">Контакты</a>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className={`ml-2 border ${border} px-3 py-1 rounded-xl`}
            title="Переключить тему"
          >
            {theme === "dark" ? "⚡ Light" : "🌙 Dark"}
          </button>
        </div>
      </nav>
    </header>
  );
}

// ========================= HERO ==========================
function Hero({ subtle, subtle2, border }) {
  return (
    <section
      className="grid md:grid-cols-[1.2fr_.8fr] gap-10 py-12 md:py-16 items-center"
      id="about"
    >
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-5xl font-extrabold leading-tight bg-gradient-to-r from-fuchsia-500 to-sky-500 bg-clip-text text-transparent"
        >
          SDET, который строит качество и помогает двигать delivery
        </motion.h1>
        <p className={`mt-4 text-lg ${subtle}`}>
          Привет, я {PROFILE.name}. {PROFILE.tagline}
        </p>
        <div className="mt-6 grid gap-2 text-sm">
          <p>
            <span className="font-medium">Сейчас:</span>{" "}
            <span className={subtle2}>{PROFILE.rightNow}</span>
          </p>
          <p>
            <span className="font-medium">Локация:</span>{" "}
            <span className={subtle2}>{PROFILE.location}</span>
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#work"
            className={`px-4 py-2 rounded-2xl border ${border} hover:bg-neutral-100/10`}
          >
            Смотреть проекты
          </a>
          <a
            href={PROFILE.telegram}
            className="px-4 py-2 rounded-2xl text-white bg-gradient-to-r from-fuchsia-600 to-sky-600 hover:from-fuchsia-500 hover:to-sky-500"
          >
            Написать в Telegram
          </a>
        </div>
      </div>
      <div className="justify-self-center md:justify-self-end">
        <img
          src={PROFILE.headshotUrl}
          alt="Фото"
          className={`w-56 h-56 md:w-72 md:h-72 rounded-3xl object-cover border ${border} shadow-sm`}
        />
      </div>
    </section>
  );
}

// ======================== RIGHT NOW ======================
function RightNow({ subtle }) {
  return (
    <section className="py-10" id="now">
      <h2 className="text-2xl font-bold">Сейчас</h2>
      <ul className={`mt-4 list-disc pl-5 space-y-2 ${subtle}`}>
        <li>Развиваю UI/API/E2E автоматизацию и поддерживаю стабильную регрессию.</li>
        <li>Работаю с quality gates, CI/CD, отчётностью и прозрачностью качества для команды.</li>
        <li>По совмещению веду PM-часть: синхронизацию людей, приоритеты, риски и сроки.</li>
      </ul>
    </section>
  );
}

// ========================= MISSION =======================
function Mission({ border }) {
  const reduce = useReducedMotion();

  // Сильный пульс блока
  const blockAnim = reduce
    ? {}
    : {
        opacity: [0.65, 1, 0.65],   // было 0.96—1 — теперь заметно
        scale:   [0.98, 1.02, 0.98],
        boxShadow: [
          "0 0 0px rgba(168,85,247,0.0)",
          "0 0 30px rgba(168,85,247,0.35)",
          "0 0 0px rgba(168,85,247,0.0)",
        ],
        transition: {
          duration: 3.5,            // быстрее = заметнее (3–4 c)
          repeat: Infinity,
          ease: "easeInOut",
        },
      };

  // Пульсирующие яркие «пятна» за блоком
  const glowAnim = reduce
    ? {}
    : {
        opacity: [0.15, 0.45, 0.15],
        scale:   [0.9, 1.12, 0.9],
        transition: { duration: 3.8, repeat: Infinity, ease: "easeInOut" },
      };

  return (
    <section className="py-10 relative overflow-hidden">
      {/* фоновые глоу-акценты */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          animate={glowAnim}
          className="absolute -top-24 right-8 h-64 w-64 rounded-full blur-[72px] bg-fuchsia-500"
        />
        <motion.div
          animate={glowAnim}
          style={{ animationDelay: "0.6s" }}
          className="absolute bottom-[-3rem] left-1/4 h-72 w-72 rounded-full blur-[80px] bg-sky-500"
        />
      </motion.div>

      <motion.div
        animate={blockAnim}
        className="rounded-3xl border border-neutral-800/60 bg-neutral-900/40 backdrop-blur-sm p-6 sm:p-8"
        style={{ willChange: "opacity, transform, box-shadow" }}
      >
        <h2 className="text-2xl font-bold">
          Хорошая инженерия — это качество, прозрачность и ритм
        </h2>

        <p className="mt-3 text-neutral-300 max-w-3xl">
          {PROFILE.mission}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {PROFILE.principles.map((p, i) => (
            <motion.span
              key={p}
              whileHover={reduce ? {} : { scale: 1.08, opacity: 1 }}
              className={`text-sm px-3 py-1 rounded-full border ${border} bg-neutral-900/50`}
              transition={{ type: "spring", stiffness: 280, damping: 18 }}
            >
              {p}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
// =========== TECH STACK CLOUD (облако с градиентом) =========
function TechStackCloud() {
  const ITEMS = useMemo(
    () => [
      "Windows","Linux","macOS","Jira","Confluence","Azure DevOps Boards",
      "MS Office","Selenium Grid","Notion","GitHub","GitLab","Docker","Kubernetes",
      "YAML","SQL","PostgreSQL","MySQL","Swagger","Postman","Insomnia",
      "Selenium","Playwright","JUnit","TestNG","Robot Framework","Spectron",
      "RestAssured","Jenkins","Nexus","Java","Miro board","Lucidchart",
      "Gradle","Shell","Kafka","Kibana","SOAP UI","Cucumber",
    ],
    []
  );

  const FONT_SIZES = [14, 18, 22, 28, 36, 44];
  const ROT = [0, -12, 8, -6, 6, 12];

  const seed = (s) => {
    let x = 0;
    for (let i = 0; i < s.length; i++) x = (x * 33 + s.charCodeAt(i)) >>> 0;
    return (m) => ((x = (x * 1664525 + 1013904223) >>> 0) % m);
  };

  const wrapRef = useRef(null);
  const [layout, setLayout] = useState([]);

  const recompute = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    const { width: W, height: H } = el.getBoundingClientRect();
    if (W === 0 || H === 0) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const placed = [];
    const results = [];
    const cx = W / 2;
    const cy = H / 2;

    const measure = (text, fontPx) => {
      ctx.font =
        `600 ${fontPx}px Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`;
      const w = Math.ceil(ctx.measureText(text).width);
      const h = Math.ceil(fontPx * 1.2);
      return { w, h };
    };

    const collide = (r1, r2) =>
      !(
        r1.left + r1.w < r2.left ||
        r2.left + r2.w < r1.left ||
        r1.top + r1.h < r2.top ||
        r2.top + r2.h < r1.top
      );

    ITEMS.forEach((text) => {
      const r = seed(text);
      const font = FONT_SIZES[r(FONT_SIZES.length)];
      const rotate = ROT[r(ROT.length)];
      const { w, h } = measure(text, font);

      let angle = (r(360) * Math.PI) / 180;
      let radius = 4 + r(20);
      const step = 2.2;
      const maxR = Math.max(W, H) * 0.8;

      let x, y, tries = 0, box;
      while (radius < maxR && tries < 2000) {
        x = cx + Math.cos(angle) * radius - w / 2;
        y = cy + Math.sin(angle) * radius - h / 2;

        if (x < 0 || y < 0 || x + w > W || y + h > H) {
          angle += 0.25; radius += step; tries++; continue;
        }
        box = { left: x, top: y, w, h };
        let ok = true;
        for (const p of placed) { if (collide(box, p)) { ok = false; break; } }
        if (ok) { placed.push(box); results.push({ text, left: x, top: y, font, rotate }); break; }
        angle += 0.25; radius += step; tries++;
      }
    });

    setLayout(results);
  }, [ITEMS]);

  useLayoutEffect(() => { recompute(); }, [recompute]);

  useEffect(() => {
    let t;
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(() => recompute(), 120);
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
    };
  }, [recompute]);

  return (
    <section className="py-10" id="stack">
      <h2 className="text-2xl font-bold">Стек технологий</h2>

      <div
        ref={wrapRef}
        className="relative mt-6 w-full h-[360px] sm:h-[420px] lg:h-[480px]"
      >
        {/* мягкие цветные пятна */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-12 -left-8 h-40 w-40 rounded-full blur-3xl bg-fuchsia-500/15" />
          <div className="absolute top-1/3 -right-10 h-44 w-44 rounded-full blur-3xl bg-sky-500/15" />
          <div className="absolute bottom-0 left-1/3 h-36 w-36 rounded-full blur-3xl bg-emerald-500/15" />
        </div>

        {layout.map((w) => (
          <span
            key={`${w.text}-${Math.round(w.left)}-${Math.round(w.top)}`}
            style={{
              left: w.left,
              top: w.top,
              fontSize: `${w.font}px`,
              transform: `rotate(${w.rotate}deg)`,
            }}
            className="absolute select-none font-extrabold tracking-tight
                       bg-gradient-to-r from-fuchsia-500 via-violet-500 to-sky-500
                       bg-clip-text text-transparent
                       drop-shadow-[0_1px_0_rgba(0,0,0,0.4)]
                       transition-transform duration-150 hover:scale-[1.12]
                       cursor-default"
            title={w.text}
          >
            {w.text}
          </span>
        ))}
      </div>
    </section>
  );
}

// ======================== LATEST WORK ====================
function LatestWork({ border }) {
  return (
    <section className="py-10" id="work">
      <div className="flex items-end justify-between">
        <h2 className="text-2xl font-bold">Последние кейсы</h2>
        <a href="#" className="text-sm underline">Все кейсы</a>
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-6">
        {CASE_STUDIES.map((cs) => (
          <a
            key={cs.title}
            href={cs.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Открыть кейс: ${cs.title}`}
            className={`group block border ${border} rounded-2xl overflow-hidden
                        hover:shadow-lg focus:outline-none focus:ring-2
                        focus:ring-fuchsia-500/50 transition-shadow`}
          >
            <img src={cs.image} alt="" className="aspect-[16/9] object-cover" />
            <div className="p-5">
              <h3 className="font-semibold text-lg group-hover:underline">
                {cs.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-400">{cs.blurb}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {cs.tags.map((t) => (
                  <span
                    key={t}
                    className={`text-xs px-2 py-0.5 rounded-full border ${border}`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

// =============== HOW I WORK (иконки + анимации) ==========
function HowIWork() {
  const steps = [
    {
      title: "Качество и стратегия",
      Icon: Rocket,
      text: "Тест-стратегия, зоны риска, критерии качества и ожидания от релиза.",
      gradient: "from-fuchsia-500/20 via-fuchsia-500/10 to-transparent",
      ring: "ring-fuchsia-500/30",
      iconColor: "text-fuchsia-400",
      iconBg: "bg-fuchsia-500/10",
    },
    {
      title: "Автоматизация и команда",
      Icon: Users,
      text: "Фреймворки, покрытие, поддержка тестов, синхрон QA ↔ Dev ↔ Product.",
      gradient: "from-sky-500/20 via-sky-500/10 to-transparent",
      ring: "ring-sky-500/30",
      iconColor: "text-sky-400",
      iconBg: "bg-sky-500/10",
    },
    {
      title: "Контроль качества",
      Icon: FlaskConical,
      text: "API/UI/E2E проверки, стабильность регрессии, quality gates и обратная связь по рискам.",
      gradient: "from-emerald-500/20 via-emerald-500/10 to-transparent",
      ring: "ring-emerald-500/30",
      iconColor: "text-emerald-400",
      iconBg: "bg-emerald-500/10",
    },
    {
      title: "CI/CD и релизы",
      Icon: Zap,
      text: "Интеграция автотестов в pipeline, контроль релизов и снижение ручной нагрузки.",
      gradient: "from-violet-500/20 via-violet-500/10 to-transparent",
      ring: "ring-violet-500/30",
      iconColor: "text-violet-400",
      iconBg: "bg-violet-500/10",
    },
    {
      title: "Улучшения и PM-sync",
      Icon: Sparkles,
      text: "Ретро, приоритизация улучшений, коммуникация со стейкхолдерами и масштабирование практик.",
      gradient: "from-amber-500/20 via-amber-500/10 to-transparent",
      ring: "ring-amber-500/30",
      iconColor: "text-amber-400",
      iconBg: "bg-amber-500/10",
    },
  ];

  const container = {
    hidden: { opacity: 0, y: 8 },
    show: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.08, duration: 0.4, ease: "easeOut" },
    },
  };
  const item = {
    hidden: { opacity: 0, y: 10, scale: 0.98 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35 } },
  };

  return (
    <section className="py-14 relative">
      {/* фоновые мягкие пятна */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-16 right-0 h-44 w-44 bg-fuchsia-500/15 blur-3xl rounded-full" />
        <div className="absolute bottom-0 left-1/3 h-40 w-40 bg-sky-500/15 blur-3xl rounded-full" />
      </div>

      <h2 className="text-2xl font-bold mb-6">Как я работаю</h2>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-6 md:grid-cols-2"
      >
        {steps.map((s) => (
          <motion.article
            key={s.title}
            variants={item}
            whileHover={{ y: -2, rotateX: 2, rotateY: -2, scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className={[
              "relative overflow-hidden rounded-2xl",
              "border border-neutral-800/60 bg-neutral-900/60",
              "backdrop-blur-sm ring-1",
              s.ring,
            ].join(" ")}
          >
            {/* градиентная вуаль */}
            <div
              className={[
                "pointer-events-none absolute -top-12 -right-12 h-48 w-48",
                "bg-gradient-to-br",
                s.gradient,
                "rounded-full blur-2xl",
              ].join(" ")}
            />
            <div className="relative p-6">
              <div className="flex items-start gap-3">
                <div
                  className={[
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    "border border-neutral-800",
                    s.iconBg,
                  ].join(" ")}
                >
                  <s.Icon className={`${s.iconColor} w-5 h-5`} strokeWidth={2.4} />
                </div>
                <h3 className="font-semibold text-xl">{s.title}</h3>
              </div>
              <p className="mt-3 text-neutral-300">{s.text}</p>
              <div className="mt-5 h-1 w-full rounded-full bg-neutral-800 overflow-hidden">
                <motion.span
                  className="block h-full bg-gradient-to-r from-fuchsia-500 via-violet-500 to-sky-500"
                  initial={{ width: "0%" }}
                  whileInView={{ width: ["0%", "70%", "100%"] }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

// ========================= RESOURCES =====================
function Resources() {
  return (
    <section className="py-10" id="resources">
      <h2 className="text-2xl font-bold">Материалы</h2>
      <ul className="mt-4 space-y-2">
        {RESOURCES.map((r) => (
          <li key={r.title}>
            <a
              href={r.link}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-fuchsia-400 transition-colors"
            >
              {r.title}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}


// ========================== CONTACT ======================
function ShallWe({ border, cardBg }) {
  return (
    <section className="py-12" id="contact">
      <div className="grid md:grid-cols-[1.2fr_.8fr] gap-10 items-center">
        <div>
          <h2 className="text-2xl font-bold">Пообщаемся?</h2>
          <p className="mt-3 text-neutral-300">
            Обсудим автоматизацию тестирования, качество релизов, CI/CD-практики и, при необходимости, PM-сопровождение процессов.
          </p>
          <div className="mt-6 flex gap-3 flex-wrap">
            <a
              href={PROFILE.telegram}
              className="px-4 py-2 rounded-2xl text-white bg-gradient-to-r from-fuchsia-600 to-sky-600 hover:from-fuchsia-500 hover:to-sky-500"
            >
              Написать в Telegram
            </a>
            <a
              href={PROFILE.social.linkedin}
              className={`px-4 py-2 rounded-2xl border ${border}`}
            >
              LinkedIn
            </a>
          </div>
        </div>
        <div className={`${cardBg} border ${border} rounded-2xl p-5`}>
          <h3 className="font-semibold">Что изучаю сейчас</h3>
          <p className="mt-2 text-sm text-neutral-400">
            Усиливаю техническую глубину в SDET-направлении и поддерживаю PM-компетенции там, где это полезно команде.
          </p>
          <ul className="mt-3 text-xs text-neutral-400 list-disc pl-5">
            <li>Kubernetes (оркестрация контейнеров)</li>
            <li>Grafana + Prometheus (мониторинг и метрики)</li>
            <li>Playwright (E2E автоматизация тестов)</li>
            <li>Allure TestOps (управление тестами и отчётность)</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

// =========================== FOOTER ======================
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-12">
      <div className="border-t border-neutral-800 pt-6 text-sm text-neutral-400 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p>© {year} {PROFILE.name}. Все права защищены.</p>
        <div className="flex gap-4">
          <a href={PROFILE.social.linkedin} className="underline">LinkedIn</a>
          <a href={PROFILE.telegram} className="underline">Telegram</a>
        </div>
      </div>
    </footer>
  );
}
