import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useAuth } from "@/lib/AuthContext"
import { useAuthModal } from "@/lib/AuthModalContext"
import { base44 } from "@/api/base44client"
import { ArrowRight, Users, BookOpen, Package, Phone, MessageSquare, Calendar, FileText, FolderKanban, Search, Plus, X, Globe, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

const features = [
  { icon: MessageSquare, title: "Multiple conversations, clearly separated", desc: "Channels on edgewisetx are structured around topics." },
  { icon: Calendar, title: "Events", desc: "Host meetups, workshops, bootcamps, and conferences with ticketing." },
  { icon: FileText, title: "Forms", desc: "Collect insights, run polls and surveys, gather member feedback." },
  { icon: FolderKanban, title: "Projects", desc: "Raise funds, manage and track community projects." },
]

const managementFeatures = [
  { title: "Membership Management", desc: "Onboarding, roles, access control" },
  { title: "Automated Membership Fees & Dues", desc: "Recurring, stress-free collections" },
  { title: "Governance & Elections", desc: "Transparent leadership and decision-making" },
  { title: "Community Projects & Charity", desc: "Fund and manage impact initiatives" },
]

const hubs = [
  { icon: BookOpen, title: "Learning Hub", desc: "Courses, lessons, and resources inside your community." },
  { icon: Package, title: "Product Hub", desc: "Members list, discover, and give feedback on products." },
  { icon: Phone, title: "Consultation Hub", desc: "List services, take bookings, run sessions." },
]

const CATEGORIES = ["Tech", "Business", "Creative", "Education", "Health", "Finance", "Gaming", "Social", "Other"]

function CreateCommunityModal({ onClose, onCreated }) {
  const { user } = useAuth()
  const [form, setForm] = useState({ name: "", description: "", category: "Tech", is_private: false })
  const [saving, setSaving] = useState(false)
  const handle = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await base44.entities.Community.create({ ...form, user_id: user.id, member_count: 1 })
      toast.success("Community created! Welcome to your new space.")
      onCreated()
      onClose()
    } catch (err) { toast.error(err.message) } finally { setSaving(false) }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-border sticky top-0 bg-card z-10">
          <h2 className="font-space font-bold text-xl">Create a Community</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary text-muted-foreground"><X className="h-4 w-4" /></button>
        </div>
        <form onSubmit={submit} className="px-6 py-5 space-y-4">
          <div>
            <label className="text-sm font-medium mb-1.5 block">Community Name</label>
            <Input value={form.name} onChange={handle("name")} placeholder="e.g. Lagos Tech Founders" required className="bg-secondary/50 border-border" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Category</label>
            <select value={form.category} onChange={handle("category")} className="w-full h-10 px-3 rounded-md bg-secondary/50 border border-border text-sm">
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Description</label>
            <textarea value={form.description} onChange={handle("description")} rows={3} required placeholder="What is this community about?" className="w-full px-3 py-2 rounded-md bg-secondary/50 border border-border text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 border border-border">
            <input type="checkbox" id="private" checked={form.is_private} onChange={(e) => setForm({ ...form, is_private: e.target.checked })} className="h-4 w-4 accent-primary" />
            <label htmlFor="private" className="text-sm">
              <span className="font-medium">Private community</span>
              <span className="text-muted-foreground ml-1">(invite-only)</span>
            </label>
          </div>
          <Button type="submit" disabled={saving} className="w-full h-11 bg-primary text-primary-foreground font-semibold rounded-xl">
            {saving ? <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" /> : "Create Community"}
          </Button>
        </form>
      </div>
    </div>
  )
}

