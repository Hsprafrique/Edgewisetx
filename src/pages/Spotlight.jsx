import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Rocket, ThumbsUp, TrendingUp, Users, Search, Trophy, Plus, Building, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { base44 } from "@/api/base44client"
import { useAuth } from "@/lib/AuthContext"
import { useAuthModal } from "@/lib/AuthModalContext"
import StartupCard from "../components/spotlight/StartupCard"
import { toast } from "sonner"

const CATEGORIES = ["SaaS","Fintech","EdTech","HealthTech","E-Commerce","AI/ML","Web3","Consumer","B2B","Other"]
const tabs = [
  { id: "showcase", label: "Showcase", icon: Rocket },
  { id: "leaderboard", label: "Leaderboard", icon: Trophy },
]

function SubmitModal({ onClose, onSubmitted }) {
  const { user } = useAuth()
  const [form, setForm] = useState({ name:"", tagline:"", description:"", website_url:"", category:"SaaS", founder_name:"", logo_url:"" })
  const [logoFile, setLogoFile] = useState(null)
  const [logoPreview, setLogoPreview] = useState(null)
  const [saving, setSaving] = useState(false)
  const handle = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  function handleLogoChange(e) {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) { toast.error("Logo must be under 2MB"); return }
    setLogoFile(file)
    setLogoPreview(URL.createObjectURL(file))
  }

  async function submit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      let logo_url = ""
      if (logoFile) {
        const ext = logoFile.name.split('.').pop()
        logo_url = await base44.storage.uploadImage('startup-logos', `${user.id}-${Date.now()}.${ext}`, logoFile)
      }
      await base44.entities.Startup.create({ ...form, logo_url, user_id: user.id, vote_count: 0, boost_count: 0, follower_count: 0 })
      toast.success("Startup listed! The community can now discover you.")
      onSubmitted(); onClose()
    } catch (err) { toast.error(err.message) } finally { setSaving(false) }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-border sticky top-0 bg-card z-10">
          <h2 className="font-space font-bold text-lg">List your Startup</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary text-muted-foreground"><X className="h-4 w-4" /></button>
        </div>
        <form onSubmit={submit} className="px-5 py-5 space-y-4">
          {/* Logo upload */}
          <div>
            <label className="text-sm font-medium mb-2 block">Logo (optional)</label>
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-xl bg-secondary flex items-center justify-center overflow-hidden flex-shrink-0">
                {logoPreview ? <img src={logoPreview} alt="logo" className="h-full w-full object-cover" /> : <Rocket className="h-6 w-6 text-muted-foreground" />}
              </div>
              <label className="cursor-pointer px-4 py-2 rounded-lg bg-secondary text-sm hover:bg-secondary/80 transition-colors">
                Upload Logo
                <input type="file" accept="image/*" onChange={handleLogoChange} className="hidden" />
              </label>
              <span className="text-xs text-muted-foreground">Max 2MB</span>
            </div>
          </div>
          {[
            { label: "Startup Name *", key: "name", placeholder: "Your startup name" },
            { label: "Tagline *", key: "tagline", placeholder: "One-line pitch" },
            { label: "Founder Name *", key: "founder_name", placeholder: "Your name" },
            { label: "Website URL", key: "website_url", placeholder: "https://..." },
          ].map(({ label, key, placeholder }) => (
            <div key={key}>
              <label className="text-sm font-medium mb-1.5 block">{label}</label>
              <Input value={form[key]} onChange={handle(key)} placeholder={placeholder} className="bg-secondary/50 border-border" required={!label.endsWith(")")} />
            </div>
          ))}
          <div>
            <label className="text-sm font-medium mb-1.5 block">Category</label>
            <select value={form.category} onChange={handle("category")} className="w-full h-10 px-3 rounded-md bg-secondary/50 border border-border text-sm">
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Description *</label>
            <textarea value={form.description} onChange={handle("description")} rows={3} required placeholder="What does your startup do?" className="w-full px-3 py-2 rounded-md bg-secondary/50 border border-border text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <Button type="submit" disabled={saving} className="w-full h-11 bg-primary text-primary-foreground font-semibold rounded-xl">
            {saving ? <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" /> : "Submit Startup"}
          </Button>
        </form>
      </div>
    </div>
  )
}

