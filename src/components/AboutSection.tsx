import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import profileImg from "@/assets/kamal-profile.jpg";
import { Briefcase, Lightbulb, Rocket } from "lucide-react";

const skills = [
  "HTML", "CSS", "JavaScript", "PHP", "WordPress", "Elementor",
  "WP Bakery", "ACF", "Custom Themes", "API Integration",
  "SEO", "Meta Ads", "AI Automation", "React", "TypeScript",
];

const highlights = [
  {
    icon: Briefcase,
    title: "5+ Years Experience",
    desc: "Delivering robust digital solutions for clients worldwide.",
  },
  {
    icon: Lightbulb,
    title: "AI & Automation",
    desc: "Building intelligent workflows and chatbot integrations.",
  },
  {
    icon: Rocket,
    title: "Business Growth",
    desc: "Focused on results that drive revenue and engagement.",
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-muted/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">
            About Me
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
            Crafting Digital{" "}
            <span className="gradient-text">Experiences</span>
          </h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Image side */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="relative">
              <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden gradient-border">
                <img
                  src={profileImg}
                  alt="Kamal profile"
                  className="w-full h-full object-cover rounded-2xl"
                  loading="lazy"
                />
              </div>
              {/* Accent shape */}
              <div className="absolute -z-10 -bottom-4 -right-4 w-64 sm:w-72 h-64 sm:h-72 rounded-2xl bg-primary/10" />
            </div>
          </motion.div>

          {/* Content side */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
              I'm a passionate <strong className="text-foreground">Web Developer &amp; AI Automation Specialist</strong> with
              over 5 years of experience in building high-performance websites,
              scalable web applications, and intelligent automation solutions. I
              thrive on solving complex problems and turning ideas into impactful
              digital products that drive real business growth.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="glass-card p-4 text-center hover-lift"
                >
                  <item.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                  <h4 className="font-heading font-semibold text-sm">
                    {item.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h4 className="font-heading font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3">
                Tech Stack &amp; Skills
              </h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
