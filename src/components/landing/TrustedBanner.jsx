const communities = [
  "Build in public", "Writers club", "The Developers Forge", "Lagos techies",
  "Global Talents", "Top 1% Freelancers", "AI Automation", "Abuja Tech Events",
  "Tech rising", "The Local Edge", "BUSINESS HUB", "Web3 Builders",
  "WordPress Developer Group", "Marketing for Impact", "Vue Developers",
  "Software Marketers", "Titan Bridge Marketing",
];

export default function TrustedBanner() {
  const doubled = [...communities, ...communities];

  return (
    <section className="py-12 border-y border-border/30 overflow-hidden">
      <p className="text-center text-sm text-muted-foreground mb-6 font-medium">Trusted by communities across</p>
      <div className="relative">
        <div className="flex animate-[scroll-left_30s_linear_infinite] whitespace-nowrap">
          {doubled.map((name, i) => (
            <span
              key={i}
              className="inline-block mx-4 px-4 py-2 rounded-full bg-secondary/50 border border-border/30 text-xs text-muted-foreground font-medium whitespace-nowrap"
            >
              {name}
            </span>
          ))}
        </div>
        {/* Fade edges */}
        <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent pointer-events-none" />
      </div>
    </section>
  );
}