import { motion } from "framer-motion"
import { Share2, Youtube, Twitter, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export default function CreatorShareSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-xs sm:text-sm font-semibold text-primary mb-3 tracking-wide uppercase">Creator Tools</p>
            <h2 className="font-space font-bold text-2xl sm:text-4xl leading-tight">
              Create here.<br />
              <span className="text-muted-foreground">Share everywhere.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              Your content shouldn't be trapped inside one platform. Publish your courses, videos, and posts on edgewisetx — then share them directly to X (Twitter) and YouTube with a single click.
            </p>
            <div className="mt-6 space-y-3">
              {[
                { icon: Twitter, label: "Share to X (Twitter)", desc: "Post your content directly to your X audience", color: "bg-black text-white" },
                { icon: Youtube, label: "Share to YouTube", desc: "Push video content to your YouTube channel", color: "bg-red-600 text-white" },
                { icon: Share2, label: "Cross-post everywhere", desc: "One click — all platforms notified simultaneously", color: "bg-primary/10 text-primary" },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-4 p-3 sm:p-4 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all">
                  <div className={`h-9 w-9 rounded-lg ${item.color} flex items-center justify-center flex-shrink-0`}>
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{item.label}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/creator" className="inline-block mt-7">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-7 h-11 rounded-xl">
                Explore Creator Tools <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="rounded-2xl bg-card border border-border/50 p-5 sm:p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <p className="font-semibold text-sm">Share your creation</p>
                <span className="text-xs text-muted-foreground">Step 2 of 2</span>
              </div>
              <div className="p-3 sm:p-4 rounded-xl bg-secondary/50 border border-border/50 mb-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Youtube className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Video Editing Masterclass</p>
                    <p className="text-xs text-muted-foreground">Published · 45 min · 1,284 views</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">Learn how to edit professional videos from scratch using free tools. This course covers everything from...</p>
              </div>
              <p className="text-xs text-muted-foreground font-medium mb-3">Share to</p>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {[
                  { icon: Twitter, label: "X (Twitter)", color: "bg-black hover:bg-black/80 text-white" },
                  { icon: Youtube, label: "YouTube", color: "bg-red-600 hover:bg-red-700 text-white" },
                ].map(p => (
                  <button key={p.label} className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-colors ${p.color}`}>
                    <p.icon className="h-4 w-4" />
                    {p.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 p-3 rounded-xl bg-primary/5 border border-primary/15">
                <p className="text-xs text-center text-primary font-medium">✓ Shared to 2 platforms · 0 extra tabs opened</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
