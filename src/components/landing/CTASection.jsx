import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useAuth } from "@/lib/AuthContext"
import { useAuthModal } from "@/lib/AuthModalContext"
import { Link } from "react-router-dom"

export default function CTASection() {
  const { isAuthenticated } = useAuth()
  const { openAuth } = useAuthModal()

  return (
    <section className="py-20 sm:py-24 bg-card/50">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-xs sm:text-sm text-primary font-medium">2,400+ builders already on edgewisetx</span>
          </div>
          <h2 className="font-space font-bold text-2xl sm:text-4xl lg:text-5xl mb-5 sm:mb-6 leading-tight">
            Your community deserves<br />a real home.
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg mb-8 sm:mb-10 max-w-xl mx-auto leading-relaxed">
            Stop renting space on platforms that don't serve you. Build an owned, monetized community on edgewisetx — free to start, yours to keep.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            {isAuthenticated ? (
              <Link to="/communities" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 sm:px-10 h-12 rounded-xl text-base">
                  Go to Communities <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            ) : (
              <Button size="lg" onClick={openAuth} className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 sm:px-10 h-12 rounded-xl text-base">
                Get Started Free <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
            <Link to="/contact" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-border px-8 sm:px-10 h-12 rounded-xl text-base">
                Talk to us
              </Button>
            </Link>
          </div>
          <p className="text-xs text-muted-foreground mt-5">No credit card required · Free up to 100 members · Cancel anytime</p>
        </motion.div>
      </div>
    </section>
  )
}
