import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Search, MapPin, DollarSign, Clock, Briefcase, Plus, LayoutGrid, List, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { base44 } from "@/api/base44client"
import { useAuth } from "@/lib/AuthContext"
import { toast } from "sonner"

const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Remote", "Internship"]

function PostJobModal({ onClose, onPosted }) {
  const { user } = useAuth()
  const [form, setForm] = useState({ title: "", company: "", location: "", salary_range: "", type: "Full-time", description: "", apply_url: "" })
  const [saving, setSaving] = useState(false)

  const handle = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await base44.entities.Job.create({ ...form, user_id: user.id, created_at: new Date().toISOString() })
      toast.success("Job posted successfully!")
      onPosted()
      onClose()
    } catch (err) {
      toast.error("Failed to post job: " + err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-border sticky top-0 bg-card z-10">
          <h2 className="font-space font-bold text-xl">Post a Job</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary text-muted-foreground"><X className="h-4 w-4" /></button>
        </div>
        <form onSubmit={submit} className="px-6 py-5 space-y-4">
          {[
            { label: "Job Title", key: "title", placeholder: "e.g. Frontend Developer" },
            { label: "Company", key: "company", placeholder: "Your company name" },
            { label: "Location", key: "location", placeholder: "e.g. Lagos, Remote" },
            { label: "Salary Range", key: "salary_range", placeholder: "e.g. $50k–$80k" },
            { label: "Apply URL", key: "apply_url", placeholder: "https://..." },
          ].map(({ label, key, placeholder }) => (
            <div key={key}>
              <label className="text-sm font-medium mb-1.5 block">{label}</label>
              <Input value={form[key]} onChange={handle(key)} placeholder={placeholder} className="bg-secondary/50 border-border" required={key !== "salary_range" && key !== "apply_url"} />
            </div>
          ))}
          <div>
            <label className="text-sm font-medium mb-1.5 block">Job Type</label>
            <select value={form.type} onChange={handle("type")} className="w-full h-10 px-3 rounded-md bg-secondary/50 border border-border text-sm">
              {JOB_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Description</label>
            <textarea value={form.description} onChange={handle("description")} rows={4} placeholder="Describe the role, requirements..." required className="w-full px-3 py-2 rounded-md bg-secondary/50 border border-border text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <Button type="submit" disabled={saving} className="w-full h-11 bg-primary text-primary-foreground font-semibold rounded-xl">
            {saving ? <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" /> : "Post Job"}
          </Button>
        </form>
      </div>
    </div>
  )
}

function timeAgo(dateStr) {
  if (!dateStr) return ""
  const diff = Date.now() - new Date(dateStr).getTime()
  const days = Math.floor(diff / 86400000)
  if (days === 0) return "Today"
  if (days === 1) return "1 day ago"
  if (days < 30) return `${days} days ago`
  return `${Math.floor(days / 30)} months ago`
}

export default function Jobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState("grid")
  const [postOpen, setPostOpen] = useState(false)
  const { isAuthenticated } = useAuth()

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    const data = await base44.entities.Job.list("-created_at", 50)
    setJobs(data)
    setLoading(false)
  }

  const filtered = jobs.filter(j =>
    j.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    j.company?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    j.location?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-space font-bold text-2xl">Job Board</h1>
            <p className="text-sm text-muted-foreground">{filtered.length} open positions</p>
          </div>
          <Button onClick={() => isAuthenticated ? setPostOpen(true) : toast.info("Sign in to post a job")} className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
            <Plus className="h-4 w-4 mr-2" /> Post a Job
          </Button>
        </div>

        <div className="flex items-center gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search job title, company, location..." className="pl-10 bg-card border-border/50 h-11" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
          <div className="flex rounded-lg border border-border/50 overflow-hidden">
            {[["grid", LayoutGrid], ["list", List]].map(([mode, Icon]) => (
              <button key={mode} onClick={() => setViewMode(mode)} className={`p-2.5 ${viewMode === mode ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground"}`}>
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-secondary border-t-primary rounded-full animate-spin" /></div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Briefcase className="h-12 w-12 mx-auto mb-3 opacity-30" />
            <p>No jobs found. Be the first to post one!</p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((job, i) => (
              <motion.div key={job.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                className="p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all cursor-pointer group">
                <div className="flex items-start justify-between mb-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Briefcase className="h-5 w-5 text-primary" />
                  </div>
                  {job.type && <span className="text-[10px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{job.type}</span>}
                </div>
                <h3 className="font-space font-bold text-sm group-hover:text-primary transition-colors">{job.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{job.company}</p>
                <div className="mt-3 space-y-1.5">
                  {job.location && <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="h-3 w-3" />{job.location}</div>}
                  {job.salary_range && <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><DollarSign className="h-3 w-3" />{job.salary_range}</div>}
                </div>
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/30">
                  <span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3 w-3" />{timeAgo(job.created_at)}</span>
                  {job.apply_url
                    ? <a href={job.apply_url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary font-medium hover:underline">Apply →</a>
                    : <span className="text-xs text-primary font-medium">View →</span>}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((job, i) => (
              <motion.div key={job.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all cursor-pointer">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Briefcase className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm">{job.title}</h3>
                  <p className="text-xs text-muted-foreground">{job.company}</p>
                </div>
                <div className="hidden sm:flex items-center gap-4 text-xs text-muted-foreground">
                  {job.location && <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{job.location}</span>}
                  {job.salary_range && <span className="flex items-center gap-1"><DollarSign className="h-3 w-3" />{job.salary_range}</span>}
                </div>
                {job.type && <span className="text-[10px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{job.type}</span>}
                {job.apply_url
                  ? <a href={job.apply_url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary font-medium whitespace-nowrap hover:underline">Apply →</a>
                  : <span className="text-xs text-primary font-medium whitespace-nowrap">View →</span>}
              </motion.div>
            ))}
          </div>
        )}
      </div>
      {postOpen && <PostJobModal onClose={() => setPostOpen(false)} onPosted={load} />}
    </div>
  )
}
