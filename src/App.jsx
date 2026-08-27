import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUp,
  BriefcaseBusiness,
  Check,
  ChevronLeft,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Sparkles
} from "lucide-react";
import {
  abilities,
  assetPath,
  contacts,
  education,
  earlyWorks,
  others,
  profile,
  projects,
  workExperience
} from "./data";

const navItems = [
  ["Resume", "resume"],
  ["Project", "project"],
  ["Ability", "ability"],
  ["Experience", "experience"],
  ["Others", "others"],
  ["Contact", "contact"]
];

function App() {
  const [activeProject, setActiveProject] = useState(null);
  const selectedProject = useMemo(
    () => [...projects, ...earlyWorks].find((project) => project.id === activeProject),
    [activeProject]
  );

  return (
    <main className="min-h-screen overflow-x-hidden bg-ink text-mist selection:bg-magenta selection:text-white">
      <div className="grain" aria-hidden="true" />
      <div className="fixed inset-0 -z-10 bg-white" />
      <Nav />
      <Hero />
      <section id="project" className="section-pad">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10">
          {selectedProject ? (
            <ProjectDetail project={selectedProject} onBack={() => setActiveProject(null)} />
          ) : (
            <Projects onSelect={setActiveProject} />
          )}
        </div>
      </section>
      <Ability />
      <Experience />
      <Others />
      <Contact />
      <BackToTop />
    </main>
  );
}

