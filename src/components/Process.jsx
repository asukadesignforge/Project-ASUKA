import Reveal from "./Reveal.jsx";

const STEPS = [
  { n: "01", name: "Discover", desc: "Talk to real users, map the current flow, find where it breaks." },
  { n: "02", name: "Define", desc: "Turn research into a clear brief: what \u201cgood\u201d looks like here." },
  { n: "03", name: "Design", desc: "Wireframes, then high-fidelity UI, explored and refined." },
  { n: "04", name: "Demonstrate", desc: "Put it in front of real users before calling it finished." },
  { n: "05", name: "Deliver", desc: "Clean handoff files, specs, and a system engineering can build from." },
];

export default function Process() {
  return (
    <section className="sec sec-alt" id="process">
      <style>{`
        .process-track{position:relative;display:grid;grid-template-columns:repeat(5,1fr);gap:0;margin-top:16px;}
        .process-track::before{content:'';position:absolute;top:18px;left:0;right:0;height:1px;background:linear-gradient(90deg, var(--accent), transparent 100%);}
        @media(max-width:900px){.process-track{grid-template-columns:1fr;}.process-track::before{width:1px;height:100%;left:18px;top:0;background:linear-gradient(180deg,var(--accent),transparent);}}
        .p-step{position:relative;padding:0 24px 0 0;}
        @media(max-width:900px){.p-step{padding:0 0 46px 56px;}}
        .p-dot{width:37px;height:37px;background:var(--bg);border:1px solid var(--accent-text);color:var(--accent-text);font-family:var(--mono);font-size:11.5px;display:flex;align-items:center;justify-content:center;position:relative;z-index:2;margin-bottom:22px;transition:transform .3s cubic-bezier(.34,1.56,.64,1), background .3s ease, color .3s ease;}
        .p-step:hover .p-dot{transform:scale(1.15); background:var(--accent); color:var(--accent-ink);}
        @media(max-width:900px){.p-dot{position:absolute;left:0;top:-2px;margin:0;}}
        .p-name{font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:21px;margin-bottom:9px;}
        .p-desc{font-size:13px;color:var(--text-muted);line-height:1.6;max-width:23ch;}
      `}</style>

      <Reveal className="sec-head">
        <div className="eyebrow">
          <span className="n">04</span> — PROCESS
        </div>
        <h2>How a screen earns its place.</h2>
      </Reveal>

      <div className="process-track">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 90}>
            <div className="p-step">
              <div className="p-dot">{s.n}</div>
              <div className="p-name">{s.name}</div>
              <div className="p-desc">{s.desc}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
