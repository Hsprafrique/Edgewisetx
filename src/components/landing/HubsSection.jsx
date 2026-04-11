import { motion } from "framer-motion";
import { BookOpen, Package, Phone } from "lucide-react";

const hubs = [
  {
    icon: BookOpen,
    title: "Learning Hub",
    desc: "Courses, lessons, and resources, so teaching and learning happen inside your community, not scattered across the internet.",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Package,
    title: "Product Hub",
    desc: "Members list, discover, and give feedback on digital products and services, all in one place.",
    color: "from-blue-500/20 to-blue-500/5",
  },
  {
    icon: Phone,
    title: "Consultation Hub",
    desc: "List services, take bookings, run sessions, and keep follow-ups organized without switching apps.",
    color: "from-amber-500/20 to-amber-500/5",
  },
];

export default function HubsSection() {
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
          <h2 className="font-space font-bold text-3xl sm:text-4xl lg:text-5xl">
            Purpose-built hubs for
            <br />
            <span className="text-muted-foreground">every kind of community.</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {hubs.map((hub, i) => (
            <motion.div
              key={hub.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl bg-card border border-border/50 overflow-hidden hover:border-primary/30 transition-all duration-300"
            >
              <div className={`absolute inset-0 bg-gradient-to-b ${hub.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              <div className="relative p-8">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <hub.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-space font-bold text-xl mb-3">{hub.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{hub.desc}</p>
              </div>
              {/* Mock preview */}
              <div className="relative mx-4 mb-4 rounded-lg bg-secondary/50 border border-border/30 p-4 h-32">
                <div className="space-y-2">
                  <div className="h-2.5 w-3/4 bg-border/50 rounded" />
                  <div className="h-2.5 w-1/2 bg-border/50 rounded" />
                  <div className="h-2.5 w-2/3 bg-border/50 rounded" />
                  <div className="mt-3 h-6 w-20 bg-primary/20 rounded" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}