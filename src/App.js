import React, { useEffect, useRef, useState } from "react";
import { firestore } from "./components/firebase";
import "./App.css";

/* ===== Content: edit here and the whole page updates ===== */
const NAME = "Basmulla Atekulla";
const ROLES = [
  "IT Specialist Co-op at ECCC",
  "Computer Engineering student at TMU",
  "Full-stack and database-driven software",
];
const SECTIONS = [
  ["home", "Home"],
  ["about", "About"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["contact", "Contact"],
];
const BIO = [
  "I’m a third-year Computer Engineering student at Toronto Metropolitan University, specializing in Software Engineering, with a strong interest in full-stack development, backend systems, and database-driven applications.",
  "I’m currently an IT Specialist student at Environment and Climate Change Canada (ECCC), within Digital Regulatory Services, gaining hands-on experience contributing to technology solutions in a professional environment.",
  "Through academic and personal projects, I’ve built full-stack applications, RESTful services, database-backed systems, and software with authentication and role-based access control. I enjoy solving technical problems, learning new technologies, and building software that is reliable, maintainable, and useful.",
];
const FACTS = [
  ["Currently", "IT Specialist Co-op, ECCC"],
  ["Studying", "Computer Engineering (Software option, co-op), TMU · expected 2028"],
  ["Certification", "Introduction to Software Engineering, IBM"],
  ["Languages", "English, Farsi/Dari"],
];
const EXPERIENCE = [
  {
    role: "IT Specialist Co-op Student",
    org: "Environment and Climate Change Canada (ECCC)",
    logo: "eccc.png",
    short: "ECCC",
    when: "Sep 2026 – Present",
    points: [
      "Developed and maintained full-stack features across the SWIM and NPRI applications using Vue.js, TypeScript, C#, ASP.NET Core and Entity Framework Core.",
      "Improved REST API integrations by optimizing data retrieval, handling backend errors and keeping communication between frontend and backend services consistent.",
      "Investigated NPRI report submission, archiving and bulk upload issues by tracing application logic across services, repositories and SQL Server databases.",
      "Analyzed database inconsistencies with SQL queries and validated application changes through debugging, code reviews and automated testing.",
    ],
  },
  {
    role: "Produce Supervisor",
    org: "Farm Boy",
    logo: "farmboy.png",
    short: "FB",
    when: "Jul 2024 – Aug 2026",
    points: [
      "Kept a high-volume department running efficiently for 100+ customers daily by coordinating team workflows and task priorities.",
      "Reduced inventory discrepancies through stock tracking and structured documentation.",
      "Improved team productivity by finding and resolving workflow bottlenecks under time pressure.",
      "Took ownership of responsibilities comparable to project-level task coordination.",
    ],
  },
  {
    role: "Cashier",
    org: "Loblaw Companies Limited",
    logo: "loblaw.png",
    short: "LCL",
    when: "Jul 2022 – Aug 2023",
    points: [
      "Processed cash, cheque and card transactions accurately and efficiently.",
      "Helped up to 150 customers a day have a great shopping experience.",
      "Kept checkout areas clean and organized, and supported sales associates with returns and lane organization.",
    ],
  },
  {
    role: "Junior Web Developer Intern",
    org: "NorthP&D",
    logo: "northpd.png",
    short: "N&D",
    when: "Feb 2022 – Jun 2022",
    points: [
      "Reduced runtime integration errors by building and debugging full-stack apps that connect React frontends to RESTful backend APIs.",
      "Built 10+ structured CRUD API endpoints using a modular REST architecture.",
      "Resolved frontend-backend data flow inconsistencies across multiple system components.",
      "Sped up feature delivery in an agile workflow with Git-based version control.",
      "Structured API routing and service-layer logic to handle multi-user requests.",
    ],
  },
];
const SKILLS = [
  ["Languages", ["Java", "C", "Python", "JavaScript", "SQL"]],
  ["Frontend", ["React", "HTML", "CSS", "Tailwind CSS"]],
  ["Backend", ["Node.js", "Express.js", "Spring Boot", "Java Servlets", "REST APIs"]],
  ["Databases", ["SQL", "Oracle SQL", "Relational Databases", "ER/EER Modelling", "Schema Design"]],
  ["Hardware", ["FPGA", "Verilog", "VHDL", "Embedded Systems", "Systems Design"]],
  ["Tools", ["Git", "GitHub", "VS Code", "AWS", "Heroku", "Firebase"]],
  ["Concepts", ["OOP", "Microservices", "Software Architecture", "Data Structures", "Algorithms", "Operating Systems"]],
];
const PROJECTS = [
  {
    title: "Full-Stack Online Banking System",
    when: "Jan – Apr 2026",
    text: "A multi-role banking application for customers, managers and administrators, with authentication, transfer and loan requests, approval workflows, REST endpoints and relational database logic.",
    tags: ["Java", "Servlets", "SQL", "REST APIs", "Microservices"],
    url: "https://github.com/Basmulla/online-banking-system/",
    label: "View repository",
  },
  {
    title: "E-Commerce Relational Database System",
    when: "Sep – Dec 2025",
    text: "A database design project modelling an e-commerce platform with ER/EER diagrams, normalized relational schemas and SQL queries for customers, products and orders.",
    tags: ["SQL", "Oracle SQL", "ER/EER", "Schema Design"],
    url: "https://github.com/Basmulla/SQL-database/",
    label: "View repository",
  },
  {
    title: "ALU Design and FPGA Implementation",
    when: "Nov – Dec 2024",
    text: "An arithmetic logic unit designed and implemented on an FPGA.",
    tags: ["FPGA", "Computer Architecture"],
  },
  {
    title: "Book Directory API + Client Website",
    when: "Apr – Jun 2022",
    text: "A React client connected to a backend API where users can view, update and delete book records, practising CRUD operations and frontend/backend integration.",
    tags: ["React", "Node.js", "REST APIs", "JavaScript", "CSS"],
    url: "https://basmulla.github.io/book-directory-client/",
    label: "View project",
  },
  {
    title: "Personal Portfolio Website",
    when: "Mar 2022 – present",
    text: "This site: a React portfolio with a Firebase-connected contact form, deployed on GitHub Pages.",
    tags: ["React", "CSS", "JavaScript", "Firebase", "GitHub"],
    url: "https://github.com/Basmulla/Website",
    label: "View repository",
  },
  {
    title: "Calculator App",
    when: "Earlier project",
    text: "A calculator built with HTML, CSS and JavaScript that supports common arithmetic operations.",
    tags: ["JavaScript", "CSS"],
    url: "https://basmulla.github.io/calculate-app/",
    label: "View app",
  },
  {
    title: "Todo List App",
    when: "Earlier project",
    text: "A task app where users can add, complete and delete tasks, practising interactive UI behaviour.",
    tags: ["React", "JavaScript"],
    url: "https://basmulla.github.io/todo-list/",
    label: "View app",
  },
];
const CONTACT = {
  email: "basmulla1087@gmail.com",
  phone: "647-648-5717",
  github: "https://github.com/Basmulla",
  linkedin: "https://www.linkedin.com/in/basmulla-atekulla",
};
/* ========================================================== */

function Logo({ file, short }) {
  const [failed, setFailed] = useState(false);
  if (!file || failed) return <span className="logo mono" aria-hidden="true">{short}</span>;
  return (
    <img
      className="logo"
      src={process.env.PUBLIC_URL + "/images/logos/" + file}
      alt=""
      onError={() => setFailed(true)}
    />
  );
}

const ALL_TAGS = [...new Set(PROJECTS.flatMap((p) => p.tags))];

function App() {
  const [active, setActive] = useState("home");
  const [role, setRole] = useState("");
  const [filter, setFilter] = useState(null);
  const [status, setStatus] = useState("idle");
  const [theme, setTheme] = useState(() => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch (e) { /* storage unavailable */ }
    if (saved) return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const bar = useRef(null);
  const tl = useRef(null);
  const hero = useRef(null);

  /* theme */
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (e) { /* ignore */ }
  }, [theme]);

  /* typewriter */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRole(ROLES[0]);
      return undefined;
    }
    let i = 0, j = 0, del = false, timer;
    const tick = () => {
      const w = ROLES[i];
      setRole(w.slice(0, j));
      if (!del && j === w.length) { del = true; timer = setTimeout(tick, 1600); return; }
      if (del && j === 0) { del = false; i = (i + 1) % ROLES.length; }
      j += del ? -1 : 1;
      timer = setTimeout(tick, del ? 30 : 60);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  /* scroll reactions: progress bar, active section, timeline fill */
  useEffect(() => {
    let current = "home";
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
      let cur = SECTIONS[0][0];
      SECTIONS.forEach(([id]) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) cur = id;
      });
      if (cur !== current) { current = cur; setActive(cur); }
      if (tl.current) {
        const r = tl.current.getBoundingClientRect();
        const fill = Math.max(0, Math.min(r.height, window.innerHeight * 0.6 - r.top));
        tl.current.style.setProperty("--fill", fill + "px");
        tl.current.querySelectorAll(".job").forEach((j) => {
          j.classList.toggle("seen", j.getBoundingClientRect().top < window.innerHeight * 0.6);
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* keep old links like #/Home, #/Skills working */
  useEffect(() => {
    const route = () => {
      const m = window.location.hash.replace(/^#\/?/, "").toLowerCase();
      const id = SECTIONS.find(([s]) => s === m) ? m : null;
      if (id) {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView();
      }
    };
    window.addEventListener("hashchange", route);
    route();
    return () => window.removeEventListener("hashchange", route);
  }, []);

  const onHeroMove = (e) => {
    const r = hero.current.getBoundingClientRect();
    hero.current.style.setProperty("--mx", e.clientX - r.left + "px");
    hero.current.style.setProperty("--my", e.clientY - r.top + "px");
  };

  const submit = async (e) => {
    e.preventDefault();
    const f = e.target;
    setStatus("sending");
    try {
      await firestore.collection("contactMessages").add({
        fullName: f.fullName.value,
        emailAddress: f.emailAddress.value,
        subject: f.subject.value,
        message: f.message.value,
        createdAt: new Date(),
      });
      f.reset();
      setStatus("sent");
    } catch (err) {
      console.error("Error sending message:", err);
      setStatus("error");
    }
  };

  const shown = PROJECTS.filter((p) => !filter || p.tags.includes(filter));

  return (
    <div className="app">
      <div id="bar" ref={bar} />
      <header>
        <div className="wrap">
          <nav>
            <a className="brand" href="#home"><span className="mark" aria-hidden="true">BA</span>{NAME.split(" ")[0]}</a>
            {SECTIONS.map(([id, label]) => (
              <a key={id} href={"#" + id} className={"l" + (active === id ? " on" : "")}>{label}</a>
            ))}
            <button
              id="theme"
              type="button"
              aria-label="Toggle dark mode"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >◐</button>
          </nav>
        </div>
      </header>

      <div id="dots" aria-hidden="true">
        {SECTIONS.map(([id]) => (
          <a key={id} href={"#" + id} tabIndex="-1" className={active === id ? "on" : ""}><span className="sr-only">{id}</span></a>
        ))}
      </div>

      <main>
        <section id="home" ref={hero} onPointerMove={onHeroMove}>
          <div className="wrap">
            <p className="hello">Hi, I’m</p>
            <h1 aria-label={NAME}>
              {NAME.split(" ").map((w) => (
                <span key={w} className="word" aria-hidden="true">
                  {[...w].map((ch, i) => <span key={i} className="ch">{ch}</span>)}
                </span>
              ))}
            </h1>
            <p className="role"><b>{role}</b></p>
            <div className="cta">
              <a className="btn p" href="#projects">See my work</a>
              <a className="btn" href="#contact">Get in touch</a>
            </div>
          </div>
        </section>

        <section id="about">
          <div className="wrap">
            <h2>About</h2>
            <div className="about">
              <div className="about-text">
                <div className="profile">
                  <img className="avatar" src={process.env.PUBLIC_URL + "/images/profile-photo.jpeg"} alt={NAME} />
                  <div>
                    <strong>{NAME}</strong>
                    <span>Computer Engineering student</span>
                    <span>Toronto, Ontario</span>
                  </div>
                </div>
                {BIO.map((p, i) => <p key={i}>{p}</p>)}
              </div>
              <div className="facts">
                {FACTS.map(([k, v]) => (
                  <div className="fact" key={k}><small>{k}</small><strong>{v}</strong></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="experience">
          <div className="wrap">
            <h2>Experience</h2>
            <div className="tl" ref={tl}>
              <i />
              {EXPERIENCE.map((j) => (
                <div className="job" key={j.role + j.org}>
                  <div className="job-head">
                    <Logo file={j.logo} short={j.short} />
                    <div>
                      <h3>{j.role}</h3>
                      <div className="when"><strong>{j.org}</strong> · {j.when}</div>
                    </div>
                  </div>
                  <ul>{j.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="wrap">
            <h2>Skills</h2>
            <div className="grid">
              {SKILLS.map(([title, items]) => (
                <div className="card" key={title}>
                  <h3>{title}</h3>
                  <div className="tags">{items.map((t) => <span key={t}>{t}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="wrap">
            <h2>Projects</h2>
            <div className="chips" role="group" aria-label="Filter projects by skill">
              {[null, ...ALL_TAGS].map((t) => (
                <button
                  key={t || "all"}
                  type="button"
                  className="chip"
                  aria-pressed={filter === t}
                  onClick={() => setFilter(t)}
                >{t || "All"}</button>
              ))}
            </div>
            <div className="grid">
              {shown.map((p) => (
                <article className="card" key={p.title}>
                  <h3>{p.title}</h3>
                  <div className="when">{p.when}</div>
                  <p>{p.text}</p>
                  <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  {p.url && <a href={p.url} target="_blank" rel="noreferrer">{p.label}</a>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="wrap">
            <h2>Contact</h2>
            <a className="mail" href={"mailto:" + CONTACT.email}>{CONTACT.email}</a>
            <div className="contact">
              <div className="links">
                <a className="btn" href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="btn" href={CONTACT.github} target="_blank" rel="noreferrer">GitHub</a>
                <a className="btn" href={"tel:" + CONTACT.phone.replace(/-/g, "")}>{CONTACT.phone}</a>
              </div>
              <form name="contact" onSubmit={submit}>
                <label>Full name<input name="fullName" type="text" required /></label>
                <label>Email address<input name="emailAddress" type="email" required /></label>
                <label>Subject<input name="subject" type="text" required /></label>
                <label>Message<textarea name="message" rows="5" required /></label>
                <button className="btn p" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
                <p className="note" role="status">
                  {status === "sent" && "Thanks for reaching out. Your message was sent."}
                  {status === "error" && "Your message didn’t send. Please try again or email me directly."}
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">© {new Date().getFullYear()} {NAME} · Updated December 2026</div>
      </footer>
    </div>
  );
}

export default App;