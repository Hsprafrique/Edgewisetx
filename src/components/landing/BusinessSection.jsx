import { motion } from "framer-motion"
import { UserCheck, Wallet, Vote, FolderKanban } from "lucide-react"

const items = [
  { icon: UserCheck, title: "Member Management", desc: "Roles, onboarding, and access control — so every member knows exactly where they belong." },
  { icon: Wallet, title: "Finance & Dues", desc: "Recurring collections, payment links, and invoicing. Stress-free money, every time." },
  { icon: Vote, title: "Governance & Elections", desc: "Transparent decisions and leadership your members can trust and participate in." },
  { icon: FolderKanban, title: "Group Projects", desc: "Plan, fund, and run initiatives that bring your whole community together around real goals." },
]

export default function BusinessSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-10 sm:mb-16">
          <h2 className="font-space font-bold text-2xl sm:text-4xl">
            Serious infrastructure for serious communities.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground">The backbone work that keeps a community running? We've handled it.</p>
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center p-4 sm:p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all">
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <item.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              </div>
              <h3 className="font-space font-semibold text-xs sm:text-base mb-1 sm:mb-2">{item.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed hidden sm:block">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
