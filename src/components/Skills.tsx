import { Code, Cpu, Network, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Systems & Languages",
      icon: <Code className="h-6 w-6" />,
      skills: ["Rust", "Python", "TypeScript", "JavaScript", "C", "SQL", "Linux", "Windows"]
    },
    {
      title: "Model Research",
      icon: <Cpu className="h-6 w-6" />,
      skills: ["PyTorch", "CUDA", "Distributed training", "Transformers", "Retention", "LoRA", "Ablations"]
    },
    {
      title: "Platforms & Networking",
      icon: <Network className="h-6 w-6" />,
      skills: ["Node.js", "SQLite", "Docker", "Git", "GitHub Actions", "AWS", "HTTP/WebSocket"]
    },
    {
      title: "Developer Tools",
      icon: <Wrench className="h-6 w-6" />,
      skills: ["Tauri", "React", "Terminal UIs", "Cross-platform packaging", "MCP"]
    }
  ];

  return (
    <section id="skills" className="bg-gray-50 dark:bg-gray-800">
      <div className="container-section">
        <h2 className="section-title text-center mx-auto after:left-1/4">Skills & Expertise</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-16">
          Tools and languages used across infrastructure, ML systems research, and developer tooling work.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="card hover:shadow-lg transition-all"
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-full mr-4 text-primary-500">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-semibold">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1.5 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 text-sm font-medium rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
