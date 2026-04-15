import { ArrowUp, Globe, Share2, TrendingUp, Heart, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { base44 } from "@/api/base44client"
import { useAuth } from "@/lib/AuthContext"
import { toast } from "sonner"
import { useState } from "react"

export default function StartupCard({ startup, userVotedIds = [], onRefresh }) {
  const { user, isAuthenticated } = useAuth()
  const [localVotes, setLocalVotes] = useState(startup.vote_count || 0)
  const [localBoosts, setLocalBoosts] = useState(startup.boost_count || 0)
  const [hasVoted, setHasVoted] = useState(userVotedIds.includes(startup.id))
  const [voting, setVoting] = useState(false)
  const [boosting, setBoosting] = useState(false)

  const isOwner = user?.id === startup.user_id

  async function handleVote() {
    if (!isAuthenticated) { toast.info("Sign in to vote"); return }
    if (isOwner) { toast.error("You can't vote for your own startup"); return }
    if (hasVoted) { toast.info("You've already voted for this startup"); return }
    setVoting(true)
    try {
      const result = await base44.entities.Startup.vote(startup.id, user.id)
      if (result?.error === 'already_voted') { toast.info("Already voted"); setHasVoted(true); return }
      if (result?.error === 'cannot_vote_own') { toast.error("Can't vote your own startup"); return }
      setLocalVotes(v => v + 1)
      setHasVoted(true)
      toast.success("Vote recorded!")
    } catch { toast.error("Could not register vote") } finally { setVoting(false) }
  }

  async function handleBoost() {
    if (!isAuthenticated) { toast.info("Sign in to boost"); return }
    if (isOwner) { toast.error("You can't boost your own startup"); return }
    setBoosting(true)
    try {
      const result = await base44.entities.Startup.boost(startup.id, user.id)
      if (result?.error === 'cannot_boost_own') { toast.error("Can't boost your own startup"); return }
      setLocalBoosts(b => b + 1)
      toast.success("Boosted!")
    } catch { toast.error("Could not boost") } finally { setBoosting(false) }
  }

  function handleShare() {
    navigator.clipboard.writeText(`${window.location.origin}/spotlight`)
    toast.success("Link copied!")
  }

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300">
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-primary/10 flex-shrink-0 flex items-center justify-center text-lg font-bold text-primary overflow-hidden">
          {startup.logo_url
            ? <img src={startup.logo_url} alt={startup.name} className="h-full w-full object-cover rounded-xl" />
            : startup.name?.charAt(0) || "S"}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-space font-bold text-base sm:text-lg truncate">{startup.name}</h3>
              {startup.category && <span className="text-[10px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{startup.category}</span>}
            </div>
            <button onClick={handleVote} disabled={voting || hasVoted}
              className={`flex flex-col items-center gap-0.5 p-1.5 rounded-lg transition-colors flex-shrink-0 ${hasVoted ? 'text-primary' : 'hover:bg-secondary text-muted-foreground'}`}>
              {hasVoted ? <CheckCircle className="h-5 w-5 text-primary" /> : <ArrowUp className="h-5 w-5" />}
              <span className="text-sm font-bold">{localVotes}</span>
              <span className="text-[10px] uppercase">Votes</span>
            </button>
          </div>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{startup.tagline}</p>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed hidden sm:block">{startup.description}</p>
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-2 text-xs text-muted-foreground">
            {startup.founder_name && <span className="font-medium truncate max-w-[120px]">{startup.founder_name}</span>}
            <span className="flex items-center gap-1"><TrendingUp className="h-3 w-3 text-primary" />{localBoosts}</span>
            <span className="flex items-center gap-1"><Heart className="h-3 w-3" />{startup.follower_count || 0}</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 mt-3">
            {startup.website_url && (
              <a href={startup.website_url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary flex items-center gap-1 hover:underline">
                <Globe className="h-3 w-3" /> Website
              </a>
            )}
            <button onClick={handleShare} className="text-xs text-muted-foreground flex items-center gap-1 hover:text-foreground">
              <Share2 className="h-3 w-3" /> Share
            </button>
            {!isOwner && (
              <Button onClick={handleBoost} disabled={boosting} size="sm"
                className="ml-auto bg-primary/10 text-primary hover:bg-primary/20 text-xs px-3 h-7 rounded-lg">
                <TrendingUp className="h-3 w-3 mr-1" /> Boost
              </Button>
            )}
            {isOwner && <span className="ml-auto text-xs text-muted-foreground italic">Your startup</span>}
          </div>
        </div>
      </div>
    </div>
  )
}
