import React from "react";
import {
  Activity, ArrowRight, Accessibility, BookOpen, CheckCircle2,
  FileCheck2, FileText, LockKeyhole, Menu, MessageCircle,
  Mic, Brain, Search, ShieldCheck, Stethoscope, X, AudioLines
} from "lucide-react";

import { Link } from "react-router-dom";

const workflow = [
  {
    stage: "STAGE 1 · ML",
    icon: <AudioLines />,
    title: "Machine Learning Analysis",
    subtitle: "Voice, symptoms & uploads",
    description:
      "Evaluates acoustic speech features, structured motor and non-motor symptom inputs, and uploaded files to generate a screening risk indicator."
  },
  {
    stage: "STAGE 2 · RAG",
    icon: <BookOpen />,
    title: "Knowledge Retrieval",
    subtitle: "Indexed clinical guidelines",
    description:
      "Retrieves relevant passages from curated Parkinson's disease clinical guidelines, peer-reviewed papers, and patient education references."
  },
  {
    stage: "STAGE 3 · LLM",
    icon: <MessageCircle />,
    title: "Grounded AI Explanation",
    subtitle: "Plain language with citations",
    description:
      "Synthesizes your screening summary and answers follow-up questions in clear language, linking every claim to its retrieved source citation."
  }
];

const features = [
  {
    icon: <FileCheck2 />,
    tone: "green",
    title: "Guided Screening Support",
    subtitle: "Multi-step intake & validation",
    description:
      "Save progress as you go, record or upload voice samples, and complete validated symptom checks with accessible controls.",
    link: "Open screening wizard",
    href: "#screening"
  },
  {
    icon: <Brain />,
    tone: "terracotta",
    title: "Transparent AI Explanations",
    subtitle: "Understand what influenced your result",
    description:
      "See which voice and symptom factors contributed most to your screening summary, plus a downloadable PDF report for your doctor.",
    link: "View methodology",
    href: "#how-it-works"
  },
  {
    icon: <Search />,
    tone: "green",
    title: "Cited Knowledge Retrieval",
    subtitle: "AI Knowledge Assistant & Hub",
    description:
      "Ask caregiver or symptom questions in plain English and inspect the exact research paper or clinical guideline behind each answer.",
    link: "Browse Knowledge Hub",
    href: "#knowledge-hub"
  }
];

