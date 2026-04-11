import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Mail, Clock, HelpCircle, MapPin, Send, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { base44 } from "@/api/base44client";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const infoCards = [
  { icon: Mail, title: "Email us", desc: "Send us an email and we'll get back to you as soon as possible.", detail: "support@edgewisetx.live", link: "mailto:support@edgewisetx.live" },
  { icon: Clock, title: "Response time", desc: "We usually respond within 24 hours on business days." },
  { icon: HelpCircle, title: "Looking for answers?", desc: "Check our FAQ for quick answers to common questions.", link: "/", linkLabel: "Visit FAQ →" },
  { icon: MapPin, title: "Our address", desc: "8, Jibowu Rd, Ikeja, Lagos" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    await base44.entities.ContactMessage.create(form);
    setForm({ name: "", email: "", subject: "", message: "" });
    setSending(false);
    toast.success("Message sent! We'll get back to you soon.");
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        {/* Back link */}
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-8">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="h-7 w-7 text-primary" />
          </div>
          <h1 className="font-space font-bold text-3xl sm:text-4xl lg:text-5xl">Get in touch</h1>
          <p className="mt-3 text-muted-foreground text-lg max-w-xl mx-auto">
            Have a question, feedback, or need support? We'd love to hear from you. Our team typically responds within 24 hours.
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {/* Info cards */}
          <div className="lg:col-span-2 space-y-4">
            {infoCards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-5 rounded-xl bg-card border border-border/50"
              >
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <card.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold text-sm">{card.title}</h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{card.desc}</p>
                {card.detail && (
                  <a href={card.link} className="text-xs text-primary mt-2 inline-block hover:underline">{card.detail}</a>
                )}
                {card.linkLabel && (
                  <Link to={card.link} className="text-xs text-primary mt-2 inline-block hover:underline">{card.linkLabel}</Link>
                )}
              </motion.div>
            ))}
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border/50">
              <h2 className="font-space font-bold text-xl mb-2">Send us a message</h2>
              <p className="text-sm text-muted-foreground mb-6">Fill out the form below and we'll get back to you shortly.</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Your name</label>
                    <Input
                      placeholder="Jane Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                      className="bg-secondary/50 border-border/50"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Email address</label>
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                      className="bg-secondary/50 border-border/50"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Subject</label>
                  <Input
                    placeholder="How can we help?"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    required
                    className="bg-secondary/50 border-border/50"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Message</label>
                  <Textarea
                    placeholder="Tell us a bit about what you need..."
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    className="bg-secondary/50 border-border/50 resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold h-11 rounded-xl"
                >
                  {sending ? (
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" /> Send message
                    </>
                  )}
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  Your message is sent directly to our support team.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}