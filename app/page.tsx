import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { CraftGallery } from "./components/craft-gallery";
import "./page.css";
import StarBtn from "./components/BTN/StarBtn";
import YoutubeBtn from "./components/BTN/YoutubeBtn";
import paperCraftImage from "./Images/craft/papercraft.jpg";
import clayImage from "./Images/craft/clay.jpg";
import homeDecorativeImage from "./Images/craft/HomeDecrative.jpg";

const youtubeSearchUrl =
  "https://www.youtube.com/@CrafterRadhu";

export default function Home() {
  return (
    <main id="main-content">
      <section className="hero">
        <div className="hero-copy" data-reveal>
          <div className="hero-eyebrow">
            <span aria-hidden="true">✿</span>
            Handmade stories from my craft table
          </div>
          <h1>
            Little things,
            <br />
            <span>made with</span> <em>love</em>
          </h1>
          <p className="hero-description">
            Hello, I’m Radhu! I turn paper, paint, clay and a little bit of
            imagination into happy handmade things.
          </p>

          <div className="hero-actions">
            <StarBtn href="/crafts">Explore my crafts</StarBtn>
            <YoutubeBtn
              count="1.2k"
              href={youtubeSearchUrl}
              target="_blank"
              rel="noreferrer"
            >
              Subscribe
            </YoutubeBtn>
          </div>
         
        </div>

        <div className="hero-art" aria-label="A collage of Radhu's handmade crafts">
          <div className="hero-art-backdrop" aria-hidden="true" />
          <figure className="hero-craft-card hero-craft-main">
            <Image src={paperCraftImage} alt="Colorful handmade paper craft" fill priority sizes="(max-width: 560px) 58vw, 260px" />
            <figcaption>Paper magic</figcaption>
          </figure>
          <figure className="hero-craft-card hero-craft-clay">
            <Image src={clayImage} alt="Handmade clay creation" fill sizes="(max-width: 560px) 38vw, 170px" />
          </figure>
          <figure className="hero-craft-card hero-craft-decor">
            <Image src={homeDecorativeImage} alt="Handmade home decoration" fill sizes="(max-width: 560px) 38vw, 170px" />
          </figure>
          <span className="hero-art-note" aria-hidden="true">made slowly</span>
          <span className="hero-art-star hero-star-one" aria-hidden="true">✦</span>
          <span className="hero-art-star hero-star-two" aria-hidden="true">✳</span>
          <span className="hero-art-heart" aria-hidden="true">♡</span>
        </div>
       
      </section>

      <section className="intro-section home-intro" id="welcome" data-reveal>
        <div className="section-label">
          <span>01</span> A NOTE FROM RADHU
        </div>
        <div className="intro-content">
          <h2>
            Art is my happy place
            <Sparkles className="heading-flower" aria-hidden="true" />
          </h2>
          <p>
            I’m an artist and YouTube creator who loves making things by hand.
            From home decor and tiny Laddu Gopal outfits to paper flowers, clay
            models, paintings and wearable art, every project starts with
            curiosity and ends with a little more color in the world.
          </p>
          <Link className="text-button" href="/about">
            A little more about me <ArrowRight size={14} />
          </Link>
        </div>
        <span className="intro-stamp" aria-hidden="true">
          <span>MADE</span>
          <span>WITH</span>
          <strong>♡</strong>
        </span>
      </section>

      <section className="gallery-section home-gallery">
        <div className="section-heading" data-reveal>
          <div>
            <div className="section-label">
              <span>02</span> THE CRAFT SHELF
            </div>
            <h2>
              A little bit of
              <br />
              <em>everything.</em>
            </h2>
          </div>
          <p>
            Paper, paint, clay and a little imagination. Take a peek at some of
            the things on my craft table.
          </p>
        </div>
        <CraftGallery limit={4} />
        <div className="gallery-more">
          <Link className="button button-primary" href="/crafts">
            See every craft <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section className="contact-section home-contact" data-reveal>
        <div className="contact-sparkle" aria-hidden="true">
          ✳
        </div>
        <div className="section-label">
          <span>03</span> LET’S MAKE SOMETHING
        </div>
        <h2>
          Have an idea?
          <br />
          <em>Let’s make it real.</em>
        </h2>
        <p>
          For craft questions, custom ideas or just to say hello, I’d love to
          hear from you.
        </p>
        <Link className="button button-dark" href="/contact">
          Get in touch <ArrowUpRight size={15} />
        </Link>
        <span className="contact-flower flower-left" aria-hidden="true">
          ✿
        </span>
        <span className="contact-flower flower-right" aria-hidden="true">
          ❋
        </span>
      </section>
    </main>
  );
}
