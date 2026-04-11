export default function GammsLogo({ className = "h-8" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 32 32" fill="none" className="h-8 w-8" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 16C6 10.477 10.477 6 16 6s10 4.477 10 10" stroke="hsl(168, 38%, 54%)" strokeWidth="3" strokeLinecap="round"/>
        <path d="M26 16c0 5.523-4.477 10-10 10S6 21.523 6 16" stroke="hsl(168, 38%, 54%)" strokeWidth="3" strokeLinecap="round" opacity="0.5"/>
        <circle cx="16" cy="16" r="3" fill="hsl(168, 38%, 54%)"/>
      </svg>
      <span className="font-space font-bold text-xl text-foreground tracking-tight">edgewisetx</span>
    </div>
  )
}
