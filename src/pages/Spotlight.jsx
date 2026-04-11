import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Rocket, ThumbsUp, TrendingUp, Users, Search, Trophy, LayoutGrid, Building, X, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { base44 } from "@/api/base44client"
import { useAuth } from "@/lib/AuthContext"
import StartupCard from "../components/spotlight/StartupCard"
import { toast } from "sonner"

const CATEGORIES = ["SaaS", "Fintech", "EdTech", "HealthTech", "E-Commerce", "AI/ML", "Web3", "Consumer", "B2B", "Other"]

function SubmitStartupModal({ onClose, onSubmitted }) {
  const { user } = useAuth()
  const [form, setForm] = useState({ name: "", tagline: "", description: "", website_url: "", category: "SaaS", founder_name: "" })
  const [saving, setSaving] = useState(false)
  const handle = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await base44.entities.Startup.create({ ...form, user_id: user.id, vote_count: 0, boost_count: 0, follower_count: 0 })
      toast.success("Startup listed! The community can now discover you.")
      onSubmitted()
      onClose()
    } catch (err) { toast.error(err.message) } finally { setSaving(false) }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-border sticky top-0 bg-card z-10">
          <h2 className="font-space font-bold text-xl">List your Startup</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary text-muted-foreground"><X className="h-4 w-4" /></button>
        </div>
        <form onSubmit={submit} className="px-6 py-5 space-y-4">
          {[
            { label: "Startup Name", key: "name", placeholder: "Your startup name" },
            { label: "Tagline", key: "tagline", placeholder: "One-line pitch" },
            { label: "Founder Name", key: "founder_name", placeholder: "Your name" },
            { label: "Website URL", key: "website_url", placeholder: "https://..." },
          ].map(({ label, key, placeholder }) => (
            <div key={key}>
              <label className="text-sm font-medium mb-1.5 block">{label}</label>
              <Input value={form[key]} onChange={handle(key)} placeholder={placeholder} className="bg-secondary/50 border-border" required={key !== "website_url"} />
            </div>
          ))}
          <div>
            <label className="text-sm font-medium mb-1.5 block">Category</label>
            <select value={form.category} onChange={handle("category")} className="w-full h-10 px-3 rounded-md bg-secondary/50 border border-border text-sm">
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Description</label>
            <textarea value={form.description} onChange={handle("description")} rows={4} required placeholder="What does your startup do?" className="w-full px-3 py-2 rounded-md bg-secondary/50 border border-border text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <Button type="submit" disabled={saving} className="w-full h-11 bg-primary text-primary-foreground font-semibold rounded-xl">
            {saving ? <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" /> : "Submit Startup"}
          </Button>
        </form>
      </div>
    </div>
  )
}

const tabs = [
  { id: "showcase", label: "Showcase", icon: Rocket },
  { id: "leaderboard", label: "Leaderboard", icon: Trophy },
]

export default function Spotlight() {
  const [activeTab, setActiveTab] = useState("showcase")
  const [startups, setStartups] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [submitOpen, setSubmitOpen] = useState(false)
  const { isAuthenticated } = useAuth()

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    const data = await base44.entities.Startup.list("-boost_count", 50)
    setStartups(data)
    setLoading(false)
  }

  const filtered = startups.filter(s =>
    s.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.tagline?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.category?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const sorted = activeTab === "leaderboard"
    ? [...filtered].sort((a, b) => (b.vote_count || 0) - (a.vote_count || 0))
    : filtered

  return (
    <div className="min-h-screen">
      <div className="border-b border-border/50 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="font-space font-bold text-2xl">Spotlights</h1>
              <p className="text-sm text-muted-foreground">Discover standout startups and products</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative w-full lg:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search startups..." className="pl-10 bg-secondary border-border/50 h-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              </div>
              <Button onClick={() => isAuthenticated ? setSubmitOpen(true) : toast.info("Sign in to list your startup")} className="bg-primary text-primary-foreground hover:bg-primary/90 whitespace-nowrap">
                <Plus className="h-4 w-4 mr-1" /> List Startup
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            {[
              { icon: Rocket, label: "Startups", value: startups.length },
              { icon: ThumbsUp, label: "Total Votes", value: startups.reduce((s, x) => s + (x.vote_count || 0), 0) },
              { icon: TrendingUp, label: "Boost Points", value: startups.reduce((s, x) => s + (x.boost_count || 0), 0) },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-secondary flex items-center justify-center">
                  <stat.icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-space font-bold text-lg leading-none">{stat.value.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 mt-6">
            {tabs.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}>
                <tab.icon className="h-4 w-4" />{tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="mb-6 p-4 rounded-xl bg-card border border-border/50 flex items-start gap-3">
              <Users className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm">Make Your Voice Count!</h4>
                <p className="text-xs text-muted-foreground mt-0.5">Vote to put your favourite startup first on the leaderboard. Boost to help them rank higher on Showcase.</p>
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-secondary border-t-primary rounded-full animate-spin" /></div>
            ) : sorted.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">
                <Rocket className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>No startups yet. Be the first to list yours!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {sorted.map((startup, i) => (
                  <div key={startup.id} className="relative">
                    {activeTab === "leaderboard" && (
                      <div className="absolute -left-4 top-1/2 -translate-y-1/2 font-space font-bold text-2xl text-primary/20 w-6 text-right">#{i + 1}</div>
                    )}
                    <StartupCard startup={startup} onRefresh={load} />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="p-5 rounded-2xl bg-card border border-border/50">
              <h3 className="font-semibold mb-2 flex items-center gap-2"><TrendingUp className="h-4 w-4 text-primary" /> Where startups get discovered</h3>
              <p className="text-sm text-muted-foreground mb-4">Launch your startup. Share progress. Get discovered by users and investors.</p>
              <Button onClick={() => isAuthenticated ? setSubmitOpen(true) : toast.info("Sign in to list your startup")} className="w-full bg-primary text-primary-foreground text-sm h-9">List your startup</Button>
            </div>
            <div className="p-5 rounded-2xl bg-card border border-border/50">
              <h3 className="font-semibold mb-3 flex items-center gap-2"><Rocket className="h-4 w-4 text-primary" /> For founders</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {["Showcase your startup and share updates", "Collect reviews and build credibility", "Opt-in investment profiles", "Boost visibility to reach more investors"].map(t => <li key={t}>• {t}</li>)}
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 text-center">
              <p className="text-sm text-primary font-medium">Free to list. Paid options for visibility. No equity taken.</p>
            </div>
          </div>
        </div>
      </div>

      {submitOpen && <SubmitStartupModal onClose={() => setSubmitOpen(false)} onSubmitted={load} />}
    </div>
  )
}
