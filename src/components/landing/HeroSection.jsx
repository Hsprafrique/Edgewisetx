import { Link } from "react-router-dom"
import { ArrowRight, Play, Users, Zap, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useAuth } from "@/lib/AuthContext"
import { useAuthModal } from "@/lib/AuthModalContext"

const stats = [
  { icon: Users, value: "2,400+", label: "Community builders" },
  { icon: Zap, value: "12k+", label: "Active members" },
  { icon: Globe, value: "40+", label: "Countries" },
]

export default function HeroSection() {
  const { isAuthenticated } = useAuth()
  const { openAuth } = useAuthModal()

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-primary/3 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 lg:pt-32 lg:pb-24">
        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-primary font-medium">2,400+ community builders have already made the switch</span>
          </div>
        </motion.div>

        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-center">
          <h1 className="font-space font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.1]">
            You built it.<br />
            <span className="text-foreground">Now let it work for you.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            One platform. Every tool your community needs to grow, earn, and breathe easy.
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          {isAuthenticated ? (
            <Link to="/communities">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base px-8 h-12 rounded-xl">
                Explore Communities <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <Button size="lg" onClick={openAuth} className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base px-8 h-12 rounded-xl">
              Start for Free <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
          <Link to="/communities">
            <Button variant="outline" size="lg" className="border-border text-foreground hover:bg-secondary font-medium text-base px-8 h-12 rounded-xl">
              See How It Works <Play className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center text-sm text-muted-foreground mt-5">
          Free forever for up to 100 members. No credit card required.
        </motion.p>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-8 mt-12">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="font-space font-bold text-lg leading-none">{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 max-w-4xl mx-auto">
          <div className="rounded-2xl bg-card border border-border/50 shadow-2xl shadow-black/20 overflow-hidden">
            {/* Fake browser bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border/50">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-400/60" />
                <div className="h-3 w-3 rounded-full bg-yellow-400/60" />
                <div className="h-3 w-3 rounded-full bg-green-400/60" />
              </div>
              <div className="flex-1 mx-4 h-6 rounded-md bg-background/50 flex items-center px-3">
                <span className="text-xs text-muted-foreground">edgewisetx.live/dashboard</span>
              </div>
            </div>
            {/* Dashboard preview */}
            <div className="p-6">
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: "Members", value: "1,284", trend: "+12%" },
                  { label: "Revenue", value: "$4,820", trend: "+8%" },
                  { label: "Active Communities", value: "7", trend: "+2" },
                ].map((s) => (
                  <div key={s.label} className="bg-secondary/50 rounded-xl p-4 border border-border/50">
                    <p className="text-2xl font-space font-bold">{s.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
                    <p className="text-xs text-primary mt-1">{s.trend}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-3">
                {["Tech Founders Hub", "Creative Circle", "Startup Lagos", "Dev Community"].map((c) => (
                  <div key={c} className="bg-secondary/30 rounded-lg p-3 border border-border/30">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 mb-2 flex items-center justify-center">
                      <span className="text-primary font-bold text-sm">{c.charAt(0)}</span>
                    </div>
                    <p className="text-xs font-medium truncate">{c}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Active</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
