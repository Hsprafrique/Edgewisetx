import { Link } from "react-router-dom"
import { ArrowRight, Play, Users, Zap, Globe, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { useAuth } from "@/lib/AuthContext"
import { useAuthModal } from "@/lib/AuthModalContext"

function AnimatedNumber({ target, suffix = "", prefix = "" }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-50px" })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const end = parseInt(target.toString().replace(/[^0-9]/g, ""))
    if (start === end) return
    const duration = 1800
    const step = end / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= end) { setCount(end); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  )
}

const stats = [
  { icon: Users, raw: 2400, display: "2,400+", label: "Community builders" },
  { icon: Zap, raw: 12000, display: "12k+", label: "Active members" },
  { icon: Globe, raw: 40, display: "40+", label: "Countries" },
]

export default function HeroSection() {
  const { isAuthenticated } = useAuth()
  const { openAuth } = useAuthModal()

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] sm:w-[800px] h-[400px] sm:h-[600px] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute top-20 right-0 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-primary/3 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 lg:pt-32 lg:pb-20">
        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="flex justify-center mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse flex-shrink-0" />
            <span className="text-xs sm:text-sm text-primary font-medium text-center">2,400+ community builders already switched to edgewisetx</span>
          </div>
        </motion.div>

        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center">
          <h1 className="font-space font-bold text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.1]">
            Built from the community.<br />
            <span className="text-primary">Now it'll work for us.</span>
          </h1>
          <p className="mt-4 sm:mt-6 text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed px-2">
            One platform. Every tool your community needs to grow, earn, and thrive — together.
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-8 sm:mt-10 px-4">
          {isAuthenticated ? (
            <Link to="/communities" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base px-8 h-12 rounded-xl">
                Explore Communities <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <Button size="lg" onClick={openAuth} className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-base px-8 h-12 rounded-xl">
              Get Started Free <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
          <Link to="/communities" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-auto border-border text-foreground hover:bg-secondary font-medium text-base px-8 h-12 rounded-xl">
              <Play className="mr-2 h-4 w-4" /> See How It Works
            </Button>
          </Link>
        </motion.div>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center text-xs sm:text-sm text-muted-foreground mt-4">
          Free forever for up to 100 members · No credit card required
        </motion.p>

        {/* Animated Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-6 sm:gap-8 mt-10 sm:mt-12">
          {stats.map(({ icon: Icon, raw, display, label }) => (
            <div key={label} className="flex items-center gap-2 sm:gap-3">
              <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="font-space font-bold text-base sm:text-lg leading-none">
                  <AnimatedNumber target={raw} suffix="+" />
                </p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 sm:mt-16 max-w-4xl mx-auto">
          <div className="rounded-2xl bg-card border border-border/50 shadow-2xl shadow-black/20 overflow-hidden">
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
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-5 sm:mb-6">
                {[
                  { label: "Members", value: "1,284", trend: "+12%" },
                  { label: "Revenue", value: "$4,820", trend: "+8%" },
                  { label: "Communities", value: "7", trend: "+2" },
                ].map((s) => (
                  <div key={s.label} className="bg-secondary/50 rounded-xl p-3 sm:p-4 border border-border/50">
                    <p className="text-lg sm:text-2xl font-space font-bold">{s.value}</p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">{s.label}</p>
                    <p className="text-[10px] sm:text-xs text-primary mt-1 flex items-center gap-1"><TrendingUp className="h-3 w-3" />{s.trend}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                {["Tech Founders Hub", "Creative Circle", "Startup Lagos", "Dev Community"].map((c) => (
                  <div key={c} className="bg-secondary/30 rounded-lg p-2 sm:p-3 border border-border/30">
                    <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg bg-primary/10 mb-2 flex items-center justify-center">
                      <span className="text-primary font-bold text-xs sm:text-sm">{c.charAt(0)}</span>
                    </div>
                    <p className="text-[10px] sm:text-xs font-medium truncate">{c}</p>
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
