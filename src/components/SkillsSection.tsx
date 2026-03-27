import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Coding",
    skills: ["JavaScript", "TypeScript", "Python", "HTML", "CSS", "Bootstrap", "React", "Node.js", "Express", "REST API", "Scratch"],
  },
  {
    title: "IT & Infra",
    skills: ["Troubleshooting", "Hardware Repair", "Networking", "Windows Server", "Linux", "Server Management"],
  },
  {
    title: "Tools & Design",
    skills: ["Git", "VS Code", "Adobe Creative Cloud", "CMS Tools", "Figma", "UX Design"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-primary mb-2">{"// SKILLS"}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
            What I work with
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.15, duration: 0.5 }}
              className="glass glow-border rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold text-foreground mb-4">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
