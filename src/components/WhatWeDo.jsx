import { Search, PenTool, Smartphone, Layers, Code2 } from "lucide-react";
import Reveal from "./Reveal.jsx";

const SERVICES = [
  { n: "01", name: "UX Research", desc: "Interviews, flow mapping & usability audits.", icon: Search },
  { n: "02", name: "UI Design", desc: "Type, color & layout systems, done with intent.", icon: PenTool },
  { n: "03", name: "Prototyping", desc: "Interactive, testable, before a line of code.", icon: Smartphone },
  { n: "04", name: "Design Systems", desc: "Components & patterns that scale with you.", icon: Layers },
  { n: "05", name: "Web & App Design", desc: "End-to-end, responsive, dev-ready.", icon: Code2 },
];

export default function WhatWeDo() {
  return (
    <section className="sec sec-alt whatwedo" id="services">
      <style>{`
        .whatwedo {
          background: var(--bg-alt);
        }

        .www-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 30px;
          flex-wrap: wrap;
          margin-bottom: 44px;
        }

        .www-top h2 {
          font-family: var(--display);
          font-weight: 400;
          text-transform: uppercase;
          font-size: clamp(30px, 4.4vw, 54px);
          line-height: 0.96;
        }

        .www-top h2 .hi {
          background: var(--accent);
          color: var(--accent-ink);
          padding: 0 8px;
        }

        .www-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border);
        }

        @media (max-width: 980px) {
          .www-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

       @media (max-width: 560px) {
  .www-top {
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 24px;
    margin-bottom: 32px;
  }

  .www-top h2 {
    width: 100%;
    max-width: 100%;
    font-size: clamp(30px, 8.5vw, 42px);
    line-height: 0.98;
    margin: 0;
  }

  .www-top h2 .hi {
    display: inline-block;
    padding: 0 5px;
  }

  .www-grid {
    grid-template-columns: 1fr;
  }
}

        .www-card {
          background: var(--bg-alt);
          padding: 26px 22px;
          min-height: 230px;
          display: flex;
          flex-direction: column;
          transition: background 0.3s ease;
        }

        .www-card:hover {
          background: var(--surface-2);
        }

        .www-num {
          font-family: var(--mono);
          font-size: 11px;
          color: var(--accent-text);
          letter-spacing: 0.06em;
        }

        /* ✅ FIX: remove auto push */
        .www-icon {
          width: 36px;
          height: 36px;
          border: 1px solid var(--border);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-text);
          margin: 16px 0 20px;
        }

        /* ✅ FIX: equal title height */
        .www-name {
          font-family: var(--display);
          font-weight: 400;
          text-transform: uppercase;
          font-size: 19px;
          margin-top: 0;
          min-height: 48px;
        }

        .www-desc {
          font-size: 12.5px;
          color: var(--text-muted);
          line-height: 1.55;
          margin-top: 8px;
        }
      `}</style>

      {/* HEADER */}
      <div className="www-top">
        <Reveal className="eyebrow" as="div">
          <span className="n">01</span> — WHAT WE DO
        </Reveal>

        <Reveal>
          <h2>
            We turn ideas into <span className="hi">interfaces.</span>
          </h2>
        </Reveal>
      </div>

      {/* GRID */}
      <div className="www-grid">
        {SERVICES.map((s, i) => {
          const Icon = s.icon;

          return (
            <Reveal key={s.n} delay={i * 60}>
              <div className="www-card">

                <div className="www-num">{s.n}</div>

                <div className="www-icon">
                  <Icon size={16} />
                </div>

                <div className="www-name">
                  {s.name}
                </div>

                <div className="www-desc">
                  {s.desc}
                </div>

              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}