import { motion } from "framer-motion"
import { ArrowRight, BookOpen, Package, FileText, Phone, Calendar, Youtube, Twitter, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/AuthContext"
import { toast } from "sonner"
import { useAuthModal } from "@/lib/AuthModalContext"

const whyCards = [
  { title: "Turn Skills Into Income", desc: "Structure knowledge into courses, digital products, consultations, or events and turn expertise into assets that earn repeatedly." },
  { title: "Sell Directly", desc: "No middleman. No algorithm dependency. Create your own storefront, set your pricing, and sell directly to your audience." },
  { title: "Earn Through Affiliates", desc: "Activate affiliates and let others sell on your behalf. Set commission rates, track sales automatically." },
]

const products = [
  { num: "01", icon: BookOpen, title: "Courses", desc: "Create and sell structured courses with ease. Offer them as self-paced programs or live cohorts." },
  { num: "02", icon: Package, title: "Digital Products", desc: "Turn your knowledge into downloadable assets like templates, ebooks, toolkits, and playbooks." },
  { num: "03", icon: FileText, title: "Invoices", desc: "Generate professional invoices for clients, share them via email, and get paid seamlessly." },
  { num: "04", icon: Phone, title: "Consultation Services", desc: "Sell direct access to your expertise through 1-on-1 sessions, strategy calls, and mentorship." },
  { num: "05", icon: Calendar, title: "Events", desc: "Host paid experiences such as masterclasses, workshops, bootcamps, or meetups." },
]

export default function Creator() {
  const { isAuthenticated } = useAuth()
  const { openAuth } = useAuthModal()

  const handleCTA = () => { if (!isAuthenticated) openAuth() }

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl">
            <h1 className="font-space font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight">
              Create Once.<br />Sell Everywhere.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              edgewisetx for Creators gives you everything you need to create courses, digital products, consultations, and events, and distribute them across communities and affiliates automatically.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Button size="lg" onClick={handleCTA} className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 h-12 rounded-xl">
                Start Creating <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="border-border text-foreground px-8 h-12 rounded-xl">
                Learn More
              </Button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="mt-16 max-w-4xl mx-auto">
            <div className="rounded-2xl bg-card border border-border/50 p-6 shadow-xl">
              <h3 className="font-space font-semibold text-lg mb-4">Creator's Dashboard</h3>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[{ label: "Courses", value: "12" }, { label: "Digital Products", value: "28" }, { label: "Events", value: "5" }].map((s) => (
                  <div key={s.label} className="bg-secondary/50 rounded-xl p-4 border border-border/50">
                    <p className="text-2xl font-space font-bold">{s.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {["Content Strategy 2025", "Social Media Course", "Video Editing Basics"].map((c) => (
                  <div key={c} className="bg-secondary/30 rounded-lg p-3 border border-border/30">
                    <div className="h-16 bg-background rounded mb-2" />
                    <p className="text-xs font-medium truncate">{c}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why cards */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {whyCards.map((card, i) => (
              <motion.div key={card.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-card border border-border/50">
                <div className="h-16 w-16 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <div className="h-8 w-8 bg-background rounded" />
                </div>
                <h3 className="font-space font-bold text-xl mb-3">{card.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="font-space font-bold text-3xl sm:text-4xl">Build assets that earn repeatedly.</h2>
          </motion.div>
          <div className="space-y-6">
            {products.map((p, i) => (
              <motion.div key={p.title} initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                className="flex flex-col md:flex-row items-start gap-6 p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all">
                <div className="flex items-center gap-4">
                  <span className="text-3xl font-space font-bold text-primary/30">{p.num}</span>
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <p.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-space font-bold text-xl mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-card/50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-space font-bold text-3xl sm:text-4xl mb-4">From creator to ecosystem</h2>
          <p className="text-muted-foreground mb-8">Whether you're teaching skills, selling tools, hosting events, or consulting, edgewisetx gives you the infrastructure to earn.</p>
          <Button size="lg" onClick={handleCTA} className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 h-12 rounded-xl">
            {isAuthenticated ? "Go to Dashboard" : "Create Your First Product"} <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>
    </div>
  )
}
