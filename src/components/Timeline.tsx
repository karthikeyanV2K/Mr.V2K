import { motion } from 'framer-motion';
import { FileCheck, Rocket, Shield, Database, Terminal, Network, Cpu, Bot, Lock, Wrench, KeyRound } from 'lucide-react';

interface Milestone {
  date: string;
  title: string;
  detail: string;
  icon: typeof FileCheck;
}

const milestones: Milestone[] = [
  {
    date: "Dec 2024",
    title: "Zero Trace Link — patent filed",
    detail: "Indian patent application filed for \"Zero Trace Link – The Stealther\" (published Jan 2025).",
    icon: FileCheck
  },
  {
    date: "Oct 2025",
    title: "AFOT-IDE v1.0.0 shipped",
    detail: "Terminal-based IDE released for Windows and Linux; early exploration of TUI-first developer tooling.",
    icon: Terminal
  },
  {
    date: "Apr 2026",
    title: "ZTL-Max in development",
    detail: "Red-team toolkit research: EDR-evasion techniques including PPID spoofing, ETW patching, indirect syscalls.",
    icon: Shield
  },
  {
    date: "Aug–Oct 2026",
    title: "ThreadTrace releases",
    detail: "Local-first human/agent debugging canvas; five releases through v1.0.4 across Windows, Linux and macOS.",
    icon: Database
  },
  {
    date: "Sep 2026",
    title: "OverDrive-DB v2.4.5",
    detail: "Embedded multi-model database with six storage engines; SDKs distributed on npm and PyPI.",
    icon: Database
  },
  {
    date: "Jul–Aug 2026",
    title: "Agent engineering experiments",
    detail: "Discovery Mode v3 (hypothesis-based reasoning) and AGY CLI Skill (multi-agent engineering workflow).",
    icon: Bot
  },
  {
    date: "Nov 2026",
    title: "AFOT Agent & tunnel bridge",
    detail: "Multi-provider AI coding agent extending Gemini CLI; self-hosted HTTP/WebSocket tunnel bridge shipped.",
    icon: Network
  },
  {
    date: "Nov 2026",
    title: "FUPI prototype",
    detail: "Offline vault payment infrastructure experiment: kiosk + vault with Chaumian blind signatures.",
    icon: Wrench
  },
  {
    date: "Dec 2026",
    title: "df_lite & DELTAKEEP",
    detail: "From-scratch transformer training (df_lite) and a memory-efficient hybrid retention model (DELTAKEEP).",
    icon: Cpu
  },
  {
    date: "Dec 2026",
    title: "Zero-Channel released",
    detail: "P2P encrypted messaging platform published on the Microsoft Store.",
    icon: Lock
  },
  {
    date: "Dec 2026",
    title: "ZTL pivots to open source",
    detail: "After the SaaS red-team venture wound down, the ZTL stack (rust-zlt, ZTL-Max, Ztl-ai) released publicly as open-source pentest tooling, alongside Kaval and Trace-File_GPS.",
    icon: KeyRound
  },
  {
    date: "Dec 2026 — ongoing",
    title: "MONAD capsule kernel research",
    detail: "Private research into a capsule-based kernel architecture. Confidential — demo available on request.",
    icon: Rocket
  }
];

const Timeline = () => {
  return (
    <section id="timeline" className="bg-white dark:bg-gray-900">
      <div className="container-section">
        <h2 className="section-title text-center mx-auto after:left-1/4">Engineering Timeline</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-16">
          2024–2026, based on filing dates, releases and commit history. Selected milestones, not a proportional time axis.
        </p>

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-300 via-accent-300 to-primary-300 dark:from-primary-800 dark:via-accent-800 dark:to-primary-800 md:-translate-x-1/2" />

          {milestones.map((m, index) => {
            const Icon = m.icon;
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className={`relative flex items-start md:items-center mb-10 md:mb-12 pl-16 md:pl-0 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="absolute left-5 md:left-1/2 top-0 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center shadow-md ring-4 ring-white dark:ring-gray-900">
                  <Icon className="h-5 w-5 text-white" />
                </div>

                <div className={`w-full md:w-[calc(50%-2.5rem)] ${isLeft ? 'md:text-right md:pr-2' : 'md:pl-2'}`}>
                  <div className="card border border-gray-200 dark:border-gray-700">
                    <span className="inline-block text-xs font-semibold tracking-wide text-primary-600 dark:text-primary-400 mb-2">
                      {m.date}
                    </span>
                    <h3 className="text-lg font-semibold mb-1">{m.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{m.detail}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