function Nav() {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 px-4 py-4 sm:px-8">
      <nav className="mx-auto flex max-w-7xl items-center gap-3 rounded-full bg-white/80 px-3 py-3 shadow-[0_18px_60px_rgba(23,23,23,0.08)] backdrop-blur-xl sm:px-5">
        <a href="#resume" className="shrink-0 font-display text-sm font-black uppercase tracking-normal text-mist">
          ZJ
        </a>
        <div className="nav-scroll mx-auto flex min-w-0 flex-1 items-center justify-center gap-1 overflow-x-auto px-2 text-xs uppercase text-mist/55">
          {navItems.map(([label, id]) => (
            <a key={id} className="nav-pill" href={`#${id}`}>
              {label}
            </a>
          ))}
        </div>
        <a className="focus-ring shrink-0 rounded-full bg-mist/10 px-3 py-2 text-xs font-semibold text-mist transition hover:bg-mist hover:text-white" href="#contact">
          Contact
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="resume" className="hero-shell section-pad flex min-h-screen items-center overflow-hidden pt-28">
      <div className="hero-breath" aria-hidden="true">
        <img src={profile.avatar} alt="" />
      </div>
      <div className="hero-bottom-breath" aria-hidden="true" />
      <div className="hero-bottom-motion" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 md:px-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="hero-copy animate-rise">
          <p className="hero-motion-item mb-5 flex items-center gap-2 text-sm uppercase text-ice/68">
            <Sparkles className="h-4 w-4 text-mist/45" />
            Product Design / UX Design
          </p>
          <p className="hero-motion-item text-base font-semibold text-mist/64">{profile.name}</p>
          <h1 className="hero-motion-item mt-3 font-display text-[clamp(3rem,8vw,6.8rem)] font-black uppercase leading-[0.92] text-mist">
            {profile.englishName}
          </h1>
          <h2 className="hero-motion-item mt-5 max-w-3xl text-[clamp(1.3rem,2.4vw,2.15rem)] font-bold leading-[1.22] text-ice">
            {profile.role}
          </h2>
          <p className="hero-motion-item mt-6 max-w-2xl text-base leading-[1.9] text-mist/72 sm:text-lg">
            {profile.slogan}
          </p>
          <div className="hero-motion-item mt-7 flex flex-wrap gap-2">
            {profile.tags.map((tag) => (
              <span key={tag} className="border border-mist/12 bg-mist/[0.04] px-3 py-2 text-sm text-mist/72">
                {tag}
              </span>
            ))}
          </div>
          <div className="hero-motion-item mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
            <InfoTile label="City" value={profile.city} />
            <InfoTile label="Experience" value={profile.experience} />
            <InfoTile label="Birthday" value={profile.birthday} />
          </div>
          <div className="hero-motion-item mt-8 flex flex-wrap gap-3">
            <a className="focus-ring inline-flex items-center gap-2 rounded-full bg-mist px-5 py-3 text-sm font-bold text-white transition hover:bg-mist/80" href="#project">
              View Works
              <ExternalLink className="h-4 w-4" />
            </a>
            <a className="focus-ring inline-flex items-center gap-2 rounded-full bg-mist px-5 py-3 text-sm font-bold text-white transition hover:bg-mist/80" href="#contact">
              Contact Me
            </a>
          </div>
        </div>
        <div className="hero-portrait relative mx-auto w-full max-w-[360px] animate-rise delay-100 lg:mx-0">
          <div className="hero-portrait-frame">
            <img
              src={profile.avatar}
              alt={`${profile.name} portrait`}
              className="aspect-[4/5] w-full object-cover object-top grayscale-[0.08]"
            />
          </div>
          <div className="absolute -bottom-5 -left-4 bg-white/90 px-5 py-4 text-sm text-mist/70 shadow-ice backdrop-blur">
            <span className="block text-2xl font-black text-ice">{profile.name}</span>
            Shanghai / Product Designer
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoTile({ label, value }) {
  return (
    <div className="border border-mist/10 bg-mist/[0.035] p-4">
      <p className="text-xs uppercase text-mist/42">{label}</p>
      <p className="mt-2 text-lg font-bold text-ice">{value}</p>
    </div>
  );
}

function SectionTitle({ eyebrow, title }) {
  return (
    <div className="mb-12 text-center">
      <p className="text-sm uppercase text-mist/45">{eyebrow}</p>
      <h2 className="mt-2 font-display text-[clamp(3rem,9vw,130px)] font-black uppercase leading-[0.92] text-ice">
        {title}
      </h2>
    </div>
  );
}

function Projects({ onSelect }) {
  const featuredWorks = projects.map((project, index) => ({
    ...project,
    number: index + 1,
    cta: "View Project"
  }));
  const earlierWorks = earlyWorks.map((work, index) => ({
    ...work,
    number: projects.length + index + 1,
    cta: "View Work"
  }));

  return (
    <div className="animate-rise project-index">
      <div className="mb-8 grid gap-4 rounded-[32px] bg-white/55 p-5 shadow-[0_18px_70px_rgba(23,23,23,0.07)] lg:grid-cols-[minmax(220px,0.35fr)_1fr] lg:items-end sm:p-7">
        <div>
          <p className="text-sm uppercase text-mist/45">Selected Works</p>
          <h2 className="mt-2 font-display text-[clamp(2.7rem,7vw,5.6rem)] font-black uppercase leading-[0.9] text-ice">
            Project
          </h2>
        </div>
        <div className="max-w-3xl lg:justify-self-end lg:text-right">
          <span className="inline-flex rounded-full bg-mist/10 px-3 py-1 text-xs font-semibold uppercase text-mist/60">Portfolio Gallery</span>
        </div>
      </div>
      <ProjectGroup
        eyebrow="Recent Works"
        title="近期项目"
        period="2022 - 2026"
        description="近四年重点项目，集中呈现 ToB 零售、企业商城与 AI 平台方向的复杂业务体验设计。"
        works={featuredWorks}
        onSelect={onSelect}
      />
      <ProjectGroup
        eyebrow="Early Works"
        title="早期作品"
        description="补充展示更早期的 ToB、ToC、教育产品与视频制作经历，保留主作品集之外的设计跨度与多类型项目经验。"
        works={earlierWorks}
        onSelect={onSelect}
      />
    </div>
  );
}

function ProjectGroup({ eyebrow, title, period, description, works, onSelect }) {
  const viewportRef = useRef(null);
  const [startMarquee, setStartMarquee] = useState(false);

  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return undefined;

    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = window.setTimeout(() => setStartMarquee(true), 3000);
          observer.disconnect();
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(node);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <section className="project-group">
      <div className="mb-5 flex flex-col gap-3 border-t border-mist/12 pt-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase text-mist/42">{eyebrow}</p>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-2xl font-black text-ice">{title}</h3>
            {period && <span className="text-sm font-semibold text-mist/48">{period}</span>}
          </div>
        </div>
        <div className="max-w-2xl sm:text-right">
          <p className="text-sm leading-[1.7] text-mist/55">{description}</p>
          <p className="mt-2 text-xs uppercase text-mist/38">{works.length} Works / Auto Scroll</p>
        </div>
      </div>
      <div
        ref={viewportRef}
        className={`project-scroll-viewport ${startMarquee ? "is-active" : ""}`}
        aria-label={`${title}横向自动滚动作品列表`}
      >
        <div className="project-scroll-row">
          <div className="project-scroll-set">
            {works.map((work) => (
              <ProjectIndexCard key={work.id} work={work} onSelect={onSelect} />
            ))}
          </div>
          <div className="project-scroll-set" aria-hidden="true">
            {works.map((work) => (
              <ProjectIndexCard key={`${work.id}-loop`} work={work} onSelect={onSelect} inert />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectIndexCard({ work, onSelect, inert = false }) {
  return (
    <article className="project-tile group">
      <button className="block w-full overflow-hidden text-left" onClick={() => onSelect(work.id)} aria-label={`View ${work.name}`} tabIndex={inert ? -1 : undefined}>
        <img src={work.cover} alt={`${work.name} cover`} className="project-tile-image" />
      </button>
      <div className="flex min-h-0 flex-1 flex-col pt-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="rounded-full border border-mist/12 bg-white/70 px-3 py-1 text-xs font-semibold text-mist/52">{work.time}</span>
          <span className="font-display text-3xl font-black leading-none text-mist/18">
            {String(work.number).padStart(2, "0")}
          </span>
        </div>
        <p className="text-xs text-mist/46">{work.type}</p>
        <h3 className="mt-2 text-xl font-bold leading-[1.18] text-ice">
          {work.name}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-[1.65] text-mist/58">{work.summary}</p>
        <button className="project-tile-cta focus-ring mt-4 inline-flex h-11 items-center justify-center rounded-full px-4 text-sm font-semibold transition" onClick={() => onSelect(work.id)} tabIndex={inert ? -1 : undefined}>
          {work.cta}
        </button>
      </div>
    </article>
  );
}

function ProjectDetail({ project, onBack }) {
  return (
    <article className="animate-rise">
      <button className="focus-ring mb-8 inline-flex items-center gap-2 text-sm font-semibold text-mist/72 transition hover:text-ice" onClick={onBack}>
        <ChevronLeft className="h-4 w-4" />
        Back To Projects
      </button>
      <div className="overflow-hidden border border-mist/12 bg-mist/[0.035]">
        <img src={project.cover} alt={`${project.name} cover`} className="aspect-[16/9] w-full object-cover object-top" />
        <div className="grid gap-6 border-t border-mist/10 p-5 sm:p-8 lg:grid-cols-[1fr_360px]">
          <div>
            <p className="text-sm text-mist/52">{project.type} / {project.time}</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-black leading-[1.05] text-ice">
              {project.name}
            </h2>
          </div>
          <p className="text-base leading-[1.8] text-mist/68">{project.summary}</p>
        </div>
      </div>
      {(project.responsibility || project.result) && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {project.responsibility && (
            <div className="border border-mist/12 bg-mist/[0.035] p-5">
              <p className="text-sm text-mist/45">我负责的内容</p>
              <p className="mt-3 text-sm leading-[1.8] text-mist/68">{project.responsibility}</p>
            </div>
          )}
          {project.result && (
            <div className="border border-mist/12 bg-mist/[0.035] p-5">
              <p className="text-sm text-mist/45">亮点 / 成果</p>
              <p className="mt-3 text-sm leading-[1.8] text-mist/68">{project.result}</p>
            </div>
          )}
        </div>
      )}
      {project.pages?.length > 0 && (
        <ProjectImageStack project={project} />
      )}
      {project.pdf && !project.pages?.length && (
        <div className="mt-6 border border-mist/12 bg-ink/80">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-mist/10 p-4">
            <p className="text-sm text-mist/60">PDF 页面预览 / 项目详情内容纵向排列</p>
            <a className="focus-ring inline-flex items-center gap-2 rounded-full bg-mist/10 px-3 py-2 text-sm font-semibold text-ice transition hover:bg-mist hover:text-white" href={project.pdf} target="_blank" rel="noreferrer">
              Open PDF
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
          <iframe className="h-[78vh] min-h-[560px] w-full bg-ink" src={`${project.pdf}#toolbar=1&navpanes=0`} title={`${project.name} PDF`} />
        </div>
      )}
      {project.videos?.length > 0 && (
        <div className="mt-6 space-y-5">
          {project.videos.map((video) => (
            <div key={video.src} className="border border-mist/12 bg-ink/80 p-4">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-mist/60">{video.title}</p>
                <a className="focus-ring inline-flex items-center gap-2 rounded-full bg-mist/10 px-3 py-2 text-sm font-semibold text-ice transition hover:bg-mist hover:text-white" href={video.src} target="_blank" rel="noreferrer">
                  Open Video
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
              <video className="aspect-video w-full bg-black" src={video.src} poster={project.cover} controls preload="metadata" />
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

function ProjectImageStack({ project }) {
  return (
    <div className="mt-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border border-mist/12 bg-mist/[0.035] p-4">
        <p className="text-sm text-mist/60">项目页面 / 按作品集顺序展示</p>
        {project.pdf && (
          <a className="focus-ring inline-flex items-center gap-2 rounded-full bg-mist/10 px-3 py-2 text-sm font-semibold text-ice transition hover:bg-mist hover:text-white" href={project.pdf} target="_blank" rel="noreferrer">
            Open PDF
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>
      <div className="space-y-5">
        {project.pages.map((page, index) => (
          <figure key={page} className="overflow-hidden border border-mist/12 bg-ink/80">
            <img
              src={page}
              alt={`${project.name} page ${index + 1}`}
              className="w-full bg-ink object-contain"
              loading={index < 2 ? "eager" : "lazy"}
              decoding="async"
            />
          </figure>
        ))}
      </div>
    </div>
  );
}

function Ability() {
  return (
    <section id="ability" className="section-pad">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-10">
        <SectionTitle eyebrow="My Ability" title="Ability" />
        <div className="grid gap-5 md:grid-cols-2">
          <SkillPanel title="专业能力" items={abilities.professional} />
          <SkillPanel title="软件能力" items={abilities.software} />
        </div>
      </div>
    </section>
  );
}

function SkillPanel({ title, items }) {
  return (
    <div className="surface-panel p-5 sm:p-7">
      <h3 className="mb-6 text-2xl font-bold text-ice">{title}</h3>
      <div className="space-y-5">
        {items.map(([name, value]) => (
          <SkillMeter key={name} name={name} value={value} />
        ))}
      </div>
    </div>
  );
}

function SkillMeter({ name, value }) {
  const meterRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = meterRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={meterRef} className="skill-meter group" style={{ "--skill-value": `${value}%` }}>
      <div className="mb-2 flex items-center justify-between gap-4 text-sm">
        <span className="text-mist/78 transition group-hover:text-ice">{name}</span>
        <span className="font-bold text-ice">{value}%</span>
      </div>
      <div className="skill-track" aria-label={`${name} ${value}%`}>
        <div className={`skill-fill ${isVisible ? "is-visible" : ""}`}>
          <span className="skill-shine" />
        </div>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <section id="experience" className="section-pad">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10">
        <SectionTitle eyebrow="My Education & Work Experience" title="Experience" />
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="surface-panel p-5 sm:p-8">
            <h3 className="mb-6 flex items-center gap-3 text-2xl font-bold text-ice">
              <BriefcaseBusiness className="h-5 w-5 text-mist/55" />
              工作经历
            </h3>
            <div className="space-y-7">
              {workExperience.map((item) => (
                <TimelineItem key={`${item.company}-${item.time}`} item={item} />
              ))}
            </div>
          </div>
          <div className="surface-panel p-5 sm:p-8">
            <h3 className="mb-6 text-2xl font-bold text-ice">Education</h3>
            {education.map((item) => (
              <div key={item.school} className="border-t border-mist/12 pt-5">
                <p className="text-sm text-mist/50">{item.time}</p>
                <p className="mt-3 text-xl font-bold text-ice">{item.school}</p>
                <p className="mt-2 text-mist/65">{item.major} / {item.degree}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item }) {
  return (
    <article className="border-t border-mist/12 pt-6">
      <p className="text-sm text-mist/50">{item.time}</p>
      <h4 className="mt-3 text-xl font-bold text-ice">{item.title}</h4>
      <p className="mt-1 text-sm font-semibold text-mist/68">{item.company}</p>
      <p className="mt-4 text-base leading-[1.8] text-mist/66">{item.description}</p>
    </article>
  );
}

function Others() {
  return (
    <section id="others" className="section-pad">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:px-10">
        <SectionTitle eyebrow="Design Notes" title="Others" />
        <div className="grid gap-5 md:grid-cols-2">
          {others.map((item) => (
            <article key={item.title} className="surface-panel p-5 sm:p-7">
              <p className="text-sm text-mist/50">{item.tag}</p>
              <h3 className="mt-3 text-2xl font-bold leading-[1.2] text-ice">{item.title}</h3>
              <p className="quote-callout mt-6 text-base leading-[1.75] text-mist/78">
                <span aria-hidden="true" />
                <span>{item.feedback}</span>
              </p>
              <p className="mt-6 text-base leading-[1.85] text-mist/62">{item.thinking}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copiedKey, setCopiedKey] = useState("");
  const cards = [
    [Phone, "电话", contacts.phone, true],
    [Mail, "邮箱", contacts.email, true],
    [MapPin, "城市", profile.city, false]
  ];

  const handleCopy = async (label, value) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopiedKey(label);
      window.setTimeout(() => setCopiedKey(""), 1600);
    } catch {
      setCopiedKey("");
    }
  };

  return (
    <section id="contact" className="section-pad pb-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-10">
        <SectionTitle eyebrow="Contact Me" title="Contact" />
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map(([Icon, label, value, copyable]) => (
            <ContactCard
              key={label}
              icon={Icon}
              label={label}
              value={value}
              copyable={copyable}
              copied={copiedKey === label}
              onCopy={() => handleCopy(label, value)}
            />
          ))}
          <button
            type="button"
            className="surface-panel focus-ring group p-5 text-left md:col-span-3"
            onClick={() => handleCopy("微信", contacts.wechat)}
            aria-label={`复制微信号 ${contacts.wechat}`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-sm text-mist/45">
                  <span>微信</span>
                  <CopyState copied={copiedKey === "微信"} />
                </div>
                <p className="mt-2 text-lg font-bold text-ice transition group-hover:text-mist/72">{contacts.wechat}</p>
              </div>
              <img className="h-12 w-12 opacity-90" src={assetPath("assets/wx.svg")} alt="" aria-hidden="true" />
            </div>
          </button>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-mist/12 pt-6 text-sm text-mist/42 sm:flex-row">
          <span>© 2026 Zou Jiawen. Portfolio Website.</span>
          <span>{profile.city}</span>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ icon: Icon, label, value, copyable, copied, onCopy }) {
  if (!copyable) {
    return (
      <div className="surface-panel p-5">
        <Icon className="h-6 w-6 text-ice" />
        <p className="mt-7 text-sm text-mist/45">{label}</p>
        <p className="mt-2 break-words text-lg font-bold text-ice">{value}</p>
      </div>
    );
  }

  return (
    <button
      type="button"
      className="surface-panel focus-ring group p-5 text-left"
      onClick={onCopy}
      aria-label={`复制${label} ${value}`}
    >
      <div className="flex items-start justify-between gap-4">
        <Icon className="h-6 w-6 text-ice" />
        <CopyState copied={copied} />
      </div>
      <p className="mt-7 text-sm text-mist/45">{label}</p>
      <p className="mt-2 break-words text-lg font-bold text-ice transition group-hover:text-mist/72">{value}</p>
    </button>
  );
}

function CopyState({ copied }) {
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold transition ${copied ? "text-electricBlue" : "text-mist/42"}`}>
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "已复制" : "复制"}
    </span>
  );
}

function BackToTop() {
  return (
    <a className="focus-ring fixed bottom-6 right-6 z-30 hidden h-12 w-12 items-center justify-center bg-white/80 text-ice shadow-[0_12px_34px_rgba(23,23,23,0.12)] backdrop-blur-xl transition hover:text-magenta md:flex" href="#resume" aria-label="Back to top">
      <ArrowUp className="h-5 w-5" />
    </a>
  );
}

export default App;
