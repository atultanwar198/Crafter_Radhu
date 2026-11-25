import { CraftGallery } from "../components/craft-gallery";
import "./page.css";

export const metadata = {
  title: "Crafts | Crafter Radhu",
  description: "Browse and search handmade crafts by Crafter Radhu.",
};

export default function CraftsPage() {
  return (
    <main id="main-content" className="inner-page">
      <section className="page-hero crafts-hero">
        <div className="crafts-hero-inner">
          <div className="crafts-hero-copy">
            <h1>
              Welcome to my
              <br />
              <em>craft shelf.</em>
            </h1>
            <p>
              Search the collection, pick a category, and open any creation to
              take a closer look.
            </p>
            <a className="crafts-hero-cta" href="#craft-gallery">
              Browse the collection
            </a>
          </div>

          {/* Decorative: a shelf of handmade pieces. Hidden from assistive tech. */}
          <div className="shelf" aria-hidden="true">
            <div className="shelf-items">
              {/* Yarn ball */}
              <svg className="shelf-item item-yarn" viewBox="0 0 140 112" focusable="false">
                <defs>
                  <clipPath id="yarn-clip">
                    <circle cx="60" cy="58" r="54" />
                  </clipPath>
                </defs>
                <path
                  d="M92 96 C104 110 114 102 124 108 S134 110 138 108"
                  fill="none"
                  stroke="#e6b34a"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle cx="60" cy="58" r="54" fill="#e6b34a" />
                <g
                  clipPath="url(#yarn-clip)"
                  fill="none"
                  stroke="#c48f22"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.7"
                >
                  <path d="M6 44 C40 72 82 72 116 38" />
                  <path d="M4 66 C40 94 86 94 118 60" />
                  <path d="M20 14 C50 42 86 44 102 10" />
                  <path d="M10 90 C42 108 84 108 112 84" />
                </g>
                <ellipse cx="38" cy="30" rx="14" ry="8" fill="#fff" opacity="0.22" transform="rotate(-30 38 30)" />
              </svg>

              {/* Pot with a sprout */}
              <svg className="shelf-item item-pot" viewBox="0 0 110 150" focusable="false">
                <path
                  d="M55 60 C55 44 48 30 40 22 M55 60 C56 44 66 30 78 24"
                  fill="none"
                  stroke="#5f8a5c"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <ellipse cx="38" cy="20" rx="11" ry="5" fill="#7fa67b" transform="rotate(-35 38 20)" />
                <ellipse cx="80" cy="22" rx="11" ry="5" fill="#7fa67b" transform="rotate(30 80 22)" />
                <rect x="16" y="56" width="78" height="14" rx="7" fill="#6f8f6c" />
                <path
                  d="M24 70 H86 L79 143 Q78.5 150 72 150 H38 Q31.5 150 31 143 Z"
                  fill="#8fae8b"
                />
                <path
                  d="M28 98 H82"
                  stroke="#fffaf0"
                  strokeWidth="3"
                  strokeDasharray="4 6"
                  strokeLinecap="round"
                  opacity="0.85"
                />
              </svg>

              {/* Embroidery hoop */}
              <svg className="shelf-item item-hoop" viewBox="0 0 150 154" focusable="false">
                <circle cx="75" cy="79" r="65" fill="#fffaf0" />
                <circle cx="75" cy="79" r="52" fill="none" stroke="#8e3b5a" strokeWidth="2" strokeDasharray="3 7" strokeLinecap="round" opacity="0.5" />
                <g fill="#8e3b5a">
                  <ellipse cx="75" cy="58" rx="9" ry="15" />
                  <ellipse cx="75" cy="58" rx="9" ry="15" transform="rotate(72 75 74)" />
                  <ellipse cx="75" cy="58" rx="9" ry="15" transform="rotate(144 75 74)" />
                  <ellipse cx="75" cy="58" rx="9" ry="15" transform="rotate(216 75 74)" />
                  <ellipse cx="75" cy="58" rx="9" ry="15" transform="rotate(288 75 74)" />
                </g>
                <circle cx="75" cy="74" r="7" fill="#e6b34a" />
                <path d="M75 92 C75 108 70 120 60 130" fill="none" stroke="#5f8a5c" strokeWidth="4" strokeLinecap="round" />
                <ellipse cx="58" cy="118" rx="10" ry="5" fill="#8fae8b" transform="rotate(-40 58 118)" />
                <circle cx="75" cy="79" r="70" fill="none" stroke="#c99a63" strokeWidth="10" />
                <circle cx="75" cy="79" r="64" fill="none" stroke="#a97d48" strokeWidth="2" />
                <rect x="67" y="0" width="16" height="12" rx="3" fill="#a97d48" />
              </svg>

              {/* Thread spool */}
              <svg className="shelf-item item-spool" viewBox="0 0 96 96" focusable="false">
                <path d="M68 82 C82 82 88 90 94 94" fill="none" stroke="#3f4f8f" strokeWidth="3" strokeLinecap="round" />
                <rect x="16" y="10" width="52" height="76" fill="#3f4f8f" />
                <g stroke="#5a6aa8" strokeWidth="2" strokeLinecap="round">
                  <path d="M16 22 H68" />
                  <path d="M16 34 H68" />
                  <path d="M16 46 H68" />
                  <path d="M16 58 H68" />
                  <path d="M16 70 H68" />
                </g>
                <rect x="8" y="0" width="68" height="10" rx="4" fill="#d4a574" />
                <rect x="8" y="86" width="68" height="10" rx="4" fill="#d4a574" />
              </svg>
            </div>
            <div className="shelf-plank" />
          </div>
        </div>
      </section>

      <section id="craft-gallery" className="gallery-section crafts-page-gallery">
        <CraftGallery />
      </section>
    </main>
  );
}
