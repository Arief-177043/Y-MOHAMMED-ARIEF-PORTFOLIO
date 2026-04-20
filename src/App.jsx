import { useEffect, useMemo, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const navLinks = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" }
];

const skills = [
  { group: "Programming", items: ["Python", "Java", "C", "JavaScript"], icon: "⌨️" },
  { group: "Backend", items: ["FastAPI", "Node.js", "REST APIs"], icon: "⚙️" },
  { group: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB"], icon: "🛢️" },
  { group: "Tools", items: ["Git", "Docker", "AWS", "Postman"], icon: "🧰" }
];

const projects = [
  {
    name: "SaaS Churn Prediction Platform",
    description:
      "Built an ML-driven churn intelligence platform with a FastAPI backend to power predictive retention insights.",
    highlights: ["+18% model accuracy", "35% faster SQL queries", "Production-style API design"],
    stack: ["FastAPI", "Python", "SQL", "ML"],
    github: "https://github.com/",
    demo: ""
  },
  {
    name: "Full-Stack E-Commerce App",
    description:
      "Engineered a scalable commerce platform with robust auth flows and optimized request handling for better UX.",
    highlights: ["+25% performance gain", "Java + Node.js backend", "MongoDB with auth system"],
    stack: ["Java", "Node.js", "MongoDB", "JWT"],
    github: "https://github.com/",
    demo: ""
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.2, 0.7, 0.2, 1], delay }
  })
};

function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  const sectionIds = useMemo(() => navLinks.map((link) => link.id), []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0.2 }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [sectionIds]);

  return (
    <div className="relative overflow-x-hidden bg-slate-950">
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-indigo-400 via-cyan-400 to-fuchsia-400" />

      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_10%_20%,rgba(99,102,241,0.16),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(34,211,238,0.18),transparent_34%),radial-gradient(circle_at_50%_100%,rgba(236,72,153,0.16),transparent_36%)]" />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled ? "border-b border-white/10 bg-slate-950/75 backdrop-blur-2xl" : ""
        }`}
      >
        <nav className="section-container flex h-16 items-center justify-between gap-3">
          <a href="#hero" className="text-sm font-semibold tracking-wide text-white">
            Y.M. Arief
          </a>
          <div className="flex max-w-[72%] gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  activeSection === link.id
                    ? "bg-white/10 text-white shadow-glow"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main className="relative z-10">
        <section id="hero" className="section-container flex min-h-screen items-center pt-20">
          <div className="relative w-full overflow-hidden rounded-3xl border border-white/10 bg-hero-grid bg-[size:24px_24px] p-8 md:p-14">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="absolute -right-24 -top-28 h-72 w-72 rounded-full bg-indigo-500/30 blur-3xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"
            />

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="mb-4 inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs font-medium text-slate-200"
            >
              Software Engineering Intern Candidate
            </motion.p>
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.18}
              className="max-w-3xl text-4xl font-extrabold leading-tight text-white md:text-6xl"
            >
              Yelgodu Mohammed Arief
            </motion.h1>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.24}
              className="mt-4 text-lg font-medium text-indigo-200 md:text-2xl"
            >
              Software Engineering Intern | Backend & ML Enthusiast
            </motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.3}
              className="mt-6 max-w-2xl text-base text-slate-300 md:text-lg"
            >
              Building scalable systems and intelligent applications.
            </motion.p>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.36}
              className="mt-8 flex flex-wrap gap-4"
            >
              <a
                href="#projects"
                className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-900/40 transition duration-300 hover:-translate-y-0.5 hover:shadow-cyan-700/30"
              >
                <span className="relative z-10">View Projects</span>
                <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-0" />
              </a>
              <a
                href="#"
                className="rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/10"
              >
                Download Resume
              </a>
            </motion.div>
          </div>
        </section>

        <Section title="About" id="about">
          <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-3xl text-base leading-8 text-slate-300 md:text-lg">
            Strong in DSA, backend development, REST APIs, and ML-based systems. I focus on Python, Java, APIs, SQL/NoSQL, and practical problem-solving to design scalable systems that perform under real-world load.
          </motion.p>
        </Section>

        <Section title="Skills" id="skills">
          <div className="grid gap-5 md:grid-cols-2">
            {skills.map((skill, index) => (
              <motion.article
                key={skill.group}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index * 0.08}
                whileHover={{ y: -6, scale: 1.01, rotateX: 2, rotateY: -2 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="glass-card rounded-2xl p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="text-xl">{skill.icon}</span>
                  <h3 className="text-lg font-semibold text-white">{skill.group}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section title="Experience" id="experience">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="glass-card relative rounded-2xl p-6 md:p-8">
            <div className="absolute left-6 top-8 h-[84%] w-px bg-gradient-to-b from-indigo-400/70 via-cyan-300/50 to-transparent md:left-10" />
            <div className="relative pl-8 md:pl-14">
              <h3 className="text-xl font-semibold text-white">Infosys Springboard Internship</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300 md:text-base">
                <li>Built an AI mobility system that improved prediction accuracy by 25%.</li>
                <li>Developed a real-time data pipeline with sub-second latency.</li>
                <li>Designed REST API architecture for reliable model and service integration.</li>
                <li>Reduced response time by 30% with backend and query optimizations.</li>
              </ul>
            </div>
          </motion.div>
        </Section>

        <Section title="Projects" id="projects">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <motion.article
                key={project.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index * 0.1}
                whileHover={{ y: -8 }}
                className="group glass-card relative overflow-hidden rounded-2xl p-6"
              >
                <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-indigo-400/20 blur-3xl transition duration-500 group-hover:bg-cyan-400/20" />
                <h3 className="text-xl font-semibold text-white">{project.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-200">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>• {highlight}</li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
                  >
                    GitHub
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section title="Achievements" id="achievements">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="glass-card rounded-2xl p-6">
            <p className="text-base text-slate-200">Solved <span className="font-semibold text-white">100+ DSA problems</span> and consistently improved strong problem-solving and algorithmic thinking skills.</p>
          </motion.div>
        </Section>

        <Section title="Certifications" id="certifications">
          <div className="grid gap-5 md:grid-cols-2">
            {["Salesforce AI Associate", "Automation Anywhere RPA"].map((cert, index) => (
              <motion.div
                key={cert}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index * 0.08}
                whileHover={{ y: -5 }}
                className="glass-card rounded-2xl p-6"
              >
                <p className="text-base font-medium text-white">{cert}</p>
              </motion.div>
            ))}
          </div>
        </Section>

        <Section title="Contact" id="contact">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="glass-card rounded-2xl p-6 md:p-8">
            <p className="mb-6 max-w-2xl text-slate-300">
              Let us connect to discuss backend engineering, APIs, and ML-driven product development opportunities.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <ContactLink label="Email" value="your-email@example.com" href="mailto:your-email@example.com" />
              <ContactLink label="GitHub" value="github.com/your-github" href="https://github.com/" />
              <ContactLink label="LinkedIn" value="linkedin.com/in/your-linkedin" href="https://linkedin.com/" />
            </div>
          </motion.div>
        </Section>
      </main>
    </div>
  );
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="section-container py-14 md:py-20">
      <h2 className="mb-6 text-2xl font-bold tracking-tight text-white md:mb-8 md:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

function ContactLink({ label, value, href }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="rounded-xl border border-white/15 bg-white/5 p-4 transition hover:border-white/30 hover:bg-white/10"
    >
      <p className="text-xs uppercase tracking-[0.12em] text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-medium text-white">{value}</p>
    </a>
  );
}

export default App;
