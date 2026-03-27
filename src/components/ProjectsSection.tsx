import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Stack Game",
    desc: "A fun stacking game built with vanilla JavaScript and HTML5 Canvas.",
    tag: "Game",
    link: "https://github.com/Tunahan-labs",
  },
  {
    title: "Image Editor",
    desc: "Browser-based image editor with filters, crop, and adjustments.",
    tag: "Tool",
    link: "https://github.com/Tunahan-labs",
  },
  {
    title: "Maze Game",
    desc: "Navigate through a procedurally generated maze with keyboard controls.",
    tag: "Game",
    link: "https://github.com/Tunahan-labs",
  },
  {
    title: "Pong Game",
    desc: "Classic Pong arcade game recreated in JavaScript.",
    tag: "Game",
    link: "https://github.com/Tunahan-labs",
  },
  {
    title: "To-Do List",
    desc: "A clean task manager with local storage persistence.",
    tag: "App",
    link: "https://github.com/Tunahan-labs",
  },
  {
    title: "Calculator",
    desc: "Functional calculator with keyboard support and history.",
    tag: "Tool",
    link: "https://github.com/Tunahan-labs",
  },
  {
    title: "Notes App",
    desc: "Markdown-powered notes app with categories and search.",
    tag: "App",
    link: "https://github.com/Tunahan-labs",
  },
  {
    title: "Tic-Tac-Toe",
    desc: "Two-player Tic-Tac-Toe with win detection and score tracking.",
    tag: "Game",
    link: "https://github.com/Tunahan-labs",
  },
  {
    title: "Hangman Game",
    desc: "Word guessing game with animated hangman drawing.",
    tag: "Game",
    link: "https://github.com/Tunahan-labs",
  },
];

const tagColor: Record<string, string> = {
  Game: "bg-primary/10 text-primary border-primary/20",
  Tool: "bg-[hsl(260_80%_60%/0.1)] text-[hsl(260_80%_60%)] border-[hsl(260_80%_60%/0.2)]",
  App: "bg-[hsl(160_60%_45%/0.1)] text-[hsl(160_60%_45%)] border-[hsl(160_60%_45%/0.2)]",
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-primary mb-2">{"// PROJECTS"}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
            Things I've built
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="glass glow-border rounded-xl p-6 group hover:border-primary/40 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full border ${tagColor[p.tag]}`}>
                  {p.tag}
                </span>
                <ExternalLink size={14} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <h3 className="text-foreground font-semibold mb-2 group-hover:text-primary transition-colors">
                {p.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
