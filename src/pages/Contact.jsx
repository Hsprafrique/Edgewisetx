import { useState } from "react"
import { motion } from "framer-motion"
import { MessageSquare, Mail, Clock, HelpCircle, MapPin, Send, ArrowLeft, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { base44 } from "@/api/base44client"
import { Link } from "react-router-dom"
import { toast } from "sonner"

const infoCards = [
  { icon: Mail, title: "Email us", desc: "Send us an email and we'll get back to you within 24 hours.", detail: "support@edgewisetx.live", link: "mailto:support@edgewisetx.live" },
  { icon: Clock, title: "Response time", desc: "We typically respond within 24 hours on business days." },
  { icon: HelpCircle, title: "Looking for answers?", desc: "Check our FAQ for quick answers to common questions.", link: "/", linkLabel: "Visit FAQ →" },
  { icon: MapPin, title: "Our address", desc: "8, Jibowu Rd, Ikeja, Lagos, Nigeria" },
]

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handle = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields")
      return
    }
    setSending(true)
    try {
      await base44.entities.ContactMessage.create({
        ...form,
        created_at: new Date().toISOString()
      })
      setSent(true)
      setForm({ name: "", email: "", subject: "", message: "" })
      toast.success("Message sent! We'll get back to you at " + form.email)
    } catch (err) {
      toast.error("Failed to send message. Please email us directly at support@edgewisetx.live")
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-20">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-8">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center mb-10 lg:mb-14">
          <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="h-7 w-7 text-primary" />
          </div>
          <h1 className="font-space font-bold text-3xl sm:text-4xl lg:text-5xl">Get in touch</h1>
          <p className="mt-3 text-muted-foreground text-base sm:text-lg max-w-xl mx-auto">
            Have a question, feedback, or need support? We'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-10 max-w-5xl mx-auto">
          {/* Info cards */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {infoCards.map((card, i) => (
              <motion.div key={card.title} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                className="p-4 sm:p-5 rounded-xl bg-card border border-border/50">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <card.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-sm">{card.title}</h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{card.desc}</p>
                {card.detail && <a href={card.link} className="text-xs text-primary mt-2 inline-block hover:underline break-all">{card.detail}</a>}
                {card.linkLabel && <Link to={card.link} className="text-xs text-primary mt-2 inline-block hover:underline">{card.linkLabel}</Link>}
              </motion.div>
            ))}
          </div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-3">
            <div className="p-5 sm:p-8 rounded-2xl bg-card border border-border/50">
              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <CheckCircle className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-space font-bold text-xl mb-2">Message sent!</h3>
                  <p className="text-muted-foreground text-sm mb-6">We've received your message and will respond within 24 hours.</p>
                  <Button onClick={() => setSent(false)} variant="outline" size="sm">Send another message</Button>
                </div>
              ) : (
                <>
                  <h2 className="font-space font-bold text-xl mb-1">Send us a message</h2>
                  <p className="text-sm text-muted-foreground mb-6">Fill out the form and we'll get back to you shortly.</p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">Your name <span className="text-destructive">*</span></label>
                        <Input placeholder="Jane Doe" value={form.name} onChange={handle("name")} required className="bg-secondary/50 border-border h-11" />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1.5 block">Email address <span className="text-destructive">*</span></label>
                        <Input type="email" placeholder="you@example.com" value={form.email} onChange={handle("email")} required className="bg-secondary/50 border-border h-11" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Subject</label>
                      <Input placeholder="How can we help?" value={form.subject} onChange={handle("subject")} className="bg-secondary/50 border-border h-11" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Message <span className="text-destructive">*</span></label>
                      <textarea placeholder="Tell us what you need..." rows={5} value={form.message} onChange={handle("message")} required
                        className="w-full px-3 py-2.5 rounded-md bg-secondary/50 border border-border text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring" />
                    </div>
                    <Button type="submit" disabled={sending} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold h-11 rounded-xl">
                      {sending
                        ? <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        : <><Send className="h-4 w-4 mr-2" /> Send message</>}
                    </Button>
                    <p className="text-xs text-muted-foreground text-center">
                      Your message is sent to our support team and routed to <span className="text-primary">support@edgewisetx.live</span>
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
