import { MessageSquare, Users, Lock, Store, FileText, Calendar, Rocket, Wrench } from "lucide-react"
import { motion } from "framer-motion"

const features = [
  { icon: MessageSquare, title: "Real Discussions", desc: "Conversations with context, not noise. Every thread searchable and worth revisiting." },
  { icon: Users, title: "Member Management", desc: "Onboard, organize, and collect dues — all without the back-and-forth emails." },
  { icon: Lock, title: "Private Spaces", desc: "Exclusive sub-groups for your inner circle, cohorts, and VIP members." },
  { icon: Store, title: "Creator Storefronts", desc: "Sell courses, services, products, and tickets all in one roof." },
  { icon: FileText, title: "Smart Forms", desc: "Surveys, applications, and feedback collection — no third-party tools needed." },
  { icon: Calendar, title: "Events & Ticketing", desc: "Virtual, in-person, or hybrid — with payments and attendance built in." },
  { icon: Rocket, title: "Startup Spotlight", desc: "Give the products and ideas you're building the audience they deserve." },
  { icon: Wrench, title: "Creator Tools", desc: "Build once, earn forever. Your creativity deserves infrastructure to match." },
]

export default function FeaturesGrid() {
  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-10 sm:mb-16">
          <h2 className="font-space font-bold text-2xl sm:text-4xl lg:text-5xl">
            9 tools. One home.<br />
            <span className="text-muted-foreground">Zero switching costs.</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
            Everything your community needs, built to work together from day one.
          </p>
        </motion.div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {features.map((feature, i) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group p-4 sm:p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
              <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
              </div>
              <h3 className="font-space font-semibold text-xs sm:text-base mb-1 sm:mb-2">{feature.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed hidden sm:block">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
