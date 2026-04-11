import { motion } from "framer-motion";
import { UserCheck, Wallet, Vote, FolderKanban } from "lucide-react";

const items = [
  { icon: UserCheck, title: "Member Management", desc: "Onboarding, roles, and access control, so every member knows where they belong." },
  { icon: Wallet, title: "Finance Management", desc: "Recurring collections, payment links, and invoicing, stress-free." },
  { icon: Vote, title: "Governance & Elections", desc: "Transparent leadership and decision-making your members can trust." },
  { icon: FolderKanban, title: "Community Projects", desc: "Plan, fund, and run initiatives that bring your community together." },
];

export default function BusinessSection() {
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
          <h2 className="font-space font-bold text-3xl sm:text-4xl">
            Built for communities that mean business.
          </h2>
          <p className="mt-4 text-muted-foreground">The boring stuff that keeps a community alive? We handle it.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center p-6 rounded-2xl bg-card border border-border/50"
            >
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-space font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}