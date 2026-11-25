import Link from "next/link";
import { ArrowUp, Heart } from "lucide-react";
import "./site-footer.css";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link className="footer-brand" href="/">
        crafter <strong>radhu</strong>
      </Link>
      <span className="footer-note">
        Made with <Heart size={12} fill="currentColor" aria-label="love" /> and
        a little imagination
      </span>
      <Link href="#top">
        Back to top <ArrowUp size={13} aria-hidden="true" />
      </Link>
    </footer>
  );
}
