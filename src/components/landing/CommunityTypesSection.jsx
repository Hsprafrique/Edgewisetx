import { motion } from "framer-motion"
import { GraduationCap, Palette, Briefcase, Building } from "lucide-react"

const types = [
  { emoji: "🎓", title: "Education & Learning", desc: "Student orgs, alumni networks, cohort programs, and online learning communities." },
  { emoji: "🎨", title: "Creators & Artists", desc: "YouTubers, podcasters, writers, and makers building loyal audiences who pay." },
  { emoji: "💼", title: "Startups & Teams", desc: "Customer communities, beta programs, and internal teams that accelerate growth." },
  { emoji: "🏢", title: "Professional Bodies", desc: "Associations and institutes managing members, chapters, governance, and dues." },
]

export default function CommunityTypesSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-10 sm:mb-16">
          <p className="text-xs sm:text-sm font-semibold text-primary mb-3 tracking-wide uppercase">Built for every community</p>
          <h2 className="font-space font-bold text-2xl sm:text-4xl">
            Whether you're 10 or 100,000.<br />
            <span className="text-muted-foreground">edgewisetx scales with you.</span>
          </h2>
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {types.map((type, i) => (
            <motion.div key={type.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
              className="p-4 sm:p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300">
              <span className="text-2xl sm:text-3xl mb-3 sm:mb-4 block">{type.emoji}</span>
              <h3 className="font-space font-semibold text-xs sm:text-base mb-1 sm:mb-2">{type.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed hidden sm:block">{type.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
