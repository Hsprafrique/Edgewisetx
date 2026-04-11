import { motion } from "framer-motion";
import { Bold, AtSign, BarChart3 } from "lucide-react";

const features = [
  { icon: Bold, title: "Rich text editor", desc: "Bold, italic, code blocks, embeds, file attachments, and more." },
  { icon: AtSign, title: "@mentions & notifications", desc: "Tag members, stay notified, never miss what matters." },
  { icon: BarChart3, title: "Polls & reactions", desc: "Keep your community engaged and heard." },
];

export default function DiscussionsSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold text-primary mb-3 tracking-wide uppercase">Discussions</p>
            <h2 className="font-space font-bold text-3xl sm:text-4xl leading-tight">
              Conversations that
              <br />
              <span className="text-muted-foreground">go somewhere.</span>
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Not another chat room. edgewisetx discussions are built for depth, context, and discoverability. Every conversation is searchable, pinnable, and worth having.
            </p>
            <div className="mt-8 space-y-4">
              {features.map((f) => (
                <div key={f.title} className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <f.icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{f.title}</h4>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl bg-card border border-border/50 p-6 shadow-xl">
              {/* Mock threaded conversation */}
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">A</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm">Alex Chen</span>
                      <span className="text-xs text-muted-foreground">2h ago</span>
                    </div>
                    <p className="text-sm text-muted-foreground">What's everyone's approach to building community engagement from scratch?</p>
                    <div className="flex gap-2 mt-2">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">👍 12</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">💡 5</span>
                    </div>
                  </div>
                </div>
                <div className="ml-11 pl-4 border-l-2 border-primary/20 space-y-3">
                  <div className="flex gap-3">
                    <div className="h-7 w-7 rounded-full bg-blue-500/20 flex items-center justify-center text-xs font-bold text-blue-400 flex-shrink-0">S</div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-sm">Sarah M.</span>
                        <span className="text-xs text-muted-foreground">1h ago</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Start with weekly challenges! Our community grew 40% after we introduced them.</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="h-7 w-7 rounded-full bg-amber-500/20 flex items-center justify-center text-xs font-bold text-amber-400 flex-shrink-0">K</div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-sm">Kofi D.</span>
                        <span className="text-xs text-muted-foreground">45m ago</span>
                      </div>
                      <p className="text-sm text-muted-foreground">AMAs with industry experts work wonders. We host them monthly now.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/5 rounded-full blur-[40px]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}