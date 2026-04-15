import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { base44 } from "@/api/base44client"
import { Calendar, Clock, ArrowRight, Search, BookOpen } from "lucide-react"
import { Input } from "@/components/ui/input"

function readTime(content) {
  if (!content) return "3 min read"
  const words = content.split(" ").length
  return `${Math.max(1, Math.ceil(words / 200))} min read`
}

function formatDate(dateStr) {
  if (!dateStr) return ""
  return new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
}

const COLORS = [
  "from-primary/20 to-primary/5",
  "from-blue-500/20 to-blue-500/5",
  "from-purple-500/20 to-purple-500/5",
  "from-orange-500/20 to-orange-500/5",
  "from-green-500/20 to-green-500/5",
]

export default function Blog() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState(null)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    const data = await base44.entities.BlogPost.list("-created_at", 10)
    setPosts(data)
    setLoading(false)
  }

  const filtered = posts.filter(p =>
    p.title?.toLowerCase().includes(search.toLowerCase()) ||
    p.excerpt?.toLowerCase().includes(search.toLowerCase())
  )

  // Full post view
  if (selected) {
    return (
      <div className="min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-20">
          <button onClick={() => setSelected(null)} className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-8">
            ← Back to Blog
          </button>
          {selected.image_url ? (
            <img src={selected.image_url} alt={selected.title} className="w-full aspect-video object-cover rounded-2xl mb-8" />
          ) : (
            <div className={`w-full aspect-video rounded-2xl mb-8 bg-gradient-to-br ${COLORS[posts.indexOf(selected) % COLORS.length]} flex items-center justify-center`}>
              <BookOpen className="h-16 w-16 text-primary/30" />
            </div>
          )}
          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{formatDate(selected.published_date || selected.created_at)}</span>
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{readTime(selected.content)}</span>
          </div>
          <h1 className="font-space font-bold text-2xl sm:text-3xl lg:text-4xl mb-4">{selected.title}</h1>
          {selected.excerpt && <p className="text-lg text-muted-foreground mb-8 leading-relaxed border-l-2 border-primary pl-4">{selected.excerpt}</p>}
          <div className="prose prose-invert max-w-none text-foreground/90 leading-relaxed text-base">
            {selected.content?.split('\n').map((para, i) => para.trim() && <p key={i} className="mb-4">{para}</p>)}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-10">
          <h1 className="font-space font-bold text-3xl sm:text-4xl lg:text-5xl">edgewisetx Blog</h1>
          <p className="mt-3 text-muted-foreground text-base sm:text-lg">
            Platform updates, community guides, and stories from the edgewisetx team.
          </p>
          <div className="relative mt-6 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search posts..." className="pl-10 bg-secondary border-border/50 h-11" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-secondary border-t-primary rounded-full animate-spin" /></div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <BookOpen className="h-12 w-12 mx-auto mb-3 opacity-30" />
            <p>No posts found.</p>
          </div>
        ) : (
          <>
            {/* Featured first post */}
            {filtered.length > 0 && (
              <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                onClick={() => setSelected(filtered[0])}
                className="group rounded-2xl bg-card border border-border/50 overflow-hidden hover:border-primary/30 transition-all duration-300 cursor-pointer mb-6 lg:flex">
                <div className={`lg:w-2/5 aspect-video lg:aspect-auto bg-gradient-to-br ${COLORS[0]} flex items-center justify-center flex-shrink-0`}>
                  {filtered[0].image_url
                    ? <img src={filtered[0].image_url} alt={filtered[0].title} className="w-full h-full object-cover" />
                    : <BookOpen className="h-16 w-16 text-primary/30" />}
                </div>
                <div className="p-6 lg:p-8 flex flex-col justify-center">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full w-fit mb-3">Featured</span>
                  <h2 className="font-space font-bold text-xl lg:text-2xl leading-snug group-hover:text-primary transition-colors mb-3">{filtered[0].title}</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4">{filtered[0].excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{formatDate(filtered[0].published_date || filtered[0].created_at)}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{readTime(filtered[0].content)}</span>
                    </div>
                    <span className="text-xs text-primary font-medium flex items-center gap-1">Read more <ArrowRight className="h-3 w-3" /></span>
                  </div>
                </div>
              </motion.article>
            )}

            {/* Rest of posts */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.slice(1).map((post, i) => (
                <motion.article key={post.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  onClick={() => setSelected(post)}
                  className="group rounded-2xl bg-card border border-border/50 overflow-hidden hover:border-primary/30 transition-all duration-300 cursor-pointer flex flex-col">
                  <div className={`aspect-video bg-gradient-to-br ${COLORS[(i + 1) % COLORS.length]} flex items-center justify-center`}>
                    {post.image_url
                      ? <img src={post.image_url} alt={post.title} className="w-full h-full object-cover" />
                      : <BookOpen className="h-10 w-10 text-primary/30" />}
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                      <Calendar className="h-3 w-3" />
                      <span>{formatDate(post.published_date || post.created_at)}</span>
                      <span>·</span>
                      <Clock className="h-3 w-3" />
                      <span>{readTime(post.content)}</span>
                    </div>
                    <h2 className="font-space font-bold text-base leading-snug group-hover:text-primary transition-colors mb-2 flex-1">{post.title}</h2>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>
                    <span className="text-xs text-primary font-medium flex items-center gap-1">Read more <ArrowRight className="h-3 w-3" /></span>
                  </div>
                </motion.article>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
