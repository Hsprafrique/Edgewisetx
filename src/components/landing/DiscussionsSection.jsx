import { motion } from "framer-motion"
import { Bold, AtSign, BarChart3 } from "lucide-react"

const features = [
  { icon: Bold, title: "Rich text that means business", desc: "Bold, italic, code blocks, embeds, file attachments — say exactly what you mean." },
  { icon: AtSign, title: "@mentions and smart alerts", desc: "Tag members, stay in the loop, and never miss the conversations that matter." },
  { icon: BarChart3, title: "Polls and live reactions", desc: "Make every member feel heard — not just the loudest ones in the room." },
]

export default function DiscussionsSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-xs sm:text-sm font-semibold text-primary mb-3 tracking-wide uppercase">Discussions</p>
            <h2 className="font-space font-bold text-2xl sm:text-4xl leading-tight">
              Conversations that<br />
              <span className="text-muted-foreground">actually go somewhere.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              Not a noisy chat room. edgewisetx discussions are built for depth, context, and discovery. Every thread is searchable, pinnable, and worth coming back to.
            </p>
            <div className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
              {features.map((f) => (
                <div key={f.title} className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <f.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{f.title}</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
            <div className="rounded-2xl bg-card border border-border/50 p-4 sm:p-6 shadow-xl overflow-hidden">
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">A</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm">Alex Chen</span>
                      <span className="text-xs text-muted-foreground">2h ago</span>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground">What's everyone's approach to building real engagement from scratch?</p>
                    <div className="flex gap-2 mt-2">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">👍 12</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">💡 5</span>
                    </div>
                  </div>
                </div>
                <div className="ml-11 pl-4 border-l-2 border-primary/20 space-y-3">
                  {[
                    { initial: "S", color: "blue", name: "Sarah M.", time: "1h ago", msg: "Weekly challenges! Our community grew 40% after we started them." },
                    { initial: "K", color: "amber", name: "Kofi D.", time: "45m ago", msg: "AMAs with industry experts work wonders. We run them every month." },
                  ].map(m => (
                    <div key={m.name} className="flex gap-3">
                      <div className={`h-7 w-7 rounded-full bg-${m.color}-500/20 flex items-center justify-center text-xs font-bold text-${m.color}-400 flex-shrink-0`}>{m.initial}</div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-xs sm:text-sm">{m.name}</span>
                          <span className="text-xs text-muted-foreground">{m.time}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-muted-foreground">{m.msg}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/5 rounded-full blur-[40px]" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
