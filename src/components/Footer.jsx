import { Link } from "react-router-dom";
import GammsLogo from "./GammsLogo";

const footerLinks = {
  Platform: [
    { label: "Communities", to: "/communities" },
    { label: "Creator Tools", to: "/creator" },
    { label: "Spotlight", to: "/spotlight" },
    { label: "Jobs", to: "/jobs" },
  ],
  Resources: [
    { label: "Blog", to: "/blog" },
    { label: "FAQ", to: "/" },
    { label: "Contact", to: "/contact" },
  ],
  Company: [
    { label: "About", to: "/" },
    { label: "Privacy Policy", to: "/" },
    { label: "Terms of Use", to: "/" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <GammsLogo />
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Where communities live, grow, and connect.
            </p>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-sm text-foreground mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} edgewisetx. Built by Sam Ivere (HSPR Technologies). All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary transition-colors">Privacy</Link>
            <Link to="/" className="hover:text-primary transition-colors">Terms</Link>
            <Link to="/" className="hover:text-primary transition-colors">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
