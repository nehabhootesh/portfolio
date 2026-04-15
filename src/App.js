import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function App() {
  const [dark] = useState(true);

  return (
    <div className={dark ? "dark bg-[#0b0f19]" : "bg-white"}>
      <div className="min-h-screen text-gray-900 dark:text-gray-200 transition-colors duration-300">

        <CursorGlow />

        {/* NAVBAR */}
        <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-6">
          <h1 className="text-lg font-semibold tracking-wide">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Neha B
            </span>
          </h1>
        </nav>

        {/* HERO */}
        <section className="max-w-4xl mx-auto px-6 py-24">

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-semibold leading-tight"
          >
            Hi, I'm{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Neha B
            </span>
          </motion.h1>

          <p className="mt-6 text-lg text-gray-400 max-w-xl">
            Backend Engineer with{" "}
            <span className="text-white font-medium">1.8+ years experience</span>{" "}
            building scalable systems using{" "}
            <span className="text-white font-medium">Go, AWS, and distributed architecture</span>.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-white text-black rounded-lg font-medium hover:scale-105 transition"
            >
              View Work
            </a>

            <a
              href="#contact"
              className="px-6 py-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition"
            >
              Contact
            </a>
          </div>

        </section>

        {/* EXPERIENCE */}
        <Section title="Experience">

          <Card title="N-Able India" subtitle="Associate Software Engineer | Aug 2025 – Present">
            <ul className="space-y-2 text-sm text-gray-400">
              <li>🚀 Built high-throughput search API using Go & OpenSearch</li>
              <li>⚡ Migrated Lambda → ECS, improving latency and scalability</li>
              <li>🔧 Optimized performance using connection pooling</li>
              <li>🧠 Implemented API Gateway validation to reduce invalid traffic</li>
              <li>📊 Designed structured logging and error classification</li>
            </ul>
          </Card>

          <Card title="Dish Network Technologies" subtitle="Engineer | Jun 2024 – Aug 2025">
            <ul className="space-y-2 text-sm text-gray-400">
              <li>⚙️ Automated 5G ORAN operations reducing manual effort</li>
              <li>🐍 Built Python tools for troubleshooting and monitoring</li>
              <li>📈 Developed KPI dashboards for system performance</li>
            </ul>
          </Card>

          <Card title="Dish Network Technologies" subtitle="Intern | Feb 2024 – May 2024">
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📡 Worked on 5G ORAN troubleshooting</li>
              <li>☁️ Gained exposure to AWS and Kubernetes</li>
            </ul>
          </Card>

        </Section>

        {/* PROJECTS */}
        <Section title="Projects" id="projects">

          <Card title="Search API Platform">
            <TechStack items={["Go", "OpenSearch", "AWS ECS", "API Gateway", "NLB"]} />
            <p className="text-gray-400 text-sm mt-3">
              Designed scalable backend system handling high request volume with optimized latency,
              request validation at gateway layer, and fault-tolerant error handling.
            </p>
          </Card>

          <Card title="BlockSafe Infotainment">
            <TechStack items={["React", "Solidity", "MongoDB"]} />
            <p className="text-gray-400 text-sm mt-3">
              Built blockchain-based ride-sharing platform ensuring secure and transparent transactions.
            </p>
          </Card>

          <Card title="IoT Asthma Detection System">
            <TechStack items={["Python", "IoT", "Firebase"]} />
            <p className="text-gray-400 text-sm mt-3">
              Developed real-time respiratory monitoring system with classification algorithms for asthma severity detection.
            </p>
          </Card>

        </Section>

        {/* SKILLS */}
        <Section title="Skills">

          <div className="grid md:grid-cols-2 gap-6">
            <SkillBlock title="Languages" items={["Go", "C++", "Python"]} />
            <SkillBlock title="Backend" items={["REST APIs", "Echo", "OpenSearch"]} />
            <SkillBlock title="Cloud" items={["AWS ECS", "API Gateway", "NLB", "EC2", "S3"]} />
            <SkillBlock title="Core" items={["DSA", "System Design", "Networking"]} />
          </div>

        </Section>

        {/* EDUCATION */}
        <Section title="Education">

          <div className="border border-gray-800 rounded-xl p-6 flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Siddaganga Institute of Technology</h3>
              <p className="text-sm text-gray-400">B.E. Electronics & Communication</p>
              <p className="text-sm text-gray-500">2020 – 2024</p>
            </div>

            <div className="text-right">
              <p className="text-xl font-semibold text-white">9.73 CGPA</p>
            </div>
          </div>

        </Section>

        {/* CONTACT */}
        <section id="contact" className="max-w-4xl mx-auto px-6 py-24 text-center">

          <h2 className="text-2xl font-semibold mb-4">
            Let's build something impactful
          </h2>

          <p className="text-gray-400 mb-8">
            Open to backend engineering roles and challenging system design problems.
          </p>

          <div className="flex justify-center gap-4">

            <a
              href="mailto:nehabhootesh26@gmail.com"
              className="px-6 py-3 bg-white text-black rounded-lg font-medium hover:scale-105 transition"
            >
              Email Me
            </a>

            <a
              href="https://github.com/nehabhootesh"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 border border-gray-600 rounded-lg hover:bg-gray-800 transition"
            >
              GitHub
            </a>

          </div>

        </section>

        {/* FOOTER */}
        <footer className="text-center text-sm text-gray-500 pb-10">
          © 2026 Neha B
        </footer>

      </div>
    </div>
  );
}

/* COMPONENTS */

function Section({ title, children, id }) {
  return (
    <section id={id} className="max-w-4xl mx-auto px-6 py-16">
      <h2 className="text-sm uppercase tracking-widest text-gray-400 mb-6">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Card({ title, subtitle, children }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="border border-gray-800 p-5 rounded-lg mb-4 hover:border-gray-600 transition"
    >
      <h3 className="text-lg font-semibold">{title}</h3>
      {subtitle && <p className="text-sm text-gray-500 mb-2">{subtitle}</p>}
      {children}
    </motion.div>
  );
}

function SkillBlock({ title, items }) {
  return (
    <div>
      <h3 className="text-sm text-gray-400 mb-2">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map(i => (
          <span key={i} className="px-3 py-1 text-sm border border-gray-700 rounded-md">
            {i}
          </span>
        ))}
      </div>
    </div>
  );
}

function TechStack({ items }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map(i => (
        <span key={i} className="px-2 py-1 text-xs border border-gray-700 rounded">
          {i}
        </span>
      ))}
    </div>
  );
}

/* CURSOR GLOW */

function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0">
      <div
        className="absolute w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"
        style={{
          transform: `translate(${pos.x - 150}px, ${pos.y - 150}px)`
        }}
      />
    </div>
  );
}