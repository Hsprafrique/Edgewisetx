import { motion } from "framer-motion";
import { GraduationCap, Palette, Briefcase, Building } from "lucide-react";

const types = [
  { icon: GraduationCap, emoji: "🎓", title: "Education", desc: "Student orgs, alumni networks, cohort-based learning, and online courses." },
  { icon: Palette, emoji: "🎨", title: "Creators", desc: "YouTubers, podcasters, writers, and artists building loyal audiences." },
  { icon: Briefcase, emoji: "💼", title: "Startups & Businesses", desc: "Customer communities, beta groups, and internal teams that drive adoption." },
  { icon: Building, emoji: "🏢", title: "Professional Bodies", desc: "Associations and institutes managing members, chapters, programs, and dues." },
];

export default function CommunityTypesSection() {
  return (
    <section className="py-20 lg:py-28 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-primary mb-3 tracking-wide uppercase">Built for every community</p>
          <h2 className="font-space font-bold text-3xl sm:text-4xl">
            From 10 members to 100,000.
            <br />
            <span className="text-muted-foreground">edgewisetx grows with you.</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {types.map((type, i) => (
            <motion.div
              key={type.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300"
            >
              <span className="text-3xl mb-4 block">{type.emoji}</span>
              <h3 className="font-space font-semibold mb-2">{type.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{type.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}