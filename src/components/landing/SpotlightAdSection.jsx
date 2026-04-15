import { motion } from "framer-motion"
import { Rocket, TrendingUp, Star, Zap, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import { useAuthModal } from "@/lib/AuthModalContext"
import { useAuth } from "@/lib/AuthContext"

export default function SpotlightAdSection() {
  const { isAuthenticated } = useAuth()
  const { openAuth } = useAuthModal()

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Zap className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-semibold text-primary">Daily Startup Feature</span>
          </div>
          <h2 className="font-space font-bold text-2xl sm:text-4xl">
            Your startup. Front and centre.<br />
            <span className="text-muted-foreground">Every single day.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            Every startup listed on edgewisetx Spotlight gets featured across the platform daily — on the homepage, in community feeds, and to every active user.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-5 sm:gap-6 mb-10">
          {[
            { icon: Rocket, title: "Daily Homepage Feature", desc: "Your startup rotates on the homepage — seen by every visitor, every day." },
            { icon: TrendingUp, title: "Community Feed Ads", desc: "Members inside communities see your listing promoted in their feeds." },
            { icon: Star, title: "Leaderboard Visibility", desc: "Top-voted startups stay pinned at the top of the Spotlight leaderboard." },
          ].map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="p-5 sm:p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <item.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-space font-semibold text-sm sm:text-base mb-2">{item.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/spotlight">
            <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 h-11 rounded-xl">
              List Your Startup <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link to="/spotlight">
            <Button variant="outline" size="lg" className="w-full sm:w-auto border-border px-8 h-11 rounded-xl">
              Browse Spotlight
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
