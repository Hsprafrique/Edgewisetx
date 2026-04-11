import { ArrowUp, Globe, Share2, TrendingUp, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { base44 } from "@/api/base44client"
import { useAuth } from "@/lib/AuthContext"
import { toast } from "sonner"
import { useState } from "react"

export default function StartupCard({ startup, onRefresh }) {
  const { isAuthenticated } = useAuth()
  const [voting, setVoting] = useState(false)
  const [boosting, setBoosting] = useState(false)
  const [localVotes, setLocalVotes] = useState(startup.vote_count || 0)
  const [localBoosts, setLocalBoosts] = useState(startup.boost_count || 0)

  async function handleVote() {
    if (!isAuthenticated) { toast.info("Sign in to vote"); return }
    setVoting(true)
    try {
      await base44.entities.Startup.vote(startup.id)
      setLocalVotes(v => v + 1)
    } catch { toast.error("Could not register vote") } finally { setVoting(false) }
  }

  async function handleBoost() {
    if (!isAuthenticated) { toast.info("Sign in to boost"); return }
    setBoosting(true)
    try {
      await base44.entities.Startup.boost(startup.id)
      setLocalBoosts(b => b + 1)
    } catch { toast.error("Could not boost") } finally { setBoosting(false) }
  }

  function handleShare() {
    navigator.clipboard.writeText(window.location.href)
    toast.success("Link copied!")
  }

  return (
    <div className="p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-lg font-bold text-primary">
          {startup.logo_url
            ? <img src={startup.logo_url} alt={startup.name} className="h-14 w-14 rounded-xl object-cover" />
            : startup.name?.charAt(0) || "S"}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-space font-bold text-lg">{startup.name}</h3>
              <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">{startup.category}</span>
            </div>
            <button onClick={handleVote} disabled={voting} className="flex flex-col items-center gap-0.5 p-1.5 rounded-lg hover:bg-secondary transition-colors group">
              <ArrowUp className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="text-sm font-bold">{localVotes}</span>
              <span className="text-[10px] text-muted-foreground uppercase">Votes</span>
            </button>
          </div>
          <p className="text-sm font-medium text-muted-foreground mt-1">{startup.tagline}</p>
          <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">{startup.description}</p>
          <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
            <span className="font-medium">{startup.founder_name}</span>
            <span className="flex items-center gap-1"><TrendingUp className="h-3 w-3 text-primary" />{localBoosts} boosts</span>
            <span className="flex items-center gap-1"><Heart className="h-3 w-3" />{startup.follower_count || 0} followers</span>
          </div>
          <div className="flex items-center gap-2 mt-3">
            {startup.website_url && (
              <a href={startup.website_url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary flex items-center gap-1 hover:underline">
                <Globe className="h-3 w-3" /> Website
              </a>
            )}
            <button onClick={handleShare} className="text-xs text-muted-foreground flex items-center gap-1 hover:text-foreground">
              <Share2 className="h-3 w-3" /> Share
            </button>
          </div>
        </div>
      </div>
      <div className="mt-3 flex justify-start">
        <Button onClick={handleBoost} disabled={boosting} size="sm" className="bg-primary/10 text-primary hover:bg-primary/20 text-xs px-4 h-8 rounded-lg">
          <TrendingUp className="h-3 w-3 mr-1" /> Boost
        </Button>
      </div>
    </div>
  )
}
