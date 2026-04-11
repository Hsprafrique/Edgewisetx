import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X, LogOut, User, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import GammsLogo from "./GammsLogo"
import { useAuth } from "@/lib/AuthContext"
import { useAuthModal } from "@/lib/AuthModalContext"

const navLinks = [
  { label: "Communities", path: "/communities" },
  { label: "Creator", path: "/creator" },
  { label: "Spotlight", path: "/spotlight" },
  { label: "Blog", path: "/blog" },
  { label: "Jobs", path: "/jobs" },
  { label: "Contact", path: "/contact" },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const location = useLocation()
  const { user, isAuthenticated, logout } = useAuth()
  const { openAuth } = useAuthModal()

  const avatarUrl = user?.user_metadata?.avatar_url
  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Account'

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex-shrink-0">
            <GammsLogo />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  location.pathname === link.path ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}>
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="relative">
                <button onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
                  {avatarUrl
                    ? <img src={avatarUrl} alt={displayName} className="h-6 w-6 rounded-full object-cover" />
                    : <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center"><User className="h-3.5 w-3.5 text-primary" /></div>}
                  <span className="text-sm font-medium max-w-[120px] truncate">{displayName}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-xl shadow-xl overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-border">
                      <p className="text-xs text-muted-foreground">Signed in as</p>
                      <p className="text-sm font-medium truncate">{user?.email}</p>
                    </div>
                    <button onClick={() => { logout(); setUserMenuOpen(false) }}
                      className="flex items-center gap-2 w-full px-4 py-3 text-sm text-destructive hover:bg-secondary transition-colors">
                      <LogOut className="h-4 w-4" /> Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={openAuth} className="text-muted-foreground hover:text-foreground">Log in</Button>
                <Button size="sm" onClick={openAuth} className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-5">Start Free →</Button>
              </>
            )}
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-muted-foreground hover:text-foreground">
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-background border-b border-border">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  location.pathname === link.path ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground"
                }`}>
                {link.label}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-2">
              {isAuthenticated ? (
                <Button variant="outline" size="sm" onClick={() => { logout(); setMobileOpen(false) }}>
                  <LogOut className="h-4 w-4 mr-2" /> Sign out
                </Button>
              ) : (
                <>
                  <Button variant="ghost" size="sm" onClick={() => { openAuth(); setMobileOpen(false) }}>Log in</Button>
                  <Button size="sm" onClick={() => { openAuth(); setMobileOpen(false) }} className="bg-primary text-primary-foreground">Start Free →</Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