function CommunityCard({ community }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center font-space font-bold text-primary text-lg">
          {community.name?.charAt(0)}
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          {community.is_private ? <Lock className="h-3 w-3" /> : <Globe className="h-3 w-3" />}
          {community.is_private ? "Private" : "Public"}
        </div>
      </div>
      <h3 className="font-space font-bold text-sm group-hover:text-primary transition-colors">{community.name}</h3>
      {community.category && <span className="text-[10px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full mt-1 inline-block">{community.category}</span>}
      <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">{community.description}</p>
      <div className="flex items-center gap-1 mt-3 text-xs text-muted-foreground">
        <Users className="h-3 w-3" />
        <span>{(community.member_count || 0).toLocaleString()} members</span>
      </div>
    </motion.div>
  )
}

export default function Communities() {
  const { isAuthenticated } = useAuth()
  const { openAuth } = useAuthModal()
  const [communities, setCommunities] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [createOpen, setCreateOpen] = useState(false)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    const data = await base44.entities.Community.list("-created_at", 50)
    setCommunities(data)
    setLoading(false)
  }

  const handleCTA = () => isAuthenticated ? setCreateOpen(true) : openAuth()

  const filtered = communities.filter(c =>
    c.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.category?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl">
            <h1 className="font-space font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight">
              Turn Your Community<br />Into an Economy
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              edgewisetx is the all-in-one platform for creators to move beyond followers and build owned, monetized communities — online and offline.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Button size="lg" onClick={handleCTA} className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 h-12 rounded-xl">
                {isAuthenticated ? "Create a Community" : "Start your Community"} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="border-border text-foreground px-8 h-12 rounded-xl">
                Learn More
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Live Communities Directory */}
      <section className="py-16 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="font-space font-bold text-2xl">Discover Communities</h2>
              <p className="text-sm text-muted-foreground">{filtered.length} communities live on edgewisetx</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search communities..." className="pl-10 bg-secondary border-border/50 h-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              </div>
              <Button onClick={handleCTA} className="bg-primary text-primary-foreground hover:bg-primary/90 whitespace-nowrap">
                <Plus className="h-4 w-4 mr-1" /> New
              </Button>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-16"><div className="w-8 h-8 border-4 border-secondary border-t-primary rounded-full animate-spin" /></div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <Users className="h-12 w-12 mx-auto mb-3 opacity-30" />
              <p className="text-lg font-medium mb-2">No communities yet</p>
              <p className="text-sm mb-6">Be the first to build one on edgewisetx.</p>
              <Button onClick={handleCTA} className="bg-primary text-primary-foreground">Create the first community</Button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((community) => <CommunityCard key={community.id} community={community} />)}
            </div>
          )}
        </div>
      </section>

      {/* Followers vs Communities */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-space font-bold text-3xl sm:text-4xl">
              Followers Are Rented.<br /><span className="text-primary">Communities Are Owned.</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {["A private home for your tribe", "Direct access to your people", "Multiple ways to make money", "Real-world connections beyond the screen"].map((item, i) => (
              <motion.div key={item} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-5 rounded-xl bg-card border border-border/50 text-center">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary font-bold">{i + 1}</span>
                </div>
                <p className="text-sm font-medium">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hubs */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-space font-bold text-3xl sm:text-4xl">Purpose-built hubs for every kind of community.</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {hubs.map((hub, i) => (
              <motion.div key={hub.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <hub.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-space font-bold text-xl mb-3">{hub.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{hub.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-space font-bold text-3xl sm:text-4xl">More Than a Community. It's an Ecosystem.</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border/50">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-space font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Management */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-space font-bold text-3xl sm:text-4xl">Run Real Communities with Structure</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {managementFeatures.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="p-5 rounded-xl bg-card border border-border/50 text-center">
                <h4 className="font-semibold text-sm mb-1">{f.title}</h4>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-space font-bold text-3xl sm:text-4xl mb-4">Build What Algorithms Can't Take Away</h2>
          <p className="text-muted-foreground mb-8">Your community. Your rules. Your revenue.</p>
          <Button size="lg" onClick={handleCTA} className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 h-12 rounded-xl">
            Create Your Community on edgewisetx <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      {createOpen && <CreateCommunityModal onClose={() => setCreateOpen(false)} onCreated={load} />}
    </div>
  )
}
