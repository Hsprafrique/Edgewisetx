import { MessageSquare, Users, Lock, Store, FileText, Calendar, Rocket, Wrench } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: MessageSquare, title: "Discussions", desc: "Conversations with depth, not noise." },
  { icon: Users, title: "Members Management", desc: "Onboard, organize, and collect dues without the back-and-forth." },
  { icon: Lock, title: "Spaces", desc: "Private sub-groups for your VIPs, cohorts, and inner circles." },
  { icon: Store, title: "Creative Hubs", desc: "Sell courses, services, products, and tickets, all in one place." },
  { icon: FileText, title: "Forms", desc: "Collect surveys, applications, and feedback without external tools." },
  { icon: Calendar, title: "Events", desc: "Virtual, in-person, or hybrid, with ticketing built right in." },
  { icon: Rocket, title: "Spotlights", desc: "Give the products you're building the visibility they deserve." },
  { icon: Wrench, title: "Creator Tools", desc: "Everything needed to create once and earn without limits." },
];

export default function FeaturesGrid() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-space font-bold text-3xl sm:text-4xl lg:text-5xl">
            8 tools in one home.
            <br />
            <span className="text-muted-foreground">Zero chaos.</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Everything your community needs, built to work together from day one.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-space font-semibold text-base mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}