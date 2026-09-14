import Reveal from "./Reveal.jsx";

const PILLARS = [
  { k: "Principle 01", v: "Clarity first", p: "If a user has to think twice, we've already failed. Every screen has one job, done clearly." },
  { k: "Principle 02", v: "Beauty with purpose", p: "Aesthetic choices support the experience — never the other way around." },
  { k: "Principle 03", v: "Tested, not assumed", p: "We validate flows with real users before calling a design finished." },
];

export default function VisionMission() {
  return (
    <section className="sec sec-alt" id="vision">
      <style>{`
        .vm-grid{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--border);border:1px solid var(--border);}
        @media(max-width:820px){.vm-grid{grid-template-columns:1fr;}}
        .vm-card{background:var(--bg-alt);padding:46px 40px;position:relative;transition:background .45s ease;}
        .vm-mark{font-family:var(--display);font-weight:400;font-size:14px;letter-spacing:0.14em;color:var(--accent-text);margin-bottom:16px;text-transform:uppercase;}
        .vm-card h3{font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(24px,2.6vw,33px);line-height:1.06;margin-bottom:18px;}
        .vm-card h3 em{font-style:normal;color:var(--accent-text);}
        .vm-card p{font-size:15.5px;line-height:1.75;color:var(--text-muted);max-width:44ch;}
        .vm-pillars{display:flex;gap:1px;background:var(--border);border:1px solid var(--border);border-top:none;}
        @media(max-width:820px){.vm-pillars{flex-direction:column;}}
        .pillar{background:var(--bg-alt);flex:1;padding:28px 30px;transition:background .45s ease, transform .3s ease;}
        .pillar:hover{transform:translateY(-3px);}
        .pillar .k{font-family:var(--mono);font-size:10.5px;letter-spacing:.09em;text-transform:uppercase;color:var(--accent-text);margin-bottom:9px;}
        .pillar .v{font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:19px;margin-bottom:7px;}
        .pillar p{font-size:13px;color:var(--text-muted);line-height:1.6;}
      `}</style>

      <Reveal className="sec-head">
        <div className="eyebrow">
          <span className="n">03</span> — WHY WE EXIST
        </div>
        <h2>
          Design that looks right
          <br />
          and works right.
        </h2>
      </Reveal>

      <Reveal>
        <div className="vm-grid">
          <div className="vm-card">
            <div className="vm-mark">Vision</div>
            <h3>
              A world where <em>every</em> digital product feels as good as it looks.
            </h3>
            <p>
              We want to be the studio brands trust when the interface has to work as hard as the idea behind it —
              where beautiful UI and effortless UX are never treated as two different jobs.
            </p>
          </div>
          <div className="vm-card">
            <div className="vm-mark">Mission</div>
            <h3>
              Craft interfaces that are beautiful <em>because</em> they're usable.
            </h3>
            <p>
              We design and build UI/UX that balances visual craft with real usability — every screen researched,
              every flow tested, every pixel placed with intent. Not decoration. Design that earns its place.
            </p>
          </div>
        </div>

        <div className="vm-pillars">
          {PILLARS.map((p) => (
            <div className="pillar" key={p.k}>
              <div className="k">{p.k}</div>
              <div className="v">{p.v}</div>
              <p>{p.p}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
