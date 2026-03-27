import { motion } from "framer-motion";
import { MapPin, GraduationCap, Briefcase } from "lucide-react";

const infoCards = [
  { icon: MapPin, label: "Location", value: "Norsborg, Stockholm" },
  { icon: GraduationCap, label: "Education", value: "NTI Gymnasiet — TE4 (Software Design)" },
  { icon: Briefcase, label: "Current Role", value: "Fullstack Developer @ Keeada" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-primary mb-2">{"// ABOUT ME"}</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
            Who am I?
          </h2>

          <p className="text-muted-foreground leading-relaxed max-w-2xl mb-8">
            Driven IT technician & Fullstack Developer based in Stockholm, Sweden. I solve
            complex problems and deliver global support without stress. Experienced in
            troubleshooting, networking, servers, and Windows environments. Currently working
            as a Fullstack Developer at Keeada while studying Software Design (TE4) at NTI Gymnasiet.
          </p>

          <p className="text-muted-foreground leading-relaxed max-w-2xl mb-8">
            My journey started with a deep curiosity for how technology works — from building
            and repairing computers to diving into programming. Over the years I've developed
            a broad skill set spanning frontend and backend development, IT infrastructure, 
            and creative design. I thrive in fast-paced environments where I can learn, build, 
            and ship real products.
          </p>

          <p className="text-muted-foreground leading-relaxed max-w-2xl mb-12">
            My name is Tunahan Kursun, I'm 20 years old, born on January 5th. Outside of work
            and studies, I love tinkering with old and broken electronics — taking things apart, 
            figuring out what went wrong, and finding ways to bring them back to life or repurpose 
            them into something useful. There's something satisfying about giving discarded tech 
            a second chance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {infoCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="glass glow-border rounded-xl p-6"
            >
              <card.icon className="text-primary mb-3" size={24} />
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                {card.label}
              </p>
              <p className="text-foreground font-semibold">{card.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
