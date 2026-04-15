import { motion } from "framer-motion"
import { ShoppingBag, ArrowRight, Star, Users, DollarSign, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

const perks = [
  { icon: DollarSign, text: "Sell textbooks, gadgets, clothes, and more" },
  { icon: Users, text: "Connect with verified students on your campus" },
  { icon: Star, text: "Earn extra income directly from your community" },
  { icon: ShoppingBag, text: "Buy trusted second-hand items at fair prices" },
]

export default function CampusMarketSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-primary/10 via-card to-blue-500/5 border border-primary/20 overflow-hidden">
          {/* Background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-[60px] pointer-events-none" />

          <div className="relative grid lg:grid-cols-2 gap-8 lg:gap-12 p-6 sm:p-10 lg:p-14 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/15 border border-primary/25 mb-5">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span className="text-xs font-semibold text-primary">Now live on edgewisetx</span>
              </div>
              <h2 className="font-space font-bold text-2xl sm:text-4xl lg:text-5xl leading-tight">
                Your campus.<br />
                <span className="text-primary">Your marketplace.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
                Students are already buying and selling on their campuses — now there's a dedicated platform built just for them. Buy, sell, and earn from the community around you.
              </p>
              <ul className="mt-5 sm:mt-6 space-y-2.5 sm:space-y-3">
                {perks.map(p => (
                  <li key={p.text} className="flex items-center gap-3">
                    <div className="h-7 w-7 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
                      <p.icon className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <span className="text-xs sm:text-sm text-foreground">{p.text}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row gap-3 mt-7">
                <a href="https://campusmarket.cc" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-6 h-11 rounded-xl">
                    Visit CampusMarket <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </a>
                <a href="https://campusmarket.cc" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto border-border px-6 h-11 rounded-xl text-sm">
                    Start selling today
                  </Button>
                </a>
              </div>
              <p className="text-xs text-muted-foreground mt-3">Free to join · Available at campusmarket.cc</p>
            </motion.div>

            {/* Visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
              className="relative">
              <div className="rounded-2xl bg-card border border-border/50 p-5 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <ShoppingBag className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-space font-bold text-sm">CampusMarket</p>
                      <p className="text-[10px] text-muted-foreground">campusmarket.cc</p>
                    </div>
                  </div>
                  <span className="text-[10px] bg-primary/10 text-primary px-2 py-1 rounded-full font-semibold">🔥 Live</span>
                </div>
                <div className="space-y-3">
                  {[
                    { name: "Macbook Air M1", price: "$420", badge: "Electronics", sold: "2 sold today" },
                    { name: "Economics Textbook", price: "$18", badge: "Books", sold: "5 sold today" },
                    { name: "Nike Air Force 1", price: "$65", badge: "Fashion", sold: "1 sold today" },
                  ].map((item) => (
                    <div key={item.name} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/50 border border-border/30">
                      <div className="h-10 w-10 rounded-lg bg-primary/5 flex items-center justify-center flex-shrink-0">
                        <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm font-medium truncate">{item.name}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full">{item.badge}</span>
                          <span className="text-[10px] text-muted-foreground">{item.sold}</span>
                        </div>
                      </div>
                      <span className="font-space font-bold text-sm text-primary flex-shrink-0">{item.price}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 rounded-xl bg-primary/5 border border-primary/15 text-center">
                  <p className="text-xs text-primary font-medium">Students earned $12,400 this month</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