export default function Spotlight() {
  const [activeTab, setActiveTab] = useState("showcase")
  const [startups, setStartups] = useState([])
  const [userVotedIds, setUserVotedIds] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [submitOpen, setSubmitOpen] = useState(false)
  const { user, isAuthenticated } = useAuth()
  const { openAuth } = useAuthModal()

  useEffect(() => { load() }, [])
  useEffect(() => {
    if (user) {
      base44.entities.Startup.getUserVotes(user.id).then(data => {
        setUserVotedIds((data || []).map(v => v.startup_id))
      })
    }
  }, [user])

  async function load() {
    setLoading(true)
    const data = await base44.entities.Startup.list("-boost_count", 50)
    setStartups(data); setLoading(false)
  }

  const filtered = startups.filter(s =>
    s.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.tagline?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.category?.toLowerCase().includes(searchQuery.toLowerCase())
  )
  const sorted = activeTab === "leaderboard" ? [...filtered].sort((a, b) => (b.vote_count||0) - (a.vote_count||0)) : filtered

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
              <h1 className="font-space font-bold text-xl sm:text-2xl">Spotlights</h1>
              <p className="text-sm text-muted-foreground">Discover standout startups and products</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search startups..." className="pl-10 bg-secondary border-border/50 h-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              </div>
              <Button onClick={() => isAuthenticated ? setSubmitOpen(true) : openAuth()} className="bg-primary text-primary-foreground hover:bg-primary/90 whitespace-nowrap h-10">
                <Plus className="h-4 w-4 sm:mr-1" /><span className="hidden sm:inline">List Startup</span>
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-5">
            {[
              { icon: Rocket, label: "Startups", value: startups.length },
              { icon: ThumbsUp, label: "Total Votes", value: startups.reduce((s,x)=>s+(x.vote_count||0),0) },
              { icon: TrendingUp, label: "Boosts", value: startups.reduce((s,x)=>s+(x.boost_count||0),0) },
            ].map(stat => (
              <div key={stat.label} className="flex items-center gap-2 sm:gap-3">
                <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                  <stat.icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-space font-bold text-base sm:text-lg leading-none">{stat.value.toLocaleString()}</p>
                  <p className="text-[10px] sm:text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-2 mt-5">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}>
                <tab.icon className="h-4 w-4" />{tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          <div className="lg:col-span-2">
            <div className="mb-5 p-4 rounded-xl bg-card border border-border/50 flex items-start gap-3">
              <Users className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-sm">Make Your Voice Count!</h4>
                <p className="text-xs text-muted-foreground mt-0.5">Vote once per startup. You can't vote or boost your own listing. Boost to help a startup rank higher.</p>
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-secondary border-t-primary rounded-full animate-spin" /></div>
            ) : sorted.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <Rocket className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>No startups yet. Be the first to list yours!</p>
              </div>
            ) : (
              <div className="space-y-3 sm:space-y-4">
                {sorted.map((startup, i) => (
                  <div key={startup.id} className="relative">
                    {activeTab === "leaderboard" && (
                      <div className="absolute -left-5 top-1/2 -translate-y-1/2 font-space font-bold text-xl text-primary/20 w-4 text-right hidden sm:block">#{i+1}</div>
                    )}
                    <StartupCard startup={startup} userVotedIds={userVotedIds} onRefresh={load} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="p-5 rounded-2xl bg-card border border-border/50">
              <h3 className="font-semibold mb-2 flex items-center gap-2"><TrendingUp className="h-4 w-4 text-primary" /> For founders</h3>
              <p className="text-sm text-muted-foreground mb-4">Launch your startup. Share progress. Get discovered by users and investors.</p>
              <Button onClick={() => isAuthenticated ? setSubmitOpen(true) : openAuth()} className="w-full bg-primary text-primary-foreground text-sm h-9">
                List your startup
              </Button>
            </div>
            <div className="p-5 rounded-2xl bg-card border border-border/50">
              <h3 className="font-semibold mb-3 flex items-center gap-2"><Building className="h-4 w-4 text-primary" /> For investors</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {["Discover startups by stage & sector","Track momentum beyond pitch decks","Request intros from founders","Build deal flow without cold sourcing"].map(t=><li key={t}>• {t}</li>)}
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 text-center">
              <p className="text-sm text-primary font-medium">Free to list. Paid options for visibility. No equity taken.</p>
            </div>
          </div>
        </div>
      </div>

      {submitOpen && <SubmitModal onClose={() => setSubmitOpen(false)} onSubmitted={load} />}
    </div>
  )
}