function Logo({ footer = false }) {
  return (
    <a className={`brand ${footer ? "brand-footer" : ""}`} href="#home" aria-label="ClarityPD home">
      <span className="brand-icon"><Activity size={21} strokeWidth={2.2} /></span>
      <span>ClarityPD</span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Logo />
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
          <a className="active" href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#screening" onClick={closeMenu}>Screening</a>
          <a href="#knowledge-hub" onClick={closeMenu}>Knowledge Hub</a>
        </nav>
        <div className="nav-actions">
          <Link to="/login" className="login-link"> Login </Link>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero section-shell">
      <div className="hero-copy">
        <div className="eyebrow-pill">
          <ShieldCheck size={15} />
          <span>Hybrid ML + RAG + LLM Screening Support</span>
        </div>
        <h1>Where acoustic biomarkers meet verified medical knowledge</h1>
        <p className="hero-description">
          ClarityPD helps patients and caregivers organize voice recordings,
          symptom observations, and clinical uploads into a clear screening
          summary—backed by peer-reviewed Parkinson's research citations.
        </p>
        <div className="hero-buttons">
          <a className="button button-primary" href="#screening">
            <Mic size={19} /> Start Screening
          </a>
          <a className="button button-secondary" href="#how-it-works">
            See How It Works
          </a>
        </div>
        <div className="trust-points">
          <span><LockKeyhole size={17} /> Consent-first data handling</span>
          <span><BookOpen size={17} /> Cited clinical sources</span>
          <span><Accessibility size={17} /> Guided multi-step intake</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-image-frame">
          <img
            src="https://lh3.googleusercontent.com/aida/ALJJyrBkspqPgfA8bFuoXmfdthcsoLDK_t5W9OhZUoyb-A9TkvzLsGZwDWtnY4TqIz_oYAHRJiU15YA9jEa3gKWj3P8spo7nXK1e42oq5mm8IBIqbLImuqqiJg3Uix0YGGqZGg3H43RxV8bnQI_qCwmI6YVEOYS71OxVwNFjiRDPlqMz446u8JHRNvisOg0Lm-Z41kxI9sPD4tbuRmeNqsyNq0iS8vub2lkTfUGsCoNGSrAWY77PUqTi2fJ0c2YbSg"
            alt="Calm sunlit desk with a tablet showing acoustic soundwaves and botanical leaves"
          />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-band">
      <div className="section-shell about-grid">
        <div className="section-heading">
          <span className="section-kicker">About the platform</span>
          <h2>Designed to make early screening support understandable</h2>
        </div>
        <div className="about-copy">
          <p className="lead">
            Noticing subtle voice changes, hand stiffness, or sleep shifts can
            feel unsettling when you are unsure what to track before a
            neurology visit. ClarityPD brings structured machine learning
            screening together with an evidence-grounded knowledge assistant.
          </p>
          <p>
            Instead of returning an opaque score, the platform pairs pattern
            analysis from your voice, symptom answers, and uploaded records
            with plain-language explanations anchored in peer-reviewed
            Parkinson's literature—so you and your caregiver can prepare
            informed questions for a clinician.
          </p>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="section-shell section-space">
      <div className="section-intro">
        <span className="section-kicker">How it works</span>
        <h2>From your screening inputs to cited clinical explanations</h2>
        <p>Three coordinated stages keep predictions transparent and grounded in verified medical literature.</p>
      </div>
      <div className="card-grid">
        {workflow.map((item) => (
          <article className="info-card workflow-card" key={item.stage}>
            <div className="card-topline">
              <span className="icon-tile muted-icon">{item.icon}</span>
              <span className="stage-label">{item.stage}</span>
            </div>
            <div>
              <h3>{item.title}</h3>
              <p className="card-subtitle">{item.subtitle}</p>
            </div>
            <p className="card-description">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="knowledge-hub" className="section-band">
      <div className="section-shell section-space">
        <div className="section-intro">
          <span className="section-kicker">Core capabilities</span>
          <h2>Built for clarity at every step</h2>
        </div>
        <div className="card-grid">
          {features.map((feature) => (
            <article className="info-card feature-card" key={feature.title}>
              <div className="feature-content">
                <span className={`icon-tile feature-icon ${feature.tone}`}>{feature.icon}</span>
                <div>
                  <h3>{feature.title}</h3>
                  <p className="card-subtitle">{feature.subtitle}</p>
                </div>
                <p className="card-description">{feature.description}</p>
              </div>
              <a className="text-link" href={feature.href}>
                {feature.link} <ArrowRight size={17} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Disclaimer() {
  return (
    <section className="section-shell disclaimer-section">
      <div className="disclaimer" role="alert">
        <Stethoscope size={25} />
        <div>
          <h2>Medical Disclaimer: Screening support is not a diagnosis</h2>
          <p>
            ClarityPD is a research-driven screening support and educational
            platform. It does not provide a medical diagnosis, prescribe
            treatment, or replace a clinical examination. Always consult a
            qualified neurologist or healthcare professional regarding any
            symptoms or screening results.
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell">
        <div className="footer-main">
          <div className="footer-about">
            <Logo footer />
            <p>
              A hybrid Machine Learning and Retrieval-Augmented Generation
              platform for Parkinson's disease screening support.
            </p>
          </div>
          <div className="footer-column">
            <h3>Platform</h3>
            <a href="#home">Home</a>
            <a href="#about">About & Methodology</a>
            <a href="#screening">Screening Wizard</a>
            <a href="#knowledge-hub">Knowledge Hub</a>
          </div>
          <div className="footer-column">
            <h3>References</h3>
            <a href="#references">MDS-UPDRS Guidelines</a>
            <a href="#references">Acoustic Biomarker Studies</a>
            <a href="#references">RAG Clinical Corpus</a>
          </div>
          <div className="footer-column contact-column">
            <h3>Team & Contact</h3>
            <p>ClarityPD Interdisciplinary Research Team</p>
            <a className="email-link" href="mailto:support@claritypd.org">support@claritypd.org</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 ClarityPD Research Team. All rights reserved.</p>
          <p>For screening support and educational use only.</p>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <Features />
        <Disclaimer />
      </main>
      <Footer />
    </>
  );
}