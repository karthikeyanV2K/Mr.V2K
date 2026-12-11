import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, LucideIcon, Database, Lock, Cpu, TerminalSquare, Network, Bot, Workflow, Wallet, FileSearch } from 'lucide-react';

interface Project {
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  category: 'infra' | 'ml' | 'security' | 'tools' | 'agents' | 'exploratory';
  icon: LucideIcon;
  liveLink?: string;
  githubLink?: string;
  /** Local image import, added once a real screenshot is supplied. */
  proofImage?: string;
}

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects: Project[] = [
    {
      title: "Zero-Channel",
      subtitle: "Peer-to-peer encrypted communication",
      description: "Local-first P2P messaging platform with Ed25519 identities instead of centralized accounts, encrypted direct/mesh messaging, voice calls, native screen sharing, and burn-on-read file sharing. Published on the Microsoft Store.",
      stack: ["Rust", "Ed25519", "WebRTC", "Docker"],
      category: "infra",
      icon: Lock,
      liveLink: "https://zero-channel.afot.in"
    },
    {
      title: "OverDrive-DB",
      subtitle: "Embedded multi-model database",
      description: "Embedded document database with SQL-style access and six engines (disk, memory, vector, time-series, graph, streaming), transactions, password-based encryption, and multi-language SDKs.",
      stack: ["Rust", "SQL", "Multi-language SDKs", "CI/CD"],
      category: "infra",
      icon: Database,
      githubLink: "https://github.com/ALL-FOR-ONE-TECH/OverDrive-DB_IncodeSDK"
    },
    {
      title: "ThreadTrace",
      subtitle: "Spatial code investigation workspace",
      description: "Local-first human/agent debugging canvas connecting bug timelines, root causes, code, and Git evidence. Reported 18–35MB RAM and sub-250ms startup across five releases.",
      stack: ["Rust", "Tauri", "React", "SQLite"],
      category: "tools",
      icon: Workflow,
      githubLink: "https://github.com/ALL-FOR-ONE-TECH/ThreadTrace"
    },
    {
      title: "df_lite",
      subtitle: "From-scratch language model research",
      description: "Trained 43.7M- and 125.9M-parameter decoder-only Transformers on a matched 1.47B-token budget (RMSNorm, RoPE, SwiGLU, tied embeddings). Preregistered ablations investigating induction heads and repetitive generation.",
      stack: ["Python", "PyTorch", "CUDA", "Distributed training"],
      category: "ml",
      icon: Cpu,
      githubLink: "https://github.com/karthikeyanV2K/df_lite"
    },
    {
      title: "DELTAKEEP",
      subtitle: "Memory-efficient hybrid language model",
      description: "96.1M-parameter hybrid model combining gated delta-rule retention with local attention and fixed-size inference state. Demonstrated 1M-token streaming at 0.72GB peak memory on a 6GB GPU.",
      stack: ["PyTorch", "CUDA", "LoRA", "Sliding-window attention"],
      category: "ml",
      icon: Cpu,
      githubLink: "https://github.com/karthikeyanV2K/deltakeep"
    },
    {
      title: "Zero Trust Link (ZTL)",
      subtitle: "Red-team / penetration-testing toolkit",
      description: "Built as a commercial SaaS red-team product (rust-zlt core engine, ZTL-Max, Ztl-ai) implementing EDR-evasion research. After the SaaS venture wound down, released publicly as open-source pentest tooling.",
      stack: ["Rust", "C", "Assembly", "OS internals"],
      category: "security",
      icon: Network,
      githubLink: "https://github.com/ALL-FOR-ONE-TECH/ZTL-Max"
    },
    {
      title: "Tunnel Bridge",
      subtitle: "Self-hosted connectivity layer",
      description: "Self-hosted HTTP/WebSocket tunnel bridge, Docker-deployed, with LAN connectivity — gives Zero-Channel users a way to run without depending on a managed relay.",
      stack: ["Rust", "Docker", "HTTP/WebSocket"],
      category: "infra",
      icon: Network,
      githubLink: "https://github.com/ALL-FOR-ONE-TECH/Zc-alt-Tunnel-bridge"
    },
    {
      title: "AFOT-IDE",
      subtitle: "Terminal-based IDE",
      description: "Full terminal-based IDE with editor, file tree, and integrated run/debug — an early exploration of TUI-first developer tooling. Its terminal-UI architecture carried forward into later Rust TUI tooling.",
      stack: ["Rust", "Terminal UI", "Cross-platform packaging"],
      category: "tools",
      icon: TerminalSquare,
      githubLink: "https://github.com/ALL-FOR-ONE-TECH/AFOT_IDE"
    },
    {
      title: "AFOT Agent",
      subtitle: "Multi-provider AI coding agent",
      description: "Extended Google's Apache-2.0 Gemini CLI with a custom OpenAI-compatible provider engine, local-model support, swarm orchestration, and interactive model selection. Upstream attribution documented.",
      stack: ["TypeScript", "Node.js", "React Ink", "MCP"],
      category: "agents",
      icon: Bot,
      githubLink: "https://github.com/karthikeyanV2K/Afot-agent"
    },
    {
      title: "Discovery Mode v3",
      subtitle: "Hypothesis-based reasoning protocol",
      description: "Five-phase reasoning protocol with multiple candidate hypotheses, a conventional baseline, adversarial challenge, and confidence/constraint checks; adapted for Gemini, Claude Code, Codex, Cursor and other agents.",
      stack: ["JavaScript", "Portable agent instructions"],
      category: "agents",
      icon: Workflow,
      githubLink: "https://github.com/karthikeyanV2K/Discovery-Mode"
    },
    {
      title: "AGY CLI Skill",
      subtitle: "EAF engineering agent framework",
      description: "Multi-agent engineering workflow with repository discovery, assumption and decision ledgers, seven sequential stages, ten gate checks, and adversarial review. Standalone CLI with dry-run support.",
      stack: ["TypeScript", "Antigravity", "Agent skills"],
      category: "agents",
      icon: Workflow,
      githubLink: "https://github.com/karthikeyanV2K/agy-cli-skill"
    },
    {
      title: "Kaval",
      subtitle: "Rust agent runtime",
      description: "Typed engine/UI event interface, concurrent tool scheduling, approval queues, a swarm view, and a mock-provider harness for agent runtimes.",
      stack: ["Rust", "Ratatui", "MCP", "OS sandbox"],
      category: "agents",
      icon: TerminalSquare,
      githubLink: "https://github.com/karthikeyanV2K/Kaval"
    },
    {
      title: "FUPI",
      subtitle: "Offline vault payment infrastructure",
      description: "Prototype wallet and kiosk software with signed bearer tokens, reserve reconciliation, a settlement ledger, and pinned-TLS end-to-end tests. Documents capped offline spending and deferred settlement risk.",
      stack: ["Go", "Rust", "Chaumian blind signatures"],
      category: "exploratory",
      icon: Wallet,
      githubLink: "https://github.com/karthikeyanV2K/fupi"
    },
    {
      title: "Trace-File_GPS",
      subtitle: "File-transfer provenance experiment",
      description: "Demonstrator for chained application-hop receipts, offline verification, and injected-fault detection/resend. Distinguishes delivery evidence from unsigned relay identity and actual router paths.",
      stack: ["Python", "SHA-256", "RFC 3161"],
      category: "exploratory",
      icon: FileSearch,
      githubLink: "https://github.com/karthikeyanV2K/Trace-File_GPS"
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'infra', label: 'Infrastructure' },
    { id: 'ml', label: 'ML Research' },
    { id: 'security', label: 'Security' },
    { id: 'agents', label: 'Agent Engineering' },
    { id: 'tools', label: 'Developer Tools' },
    { id: 'exploratory', label: 'Exploratory' }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="bg-gray-50 dark:bg-gray-800">
      <div className="container-section">
        <h2 className="section-title text-center mx-auto after:left-1/4">My Projects</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-10">
          Infrastructure, ML systems research, security, and agent tooling — shipped, trained, or released as open source.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === filter.id
                  ? 'bg-primary-500 text-white shadow-md'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
                className="card overflow-hidden group transition-all duration-300 hover:transform hover:-translate-y-2 flex flex-col"
              >
                <div className="h-28 flex items-center justify-center bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900/30 dark:to-accent-900/30 overflow-hidden">
                  {project.proofImage ? (
                    <img src={project.proofImage} alt={`${project.title} screenshot`} className="w-full h-full object-cover" />
                  ) : (
                    <Icon className="h-12 w-12 text-primary-600 dark:text-primary-400" />
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                  <p className="text-sm font-medium text-primary-600 dark:text-primary-400 mb-3">{project.subtitle}</p>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 flex-1">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.stack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 text-xs font-medium rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-4 mt-auto">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-gray-800 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4 mr-1" />
                        <span>Visit</span>
                      </a>
                    )}
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-gray-800 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                      >
                        <Github className="w-4 h-4 mr-1" />
                        <span>Source</span>
                      </a>
                    )}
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

export default Projects;
