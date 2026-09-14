import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal.jsx";

export default function ClosingCTA() {
  return (
    <section className="closing-cta">
      <style>{`
        .closing-cta{background:var(--accent); color:var(--accent-ink); padding:60px 7vw;}
        .cc-inner{display:flex;justify-content:space-between;align-items:center;gap:30px;flex-wrap:wrap;}
        .cc-inner h2{font-family:var(--display);font-weight:400;text-transform:uppercase;font-size:clamp(28px,4vw,46px);line-height:1;}
        .cc-sub{font-size:14.5px;margin-top:8px;opacity:.75;max-width:38ch;}
        .cc-inner .btn{border-color:var(--accent-ink); background:var(--accent-ink); color:var(--accent);}
        .cc-inner .btn:hover{filter:brightness(1.3);}
      `}</style>
      <Reveal className="cc-inner">
        <div>
          <h2>Let's create something extraordinary.</h2>
          <p className="cc-sub">Ready to bring your idea to life? Let's build an interface people actually enjoy using.</p>
        </div>
        <a href="#contact" className="btn">
          Start a project <ArrowRight size={15} />
        </a>
      </Reveal>
    </section>
  );
}
