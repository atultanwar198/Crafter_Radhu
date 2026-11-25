import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Heart,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import { CraftCard } from "../../components/craft-gallery";
import { crafts } from "../../data/crafts";
import { craftGuides } from "../../data/craft-info";
import "./page.css";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return crafts.map((craft) => ({ slug: craft.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const craft = crafts.find((item) => item.slug === slug);

  if (!craft) return { title: "Craft not found | Crafter Radhu" };

  return {
    title: `${craft.title} | Crafter Radhu`,
    description: craft.description,
  };
}

export default async function CraftDetailPage({ params }: Props) {
  const { slug } = await params;
  const craft = crafts.find((item) => item.slug === slug);

  if (!craft) notFound();

  const guide = craftGuides[craft.slug];
  if (!guide) notFound();

  const related = crafts
    .filter((item) => item.slug !== craft.slug)
    .slice(0, 3);

  return (
    <main id="main-content" className="inner-page">
      <section className="craft-detail">
        <div className="craft-detail-top">
          <Link className="back-link" href="/crafts">
            <ArrowLeft size={14} /> Back to all crafts
          </Link>
          <span className="detail-edition">CRAFT NOTES&nbsp; / &nbsp;{craft.category.toUpperCase()}</span>
        </div>
        <div className="craft-detail-layout">
          <div className={`craft-detail-art art-${craft.color}`}>
            <Image
              className="craft-detail-photo"
              src={craft.image}
              alt={craft.title}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 52vw"
            />
            <span className="detail-image-grain" aria-hidden="true" />
            <span className="art-sticker">{craft.tag}</span>
            <span className="detail-photo-index" aria-hidden="true">A HANDMADE ORIGINAL</span>
          </div>
          <div className="craft-detail-copy" data-reveal>
            <div className="section-label"><span>{craft.category}</span> A PROJECT BY RADHU</div>
            <h1>{craft.title}</h1>
            <p className="craft-detail-lead">{craft.description}</p>
            <p className="craft-detail-story">{craft.story}</p>
            <div className="craft-detail-note">
              <Heart size={16} aria-hidden="true" />
              <span>One of a kind, made with love.</span>
            </div>
            <Link className="craft-detail-cta" href="/contact">
              Ask about this craft <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="craft-guide">
        <div className="craft-guide-heading" data-reveal>
          <div>
            <div className="section-label"><span>THE MAKING NOTES</span> A LITTLE GUIDE</div>
            <h2>Make something<br /><em>with your hands.</em></h2>
          </div>
          <p>Use this as a friendly starting point. Add your own colors, details, and creative twists as you go.</p>
        </div>

        <div className="craft-guide-layout">
          <aside className="materials-panel">
            <div className="guide-facts">
              <div>
                <Clock3 size={16} aria-hidden="true" />
                <span>TIME</span>
                <strong>{guide.time}</strong>
              </div>
              <div>
                <Sparkles size={16} aria-hidden="true" />
                <span>LEVEL</span>
                <strong>{guide.difficulty}</strong>
              </div>
            </div>

            <div className="guide-list">
              <h3>Gather your materials</h3>
              <ul>
                {guide.materials.map((material) => (
                  <li key={material}><Check size={14} aria-hidden="true" />{material}</li>
                ))}
              </ul>
            </div>

            <div className="guide-list guide-tools">
              <h3>Tools to have nearby</h3>
              <ul>
                {guide.tools.map((tool) => (
                  <li key={tool}><Check size={14} aria-hidden="true" />{tool}</li>
                ))}
              </ul>
            </div>

            <div className="guide-tip">
              <Lightbulb size={17} aria-hidden="true" />
              <p><strong>A little tip</strong>{guide.tip}</p>
            </div>
          </aside>

          <div className="craft-steps">
            <div className="craft-steps-heading">
              <span>THE PROCESS</span>
              <span>{String(guide.steps.length).padStart(2, "0")} STEPS</span>
            </div>
            <ol>
              {guide.steps.map((step, index) => (
                <li className="craft-step" key={step.title}>
                  <span className="craft-step-number">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                  {index < guide.steps.length - 1 ? <ArrowRight className="craft-step-arrow" size={16} aria-hidden="true" /> : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="related-section">
        <div className="section-heading" data-reveal>
          <div>
            <div className="section-label"><span>MORE TO EXPLORE</span> FROM THE CRAFT SHELF</div>
            <h2>Made with a little<br /><em>more imagination.</em></h2>
          </div>
          <Sparkles size={30} className="related-sparkle" aria-hidden="true" />
        </div>
        <div className="craft-grid">
          {related.map((item, index) => (
            <CraftCard craft={item} index={index} key={item.slug} />
          ))}
        </div>
      </section>
    </main>
  );
}
