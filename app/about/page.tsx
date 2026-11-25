import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Brush,
  Flower2,
  Heart,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import "./page.css";
import paperCraftImage from "../Images/craft/papercraft.jpg";
import clayImage from "../Images/craft/clay.jpg";
import makingImage from "../Images/craft/Fashion.jpg";

export const metadata = {
  title: "About | Crafter Radhu",
  description: "Meet Radhu, the artist and YouTube creator behind Crafter Radhu.",
};

const values = [
  {
    icon: Heart,
    title: "Made with care",
    text: "Each handmade detail gets the time and attention it deserves.",
  },
  {
    icon: Lightbulb,
    title: "Curiosity first",
    text: "New materials and ideas keep every project feeling like an adventure.",
  },
  {
    icon: Brush,
    title: "Joy in the making",
    text: "The creative process is just as lovely as the finished piece.",
  },
];

const makes = [
  "Home decor",
  "Laddu Gopal outfits",
  "Paper crafts",
  "Clay models",
  "Paintings",
  "Wearable art",
];

export default function AboutPage() {
  return (
    <main id="main-content" className="inner-page">
      <section className="page-hero about-hero">
        <div className="about-hero-copy">
          <div className="section-label"><span>MY STORY</span> A LITTLE ABOUT ME</div>
          <h1>
            I’m Radhu,
            <br />
            <em>maker &amp; daydreamer.</em>
          </h1>
          <p>
            Turning ordinary materials into cheerful, handmade pieces—and
            sharing the joy of making along the way.
          </p>
          <ul className="about-chips" aria-label="Things I make">
            {makes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Link className="text-button about-story-link" href="#my-story">
            Read my story <ArrowRight size={14} />
          </Link>
        </div>

        <div
          className="about-portrait"
          role="img"
          aria-label="A collage of handmade craft projects"
        >
          <span className="portrait-sun" aria-hidden="true" />
          <div className="about-photo about-photo-paper" aria-hidden="true">
            <Image src={paperCraftImage} alt="" fill sizes="(max-width: 860px) 70vw, 260px" />
          </div>
          <div className="about-photo about-photo-clay" aria-hidden="true">
            <Image src={clayImage} alt="" fill sizes="(max-width: 860px) 36vw, 150px" />
          </div>
          <div className="portrait-card portrait-card-front" aria-hidden="true">
            <span>
              the art of
              <br />
              <em>making</em>
              <br />
              things
            </span>
          </div>
          <Flower2 className="portrait-flower" size={56} strokeWidth={1.3} aria-hidden="true" />
          <Sparkles className="portrait-sparkle" size={30} strokeWidth={1.5} aria-hidden="true" />
          <span className="portrait-caption" aria-hidden="true">hello, happy hands</span>
        </div>
      </section>

      <section className="story-section" id="my-story" data-reveal>
        <div
          className="story-art"
          role="img"
          aria-label="Hands knitting a handmade project"
        >
          <Image
            className="story-making-photo"
            src={makingImage}
            alt=""
            fill
            sizes="(max-width: 860px) 90vw, 430px"
          />
          <span className="story-art-ring" aria-hidden="true" />
          <span className="story-art-leaf leaf-one" aria-hidden="true" />
          <span className="story-art-leaf leaf-two" aria-hidden="true" />
          <span className="story-art-flower" aria-hidden="true">
            <Flower2 size={92} strokeWidth={1.2} />
          </span>
          <span className="story-art-note" aria-hidden="true">
            a little color
            <br />
            goes a long way
          </span>
        </div>
        <div className="story-copy">
          <div className="section-label"><span>01</span> BEHIND THE CRAFT TABLE</div>
          <h2>
            A happy little
            <br />
            <em>creative corner.</em>
          </h2>
          <p>
            My craft table is a place for trying things, following a curious
            idea, and seeing what happens. I’m an artist and YouTube creator
            who finds joy in the whole process—from the first sketch to the
            final little detail.
          </p>
          <p>
            This portfolio brings together home decor, Laddu Gopal outfits,
            paper crafts, clay models, paintings and wearable art. Every piece
            begins with imagination and is made to feel personal, playful and
            full of heart.
          </p>
          <Link className="text-button" href="/crafts">
            Explore my work <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <section className="values-section">
        <div className="section-heading" data-reveal>
          <div>
            <div className="section-label"><span>02</span> MY CREATIVE NOTES</div>
            <h2>
              How I like
              <br />
              <em>to create.</em>
            </h2>
          </div>
          <p>Simple ideas, thoughtful details, and plenty of room to play.</p>
        </div>
        <div className="values-grid">
          {values.map(({ icon: Icon, title, text }, index) => (
            <article
              className={`value-card value-card-${index + 1}`}
              data-reveal
              key={title}
            >
              <span className="value-number" aria-hidden="true">0{index + 1}</span>
              <span className="value-icon">
                <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-cta" data-reveal>
        <div className="about-cta-panel">
          <span className="about-cta-sun" aria-hidden="true" />
          <p>Curious what’s on the craft table?</p>
          <Link className="button button-primary" href="/crafts">
            Explore the crafts <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
