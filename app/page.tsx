import { LeadCapture } from "@/components/LeadCapture";

const included = [
  ["01", "Story Bank Templates", "Find the moments that already show how you work, think, and grow."],
  ["02", "Answer Builder", "Shape your experience into clear answer outlines you can make your own."],
  ["03", "Follow-Up Templates", "Send a thoughtful, professional note without overthinking the blank page."],
  ["04", "Interview-Prep Tracker", "Keep roles, research, stories, and next steps in one calm place."],
  ["05", "Quick-Start Guide", "Know exactly where to begin when the interview is coming up fast."],
];

const faqs = [
  ["Who is Interview Vault for?", "It is made for early-career candidates—from students and recent graduates to people preparing for their next foundational role."],
  ["Is this a set of scripts to memorize?", "No. The system helps you organize real examples into flexible outlines, so your answers still sound like you."],
  ["What format is it delivered in?", "Interview Vault is a one-time digital download. The final delivery format will be shared when checkout opens."],
  ["Will this get me hired?", "No product can promise an outcome. Interview Vault is practical preparation for expressing the experience you already have."],
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Interview Vault home"><span className="brand-mark" aria-hidden="true" /><span>Interview<br /><em>Vault</em></span></a>
          <div className="nav-links"><a href="#inside">Inside the vault</a><a href="#framework">The framework</a><a href="#faq">FAQ</a></div>
          <a className="button button-small" href="#offer">Get Interview Vault <span aria-hidden="true">↗</span></a>
        </nav>

        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">A practical interview-prep system</p>
            <h1>Your experience is there.<br /><span>Find the right words.</span></h1>
            <p className="hero-lede">Interview Vault helps early-career candidates turn real experience into clear, flexible answers—not memorized scripts.</p>
            <div className="hero-actions"><a className="button" href="#offer">Explore the system <span aria-hidden="true">↓</span></a><a className="text-link" href="#answer-map">Start with a free Answer Map <span aria-hidden="true">→</span></a></div>
            <p className="microcopy">One-time digital system · $39 · Built for real conversations</p>
          </div>
          <div className="door-scene" aria-label="A quiet open doorway, representing preparation and opportunity">
            <div className="glow" /><div className="arch arch-outer" /><div className="arch arch-inner" /><div className="path" />
            <p>Clear stories.<br /><span>Your voice.</span></p>
          </div>
        </div>
      </section>

      <section className="intro section container">
        <p className="eyebrow blue">Good interviews are not performances.</p>
        <div className="intro-grid"><h2>You do not need a perfect past.<br />You need a way to see what is already there.</h2><div><p>Jobs, group projects, campus work, volunteering, difficult classes—your experience holds more evidence than it may feel like right now.</p><p>Interview Vault gives those moments a simple structure, so you can walk in prepared to think, adapt, and speak clearly.</p></div></div>
      </section>

      <section className="included section" id="inside"><div className="container"><div className="section-heading"><p className="eyebrow blue">Inside Interview Vault</p><h2>A calm system for the questions that matter.</h2><p>Everything is designed to reduce the scramble before an interview and help you prepare from your own real experience.</p></div><div className="included-grid">{included.map(([number, title, text]) => <article className="include-card" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p><div className="card-arrow" aria-hidden="true">↗</div></article>)}</div></div></section>

      <section className="framework section container" id="framework"><div className="framework-visual"><div className="vault-outline"><span className="keyhole" /></div><div className="framework-line line-one" /><div className="framework-line line-two" /><div className="framework-tag tag-one">Your real experience</div><div className="framework-tag tag-two">A clear throughline</div><div className="framework-tag tag-three">A flexible answer</div></div><div className="framework-copy"><p className="eyebrow blue">The framework</p><h2>Open the story.<br />Keep the substance.</h2><ol><li><span>01</span><div><h3>Collect</h3><p>Notice the moments you can draw from—big or small.</p></div></li><li><span>02</span><div><h3>Connect</h3><p>Find the actions, decisions, and skills inside each story.</p></div></li><li><span>03</span><div><h3>Communicate</h3><p>Build an outline that flexes with the question in front of you.</p></div></li></ol></div></section>

      <section className="benefits section"><div className="container"><p className="eyebrow">What changes when you prepare this way</p><div className="benefit-grid"><h2>Less guessing.<br /><span>More grounded answers.</span></h2><div className="benefit-list"><p><strong>A clearer starting point</strong> when “Tell me about yourself” makes your mind go blank.</p><p><strong>A repeatable process</strong> for new roles, new questions, and follow-ups.</p><p><strong>A voice that sounds like you</strong> because the words begin with your actual experience.</p></div></div></div></section>

      <section className="proof section container"><p className="eyebrow blue">Built with care, still earning its stories</p><div className="proof-heading"><h2>Founder-safe social proof, for now.</h2><p>Interview Vault is new. Rather than invent outcomes or testimonials, this space will hold verified customer feedback once it has been earned.</p></div><div className="proof-cards"><article><span className="placeholder-label">Future customer note</span><blockquote>“A verified customer story will live here after launch.”</blockquote></article><article><span className="placeholder-label">Future customer note</span><blockquote>“A verified customer story will live here after launch.”</blockquote></article><article><span className="placeholder-label">Future customer note</span><blockquote>“A verified customer story will live here after launch.”</blockquote></article></div></section>

      <section className="answer-map section" id="answer-map"><div className="container answer-map-grid"><div><p className="eyebrow">A useful place to start</p><h2>Get the free<br /><span>“Tell Me About Yourself”</span><br />Answer Map.</h2><p>Use this short map to find a simple, honest throughline for one of the most common interview questions.</p><div className="map-note"><span aria-hidden="true">↓</span><p>Join the list and we’ll record your request. The guide link will be shared when it is ready.</p></div></div><LeadCapture /></div></section>

      <section className="offer section container" id="offer"><div className="offer-card"><div><p className="eyebrow blue">Interview Vault</p><h2>Give your experience<br />a way through the door.</h2><p>A $39 one-time digital system for preparing clear, flexible answers with more calm and less second-guessing.</p></div><div className="purchase"><p className="price"><sup>$</sup>39 <span>one time</span></p><ul><li>Story Bank Templates</li><li>Answer Builder</li><li>Follow-Up Templates</li><li>Interview-Prep Tracker</li><li>Quick-Start Guide</li></ul><button className="button button-disabled" type="button" disabled>Checkout opening shortly <span aria-hidden="true">↗</span></button><p className="fine-print">Platform checkout will be added here once the product is available.</p></div></div></section>

      <section className="faq section container" id="faq"><p className="eyebrow blue">Questions, answered</p><h2>Before you step in.</h2><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></section>

      <footer><div className="container footer-content"><a className="brand" href="#top"><span className="brand-mark" aria-hidden="true" /><span>Interview<br /><em>Vault</em></span></a><p>Practical preparation for what’s next.</p><a href="mailto:team@onboarding-n977j44n-1783412103857.madethis.app">team@onboarding-n977j44n-1783412103857.madethis.app</a><span>© {new Date().getFullYear()} Interview Vault</span></div></footer>
    </main>
  );
}
