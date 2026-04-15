import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useAuth } from "@/lib/AuthContext"
import { useAuthModal } from "@/lib/AuthModalContext"
import { base44 } from "@/api/base44client"
import { supabase } from "@/lib/supabase"
import {
  ArrowRight, Users, BookOpen, Package, Phone, MessageSquare,
  Search, Plus, X, Globe, Lock, Send, BarChart2, Heart,
  Trophy, Crown, Hash, ChevronRight, Copy, Check, DollarSign
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

const CATEGORIES = ["Tech","Business","Creative","Education","Health","Finance","Gaming","Social","Other"]
const HUB_TYPES = ["general","learning","product","consultation","events","announcements"]

// ─── Create Community Modal ───────────────────────────────
function CreateModal({ onClose, onCreated }) {
  const { user } = useAuth()
  const [form, setForm] = useState({ name:"", description:"", category:"Tech", is_private:false })
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [saving, setSaving] = useState(false)
  const handle = k => e => setForm({...form,[k]:e.target.value})

  function handleImage(e) {
    const file = e.target.files[0]; if(!file) return
    if(file.size > 3*1024*1024){toast.error("Image must be under 3MB");return}
    setImageFile(file); setImagePreview(URL.createObjectURL(file))
  }

  async function submit(e) {
    e.preventDefault(); setSaving(true)
    try {
      let image_url = ""
      if(imageFile){
        const ext = imageFile.name.split('.').pop()
        image_url = await base44.storage.uploadImage('community-images',`${user.id}-${Date.now()}.${ext}`,imageFile)
      }
      const community = await base44.entities.Community.create({...form,image_url,user_id:user.id,member_count:1})
      // Auto-join as owner
      await supabase.from('community_members').insert([{community_id:community.id,user_id:user.id,role:'owner'}])
      toast.success("Community created!")
      onCreated(); onClose()
    } catch(err){toast.error(err.message)} finally{setSaving(false)}
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}/>
      <div className="relative w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-border sticky top-0 bg-card z-10">
          <h2 className="font-space font-bold text-lg">Create a Community</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary text-muted-foreground"><X className="h-4 w-4"/></button>
        </div>
        <form onSubmit={submit} className="px-5 py-5 space-y-4">
          {/* Image upload */}
          <div>
            <label className="text-sm font-medium mb-2 block">Community Image</label>
            <div className="flex items-center gap-4">
              <div className="h-20 w-20 rounded-xl bg-secondary flex items-center justify-center overflow-hidden flex-shrink-0 border border-border">
                {imagePreview ? <img src={imagePreview} alt="preview" className="h-full w-full object-cover"/> : <Users className="h-8 w-8 text-muted-foreground"/>}
              </div>
              <div>
                <label className="cursor-pointer px-4 py-2 rounded-lg bg-secondary text-sm hover:bg-secondary/80 transition-colors inline-block">
                  Upload Image
                  <input type="file" accept="image/*" onChange={handleImage} className="hidden"/>
                </label>
                <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 3MB</p>
              </div>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Community Name *</label>
            <Input value={form.name} onChange={handle("name")} placeholder="e.g. Lagos Tech Founders" required className="bg-secondary/50 border-border"/>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Category</label>
            <select value={form.category} onChange={handle("category")} className="w-full h-10 px-3 rounded-md bg-secondary/50 border border-border text-sm text-foreground">
              {CATEGORIES.map(c=><option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Description *</label>
            <textarea value={form.description} onChange={handle("description")} rows={3} required placeholder="What is this community about?"
              className="w-full px-3 py-2 rounded-md bg-secondary/50 border border-border text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring text-foreground"/>
          </div>
          <label className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 border border-border cursor-pointer">
            <input type="checkbox" checked={form.is_private} onChange={e=>setForm({...form,is_private:e.target.checked})} className="h-4 w-4 accent-primary"/>
            <span className="text-sm"><span className="font-medium">Private community</span><span className="text-muted-foreground ml-1">(invite-only)</span></span>
          </label>
          <Button type="submit" disabled={saving} className="w-full h-11 bg-primary text-primary-foreground font-semibold rounded-xl">
            {saving ? <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"/> : "Create Community"}
          </Button>
        </form>
      </div>
    </div>
  )
}

// ─── Community Detail View ────────────────────────────────
function CommunityDetail({ community, onBack }) {
  const { user, isAuthenticated } = useAuth()
  const { openAuth } = useAuthModal()
  const [isMember, setIsMember] = useState(false)
  const [joining, setJoining] = useState(false)
  const [activeTab, setActiveTab] = useState("chat")
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState("")
  const [sending, setSending] = useState(false)
  const [polls, setPolls] = useState([])
  const [subHubs, setSubHubs] = useState([])
  const [donations, setDonations] = useState([])
  const [donationTotal, setDonationTotal] = useState(0)
  const [donating, setDonating] = useState(false)
  const [donationAmount, setDonationAmount] = useState("")
  const [donationMsg, setDonationMsg] = useState("")
  const [newPoll, setNewPoll] = useState({ question:"", options:["",""] })
  const [creatingPoll, setCreatingPoll] = useState(false)
  const [showInvite, setShowInvite] = useState(false)
  const [copied, setCopied] = useState(false)
  const [newHub, setNewHub] = useState({ name:"", hub_type:"general" })
  const [creatingHub, setCreatingHub] = useState(false)
  const messagesEndRef = useRef(null)
  const channelRef = useRef(null)

  const inviteLink = `${window.location.origin}/communities?join=${community.id}`

  useEffect(() => {
    if(user) base44.entities.Community.isMember(community.id, user.id).then(setIsMember)
    loadMessages(); loadPolls(); loadSubHubs(); loadDonations()

    // Realtime chat
    channelRef.current = base44.entities.Message.subscribe(community.id, msg => {
      setMessages(prev => [...prev, msg])
    })
    return () => { if(channelRef.current) supabase.removeChannel(channelRef.current) }
  }, [community.id, user])

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior:"smooth" }) }, [messages])

  async function loadMessages() {
    const data = await base44.entities.Message.list(community.id, 100)
    setMessages(data || [])
  }
  async function loadPolls() { setPolls(await base44.entities.Poll.list(community.id) || []) }
  async function loadSubHubs() { setSubHubs(await base44.entities.SubHub.list(community.id) || []) }
  async function loadDonations() {
    const data = await base44.entities.Donation.list(community.id) || []
    setDonations(data)
    setDonationTotal(data.reduce((s,d)=>s+(d.amount||0),0))
  }

  async function handleJoin() {
    if(!isAuthenticated){ openAuth(); return }
    setJoining(true)
    try {
      await base44.entities.Community.join(community.id, user.id)
      setIsMember(true); toast.success(`Joined ${community.name}!`)
    } catch(err){ toast.error(err.message || "Could not join") } finally{ setJoining(false) }
  }

  async function sendMessage(e) {
    e.preventDefault()
    if(!newMessage.trim() || !user) return
    setSending(true)
    try {
      await base44.entities.Message.send(community.id, user.id, newMessage.trim())
      setNewMessage("")
    } catch{ toast.error("Failed to send") } finally{ setSending(false) }
  }

  async function createPoll() {
    if(!newPoll.question || newPoll.options.filter(o=>o.trim()).length < 2) {
      toast.error("Add a question and at least 2 options"); return
    }
    setCreatingPoll(true)
    try {
      await base44.entities.Poll.create({
        community_id: community.id, user_id: user.id,
        question: newPoll.question,
        options: newPoll.options.filter(o=>o.trim()),
        votes: {}
      })
      setNewPoll({ question:"", options:["",""] })
      loadPolls(); toast.success("Poll created!")
    } catch(err){ toast.error(err.message) } finally{ setCreatingPoll(false) }
  }

  async function voteOnPoll(pollId, option) {
    if(!user){ openAuth(); return }
    try {
      const result = await base44.entities.Poll.vote(pollId, user.id, option)
      if(result?.error === 'already_voted'){ toast.info("Already voted on this poll"); return }
      loadPolls(); toast.success("Vote recorded!")
    } catch(err){ toast.error(err.message) }
  }

  async function makeDonation() {
    if(!isAuthenticated){ openAuth(); return }
    const amount = parseFloat(donationAmount)
    if(!amount || amount <= 0){ toast.error("Enter a valid amount"); return }
    setDonating(true)
    try {
      await base44.entities.Donation.create({ community_id:community.id, user_id:user.id, amount, currency:"USD", message:donationMsg })
      setDonationAmount(""); setDonationMsg("")
      loadDonations(); toast.success(`$${amount} donated! Thank you 🎉`)
    } catch(err){ toast.error(err.message) } finally{ setDonating(false) }
  }

  async function createSubHub() {
    if(!newHub.name.trim()){ toast.error("Enter a hub name"); return }
    try {
      await base44.entities.SubHub.create({ community_id:community.id, user_id:user.id, ...newHub })
      setNewHub({ name:"", hub_type:"general" }); loadSubHubs(); toast.success("Sub-hub created!")
    } catch(err){ toast.error(err.message) }
  }

  function copyInvite() {
    navigator.clipboard.writeText(inviteLink)
    setCopied(true); setTimeout(()=>setCopied(false),2000)
    toast.success("Invite link copied!")
  }

  const tabs = [
    { id:"chat", label:"Chat", icon:MessageSquare },
    { id:"polls", label:"Live Voting", icon:BarChart2 },
    { id:"hubs", label:"Sub-Hubs", icon:Hash },
    { id:"donations", label:"Donations", icon:Heart },
  ]

  const formatTime = (ts) => ts ? new Date(ts).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) : ""

  return (
    <div className="min-h-screen">
      {/* Hero banner */}
      <div className="relative h-40 sm:h-56 bg-gradient-to-br from-primary/20 to-secondary overflow-hidden">
        {community.image_url && <img src={community.image_url} alt={community.name} className="absolute inset-0 w-full h-full object-cover"/>}
        <div className="absolute inset-0 bg-black/40"/>
        <div className="absolute bottom-0 left-0 right-0 px-4 sm:px-6 lg:px-8 pb-4">
          <button onClick={onBack} className="text-white/70 hover:text-white text-sm mb-2 flex items-center gap-1">← All Communities</button>
          <div className="flex items-end gap-4">
            <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-card border-2 border-white/20 flex items-center justify-center font-space font-bold text-2xl text-primary flex-shrink-0 overflow-hidden">
              {community.image_url ? <img src={community.image_url} alt="" className="h-full w-full object-cover"/> : community.name?.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="font-space font-bold text-white text-xl sm:text-2xl truncate">{community.name}</h1>
              <div className="flex items-center gap-3 text-white/70 text-xs sm:text-sm">
                <span className="flex items-center gap-1"><Users className="h-3 w-3"/>{community.member_count?.toLocaleString()} members</span>
                {community.category && <span className="bg-white/20 px-2 py-0.5 rounded-full">{community.category}</span>}
                {community.is_private ? <span className="flex items-center gap-1"><Lock className="h-3 w-3"/>Private</span> : <span className="flex items-center gap-1"><Globe className="h-3 w-3"/>Public</span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions bar */}
      <div className="bg-card border-b border-border px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground line-clamp-1 flex-1">{community.description}</p>
        <div className="flex items-center gap-2 flex-shrink-0">
          <Button size="sm" variant="outline" onClick={()=>setShowInvite(!showInvite)} className="h-8 text-xs">
            <Copy className="h-3 w-3 sm:mr-1"/><span className="hidden sm:inline">Invite</span>
          </Button>
          {!isMember && (
            <Button size="sm" onClick={handleJoin} disabled={joining} className="h-8 text-xs bg-primary text-primary-foreground">
              {joining ? <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"/> : <><Plus className="h-3 w-3 sm:mr-1"/><span className="hidden sm:inline">Join</span></>}
            </Button>
          )}
          {isMember && <span className="text-xs text-primary font-medium flex items-center gap-1"><Check className="h-3 w-3"/>Member</span>}
        </div>
      </div>

      {/* Invite link panel */}
      <AnimatePresence>
        {showInvite && (
          <motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}
            className="bg-secondary/50 border-b border-border px-4 sm:px-6 lg:px-8 py-3 overflow-hidden">
            <p className="text-xs text-muted-foreground mb-2">Share this link to invite members:</p>
            <div className="flex gap-2">
              <Input value={inviteLink} readOnly className="h-9 text-xs bg-card border-border flex-1"/>
              <Button size="sm" onClick={copyInvite} className="h-9 flex-shrink-0">
                {copied ? <Check className="h-4 w-4"/> : <Copy className="h-4 w-4"/>}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tabs */}
      <div className="bg-card border-b border-border px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
          {tabs.map(tab=>(
            <button key={tab.id} onClick={()=>setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${activeTab===tab.id?"border-primary text-primary":"border-transparent text-muted-foreground hover:text-foreground"}`}>
              <tab.icon className="h-4 w-4"/>{tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* CHAT */}
        {activeTab==="chat" && (
          <div className="flex flex-col" style={{height:"calc(100vh - 380px)", minHeight:"400px"}}>
            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {messages.length===0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <MessageSquare className="h-10 w-10 mx-auto mb-2 opacity-30"/>
                  <p className="text-sm">No messages yet. Start the conversation!</p>
                </div>
              )}
              {messages.map((msg,i)=>{
                const isMe = msg.user_id === user?.id
                return (
                  <div key={msg.id||i} className={`flex ${isMe?"justify-end":"justify-start"}`}>
                    <div className={`max-w-[80%] sm:max-w-[70%] px-3 py-2 rounded-2xl text-sm ${isMe?"bg-primary text-primary-foreground rounded-br-sm":"bg-card border border-border rounded-bl-sm"}`}>
                      {!isMe && <p className="text-[10px] font-medium mb-1 opacity-60">{msg.user_id?.slice(0,8)}...</p>}
                      <p className="break-words">{msg.content}</p>
                      <p className={`text-[10px] mt-1 ${isMe?"text-primary-foreground/60":"text-muted-foreground"}`}>{formatTime(msg.created_at)}</p>
                    </div>
                  </div>
                )
              })}
              <div ref={messagesEndRef}/>
            </div>
            <form onSubmit={sendMessage} className="flex gap-2 mt-4">
              <Input value={newMessage} onChange={e=>setNewMessage(e.target.value)} placeholder={isMember||isAuthenticated?"Type a message...":"Join to chat"}
                disabled={!isAuthenticated || (!isMember)} className="flex-1 bg-card border-border h-11"/>
              <Button type="submit" disabled={sending||!newMessage.trim()||!isMember} className="h-11 px-4 bg-primary text-primary-foreground flex-shrink-0">
                <Send className="h-4 w-4"/>
              </Button>
            </form>
            {!isAuthenticated && <p className="text-xs text-muted-foreground text-center mt-2">Sign in and join to participate in chat</p>}
            {isAuthenticated && !isMember && <p className="text-xs text-muted-foreground text-center mt-2">Join this community to chat</p>}
          </div>
        )}

        {/* LIVE VOTING / POLLS */}
        {activeTab==="polls" && (
          <div className="space-y-5">
            {/* Create poll */}
            {isMember && (
              <div className="p-5 rounded-2xl bg-card border border-border/50">
                <h3 className="font-semibold mb-4 flex items-center gap-2"><BarChart2 className="h-4 w-4 text-primary"/>Create a Poll</h3>
                <Input value={newPoll.question} onChange={e=>setNewPoll({...newPoll,question:e.target.value})} placeholder="Your question..." className="bg-secondary/50 border-border mb-3"/>
                <div className="space-y-2 mb-3">
                  {newPoll.options.map((opt,i)=>(
                    <div key={i} className="flex gap-2">
                      <Input value={opt} onChange={e=>{const o=[...newPoll.options];o[i]=e.target.value;setNewPoll({...newPoll,options:o})}}
                        placeholder={`Option ${i+1}`} className="bg-secondary/50 border-border flex-1"/>
                      {newPoll.options.length>2 && (
                        <button onClick={()=>{const o=newPoll.options.filter((_,j)=>j!==i);setNewPoll({...newPoll,options:o})}} className="p-2 text-muted-foreground hover:text-destructive"><X className="h-4 w-4"/></button>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={()=>setNewPoll({...newPoll,options:[...newPoll.options,""]})} className="text-xs">+ Add option</Button>
                  <Button size="sm" onClick={createPoll} disabled={creatingPoll} className="bg-primary text-primary-foreground text-xs">Create Poll</Button>
                </div>
              </div>
            )}

            {/* Polls list */}
            {polls.length===0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <BarChart2 className="h-10 w-10 mx-auto mb-2 opacity-30"/>
                <p className="text-sm">No polls yet. Create one to start voting!</p>
              </div>
            ) : polls.map(poll=>{
              const totalVotes = Object.keys(poll.votes||{}).length
              const userVote = poll.votes?.[user?.id]
              return (
                <div key={poll.id} className="p-5 rounded-2xl bg-card border border-border/50">
                  <h4 className="font-semibold mb-4">{poll.question}</h4>
                  <div className="space-y-2">
                    {(poll.options||[]).map(opt=>{
                      const count = Object.values(poll.votes||{}).filter(v=>v===opt).length
                      const pct = totalVotes ? Math.round(count/totalVotes*100) : 0
                      const voted = userVote===opt
                      return (
                        <button key={opt} onClick={()=>!userVote&&voteOnPoll(poll.id,opt)} disabled={!!userVote}
                          className={`w-full text-left p-3 rounded-xl border transition-all ${voted?"border-primary bg-primary/10":"border-border hover:border-primary/40 bg-secondary/30"}`}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium">{opt}</span>
                            <span className="text-xs text-muted-foreground">{count} vote{count!==1?"s":""} · {pct}%</span>
                          </div>
                          <div className="w-full bg-secondary rounded-full h-1.5">
                            <div className="bg-primary h-1.5 rounded-full transition-all" style={{width:`${pct}%`}}/>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                  <p className="text-xs text-muted-foreground mt-3">{totalVotes} total vote{totalVotes!==1?"s":""} {userVote&&"· You voted"}</p>
                </div>
              )
            })}
          </div>
        )}

        {/* SUB-HUBS */}
        {activeTab==="hubs" && (
          <div className="space-y-4">
            {isMember && (
              <div className="p-5 rounded-2xl bg-card border border-border/50">
                <h3 className="font-semibold mb-4 flex items-center gap-2"><Hash className="h-4 w-4 text-primary"/>Create a Sub-Hub</h3>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input value={newHub.name} onChange={e=>setNewHub({...newHub,name:e.target.value})} placeholder="Hub name e.g. #resources" className="bg-secondary/50 border-border flex-1"/>
                  <select value={newHub.hub_type} onChange={e=>setNewHub({...newHub,hub_type:e.target.value})} className="h-10 px-3 rounded-md bg-secondary/50 border border-border text-sm text-foreground">
                    {HUB_TYPES.map(t=><option key={t}>{t}</option>)}
                  </select>
                  <Button onClick={createSubHub} className="bg-primary text-primary-foreground h-10">Create</Button>
                </div>
              </div>
            )}
            {subHubs.length===0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Hash className="h-10 w-10 mx-auto mb-2 opacity-30"/>
                <p className="text-sm">No sub-hubs yet. Create one to organize your community!</p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-3">
                {subHubs.map(hub=>{
                  const icons = {learning:BookOpen,product:Package,consultation:Phone,general:MessageSquare,events:Trophy,announcements:Crown}
                  const Icon = icons[hub.hub_type]||MessageSquare
                  return (
                    <div key={hub.id} className="p-4 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all flex items-start gap-3 cursor-pointer">
                      <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-4 w-4 text-primary"/>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">#{hub.name}</p>
                        <p className="text-xs text-muted-foreground capitalize">{hub.hub_type}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* DONATIONS */}
        {activeTab==="donations" && (
          <div className="space-y-5">
            {/* Summary */}
            <div className="p-5 rounded-2xl bg-primary/5 border border-primary/20 text-center">
              <p className="text-sm text-muted-foreground mb-1">Total raised</p>
              <p className="font-space font-bold text-3xl text-primary">${donationTotal.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground mt-1">from {donations.length} donation{donations.length!==1?"s":""}</p>
            </div>

            {/* Make donation */}
            <div className="p-5 rounded-2xl bg-card border border-border/50">
              <h3 className="font-semibold mb-4 flex items-center gap-2"><Heart className="h-4 w-4 text-primary"/>Make a Donation</h3>
              <div className="grid grid-cols-3 gap-2 mb-3">
                {[5,10,25,50,100,250].map(amt=>(
                  <button key={amt} onClick={()=>setDonationAmount(String(amt))}
                    className={`py-2 rounded-lg text-sm font-medium border transition-all ${donationAmount===String(amt)?"border-primary bg-primary/10 text-primary":"border-border hover:border-primary/40"}`}>
                    ${amt}
                  </button>
                ))}
              </div>
              <div className="relative mb-3">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                <Input type="number" value={donationAmount} onChange={e=>setDonationAmount(e.target.value)} placeholder="Or enter custom amount" className="pl-9 bg-secondary/50 border-border"/>
              </div>
              <Input value={donationMsg} onChange={e=>setDonationMsg(e.target.value)} placeholder="Add a message (optional)" className="bg-secondary/50 border-border mb-3"/>
              <Button onClick={makeDonation} disabled={donating||!donationAmount} className="w-full bg-primary text-primary-foreground font-semibold">
                {donating ? <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"/> : <><Heart className="h-4 w-4 mr-2"/>Donate ${donationAmount||"0"}</>}
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-2">Demo mode — no real payment processed</p>
            </div>

            {/* Donations list */}
            {donations.length>0 && (
              <div className="space-y-3">
                <h4 className="font-semibold text-sm">Recent donations</h4>
                {donations.slice(0,10).map(d=>(
                  <div key={d.id} className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border/50">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Heart className="h-4 w-4 text-primary"/>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground truncate">{d.message||"Anonymous donation"}</p>
                    </div>
                    <span className="font-space font-bold text-primary text-sm flex-shrink-0">${d.amount}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Community Card ───────────────────────────────────────
function CommunityCard({ community, onClick }) {
  return (
    <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
      onClick={onClick}
      className="p-4 sm:p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all cursor-pointer group">
      <div className="flex items-start gap-3">
        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center font-space font-bold text-primary text-lg flex-shrink-0 overflow-hidden">
          {community.image_url ? <img src={community.image_url} alt={community.name} className="h-full w-full object-cover"/> : community.name?.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-space font-bold text-sm group-hover:text-primary transition-colors truncate">{community.name}</h3>
            {community.is_private ? <Lock className="h-3 w-3 text-muted-foreground flex-shrink-0 mt-0.5"/> : <Globe className="h-3 w-3 text-muted-foreground flex-shrink-0 mt-0.5"/>}
          </div>
          {community.category && <span className="text-[10px] font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{community.category}</span>}
          <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">{community.description}</p>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Users className="h-3 w-3"/>{(community.member_count||0).toLocaleString()} members
            </div>
            <span className="text-xs text-primary font-medium flex items-center gap-1">View <ChevronRight className="h-3 w-3"/></span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Rankings Sidebar ─────────────────────────────────────
function Rankings({ communities }) {
  const top = [...communities].sort((a,b)=>(b.member_count||0)-(a.member_count||0)).slice(0,5)
  return (
    <div className="p-5 rounded-2xl bg-card border border-border/50">
      <h3 className="font-semibold mb-4 flex items-center gap-2"><Trophy className="h-4 w-4 text-primary"/>Top Communities</h3>
      {top.length===0 ? <p className="text-xs text-muted-foreground">No communities yet</p> : (
        <div className="space-y-3">
          {top.map((c,i)=>(
            <div key={c.id} className="flex items-center gap-3">
              <span className={`font-space font-bold text-sm w-5 flex-shrink-0 ${i===0?"text-yellow-400":i===1?"text-gray-400":i===2?"text-orange-400":"text-muted-foreground"}`}>#{i+1}</span>
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center font-bold text-xs text-primary flex-shrink-0 overflow-hidden">
                {c.image_url?<img src={c.image_url} alt="" className="h-full w-full object-cover"/>:c.name?.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium truncate">{c.name}</p>
                <p className="text-[10px] text-muted-foreground">{(c.member_count||0).toLocaleString()} members</p>
              </div>
              {i===0 && <Crown className="h-4 w-4 text-yellow-400 flex-shrink-0"/>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Main Communities Page ────────────────────────────────
export default function Communities() {
  const { isAuthenticated } = useAuth()
  const { openAuth } = useAuthModal()
  const [communities, setCommunities] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [createOpen, setCreateOpen] = useState(false)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    load()
    // Handle invite links
    const params = new URLSearchParams(window.location.search)
    const joinId = params.get('join')
    if(joinId) { /* auto-open that community */ }
  }, [])

  async function load() {
    setLoading(true)
    const data = await base44.entities.Community.list("-member_count", 50)
    setCommunities(data); setLoading(false)
  }

  const handleCTA = () => isAuthenticated ? setCreateOpen(true) : openAuth()

  const filtered = communities.filter(c =>
    c.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.category?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if(selected) return <CommunityDetail community={selected} onBack={()=>{ setSelected(null); load() }}/>

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-primary/5 rounded-full blur-[120px]"/>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-28">
          <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }} className="max-w-2xl">
            <h1 className="font-space font-bold text-3xl sm:text-5xl lg:text-6xl leading-tight">
              Turn Your Community<br />Into an Economy
            </h1>
            <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
              edgewisetx is the all-in-one platform for creators to move beyond followers and build owned, monetized communities — online and offline.
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <Button size="lg" onClick={handleCTA} className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-6 sm:px-8 h-11 sm:h-12 rounded-xl">
                {isAuthenticated?"Create a Community":"Start your Community"} <ArrowRight className="ml-2 h-4 w-4"/>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Directory */}
      <section className="py-10 sm:py-14 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <h2 className="font-space font-bold text-xl sm:text-2xl">Discover Communities</h2>
              <p className="text-sm text-muted-foreground">{filtered.length} communities on edgewisetx</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                <Input placeholder="Search communities..." className="pl-10 bg-secondary border-border/50 h-10" value={searchQuery} onChange={e=>setSearchQuery(e.target.value)}/>
              </div>
              <Button onClick={handleCTA} className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-3">
                <Plus className="h-4 w-4 sm:mr-1"/><span className="hidden sm:inline">New</span>
              </Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Community grid */}
            <div className="lg:col-span-2">
              {loading ? (
                <div className="flex justify-center py-16"><div className="w-8 h-8 border-4 border-secondary border-t-primary rounded-full animate-spin"/></div>
              ) : filtered.length===0 ? (
                <div className="text-center py-16 text-muted-foreground">
                  <Users className="h-12 w-12 mx-auto mb-3 opacity-30"/>
                  <p className="text-lg font-medium mb-2">No communities yet</p>
                  <p className="text-sm mb-6">Be the first to build one on edgewisetx.</p>
                  <Button onClick={handleCTA} className="bg-primary text-primary-foreground">Create the first community</Button>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {filtered.map(c=><CommunityCard key={c.id} community={c} onClick={()=>setSelected(c)}/>)}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              <Rankings communities={communities}/>
              <div className="p-5 rounded-2xl bg-card border border-border/50">
                <h3 className="font-semibold mb-3">What's inside</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {[
                    [MessageSquare,"Live community chat"],
                    [BarChart2,"Live polls & voting"],
                    [Hash,"Sub-hubs by topic"],
                    [Heart,"Community donations"],
                    [Users,"Member invites"],
                    [Trophy,"Community rankings"],
                  ].map(([Icon,text])=>(
                    <li key={text} className="flex items-center gap-2">
                      <Icon className="h-3.5 w-3.5 text-primary flex-shrink-0"/>{text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {createOpen && <CreateModal onClose={()=>setCreateOpen(false)} onCreated={load}/>}
    </div>
  )
}
