import { motion } from "framer-motion";

const experiences = [
  {
    company: "Keeada",
    role: "Fullstack Developer",
    period: "Mar 2026 – Present",
    bullets: [
      "Working on TrustBee — an AI-driven recruitment & HR platform",
      "Focus on frontend development and UX design",
      "Collaborating on building a modern, data-driven recruitment tool",
    ],
  },
  {
    company: "NTI Gymnasiet Sollentuna",
    role: "IT Technician",
    period: "Mar – May 2025",
    bullets: [
      "Updated, cleaned, and optimized laptops for exams",
      "Managed servers running Linux environments",
      "Tested and repaired hardware — cameras, switches, cables, and laptops",
      "Salvaged parts from broken devices to upgrade other computers",
    ],
  },
  {
    company: "Vittra Telefonplan",
    role: "IT Technician",
    period: "Jan 2025",
    bullets: [
      "Taught elementary students programming fundamentals using Scratch",
      "Guided students through visual coding concepts and problem-solving",
      "Made programming fun and accessible for young learners",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-primary mb-2">{"// EXPERIENCE"}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
            Where I've worked
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.5 }}
                className="relative pl-12 md:pl-16"
              >
                {/* Dot */}
                <div className="absolute left-2.5 md:left-4.5 top-2 w-3 h-3 rounded-full bg-primary glow-border" />

                <div className="glass glow-border rounded-xl p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{exp.role}</h3>
                      <p className="text-sm text-primary">{exp.company}</p>
                    </div>
                    <span className="text-xs text-muted-foreground font-mono mt-1 md:mt-0">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {exp.bullets.map((b, bi) => (
                      <li key={bi} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1.5 text-[6px]">●</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
