import Link from "next/link";
import { ArrowUpRight, Heart, MessageCircle, Send, Youtube } from "lucide-react";
import "./page.css";

const youtubeSearchUrl = "https://www.youtube.com/results?search_query=Crafter+Radhu";

export const metadata = {
  title: "Contact | Crafter Radhu",
  description: "Say hello to Crafter Radhu and find her craft videos on YouTube.",
};

export default function ContactPage() {
  return (
    <main id="main-content" className="inner-page">
      <section className="contact-page-hero contact-art-hero">
        <div className="contact-hero-inner">
          <div className="contact-hero-copy" data-reveal>
            <div className="contact-kicker">
              <span className="contact-kicker-dot" />
              A little note goes a long way
            </div>
            <h1>
              Let’s make
              <br />
              <em>something lovely.</em>
            </h1>
            <p>
              Questions, custom ideas, or a peek at what you’re making? I’d
              love to hear from you. Drop by my YouTube corner and say hello.
            </p>
            <a
              className="contact-primary-link"
              href={youtubeSearchUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Youtube size={17} />
              Find me on YouTube
              <ArrowUpRight size={15} />
            </a>
            <span className="contact-handnote">P.S. I really do read your comments!</span>
          </div>

          <div className="letter-art" role="img" aria-label="An illustrated handmade letter with a flower stamp">
            <span className="letter-orbit orbit-one" aria-hidden="true" />
            <span className="letter-orbit orbit-two" aria-hidden="true" />
            <div className="letter-card">
              <div className="letter-card-top">
                <span>POSTCARD</span>
                <span className="letter-postmark">✳</span>
              </div>
              <div className="letter-stamp" aria-hidden="true">
                <span>✿</span>
                <small>MADE WITH LOVE</small>
              </div>
              <div className="letter-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="letter-signoff">
                <span>With a little</span>
                <strong>creative joy,</strong>
                <span>Radhu <Heart size={13} fill="currentColor" /></span>
              </div>
            </div>
            <div className="letter-envelope" aria-hidden="true">
              <div className="envelope-flap" />
              <Send className="envelope-send" size={27} strokeWidth={1.4} />
            </div>
            <span className="letter-caption" aria-hidden="true">sealed with a smile</span>
          </div>
        </div>
      </section>

      <section className="contact-options">
        <div className="contact-options-heading">
          <span className="contact-section-kicker">PICK UP A PEN</span>
          <h2>What’s on your mind?</h2>
          <p>Choose a little starting point and let’s get the conversation going.</p>
        </div>
        <article className="contact-option" data-reveal>
          <span className="contact-option-number">01 / SAY HI</span>
          <span className="contact-option-icon"><MessageCircle size={21} /></span>
          <div className="section-label"><span>01</span> CRAFT QUESTIONS</div>
          <h2>Let’s talk making.</h2>
          <p>
            Leave a comment on a craft video and tell me what you’re working
            on. I love seeing your ideas and creations.
          </p>
          <a href={youtubeSearchUrl} target="_blank" rel="noreferrer">
            Visit my YouTube <ArrowUpRight size={14} />
          </a>
        </article>
        <article className="contact-option" data-reveal>
          <span className="contact-option-number">02 / GET INSPIRED</span>
          <span className="contact-option-icon"><Heart size={21} /></span>
          <div className="section-label"><span>02</span> CUSTOM IDEAS</div>
          <h2>Dream it together.</h2>
          <p>
            Have an idea for a handmade piece? Share the details with me on
            YouTube and we can start a conversation.
          </p>
          <Link href="/crafts">
            Browse my work <ArrowUpRight size={14} />
          </Link>
        </article>
      </section>
    </main>
  );
}
