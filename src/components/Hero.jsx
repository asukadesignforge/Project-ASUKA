import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="sec hero" id="home">
      <style>{`
        .hero{padding-top:150px; padding-bottom:70px; overflow:hidden;}
        .hero-grid{display:grid;grid-template-columns:1.05fr 0.95fr;gap:50px;align-items:center;}
        @media(max-width:960px){.hero-grid{grid-template-columns:1fr;}}

        .hero-eyebrow{margin-bottom:16px;}
        .hero h1{
          font-family:var(--display);font-weight:400;text-transform:uppercase;
          font-size:clamp(38px,5.6vw,72px);line-height:0.98;letter-spacing:-0.01em;
        }
        .hero h1 .hi{
          background:var(--accent); color:var(--accent-ink); padding:0 10px; display:inline-block;
          box-decoration-break:clone; -webkit-box-decoration-break:clone;
        }
        .hero p.lead{font-size:clamp(15px,1.6vw,17px);color:var(--text-muted);max-width:44ch;margin-top:22px;line-height:1.65;}
        .hero-ctas{display:flex;gap:14px;flex-wrap:wrap;margin-top:32px;align-items:center;}
        .play-link{display:inline-flex;align-items:center;gap:10px;font-family:var(--mono);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--text);}
        .play-link .circ{width:34px;height:34px;border-radius:50%;border:1px solid var(--border);display:flex;align-items:center;justify-content:center;transition:all .3s ease;}
        .play-link:hover .circ{background:var(--accent);border-color:var(--accent);color:var(--accent-ink);}

        /* mockup panel: an abstract "screen" composition, not a literal photo */
        .mockup-wrap{position:relative;display:flex;align-items:center;justify-content:center;min-height:340px;}
        .mockup-blob{
          position:absolute; width:78%;aspect-ratio:1/1; border-radius:50%;
          background:radial-gradient(circle, var(--accent-soft) 0%, transparent 70%);
          animation: blob-float 7s ease-in-out infinite;
        }
        @keyframes blob-float{0%,100%{transform:translateY(0) scale(1);}50%{transform:translateY(-10px) scale(1.03);}}
        .laptop{
          position:relative; z-index:2; width:100%; max-width:440px;
          animation: laptop-in 1s cubic-bezier(.16,.8,.3,1) both;
        }
        @keyframes laptop-in{from{opacity:0;transform:translateY(24px) rotate(-1.5deg);}to{opacity:1;transform:translateY(0) rotate(-1.5deg);}}
        .screen{
          background:var(--surface); border:1px solid var(--border); border-radius:10px 10px 0 0;
          padding:12px 12px 0; box-shadow:var(--shadow);
        }
        .screen-bar{display:flex;gap:6px;padding-bottom:10px;}
        .screen-bar span{width:8px;height:8px;border-radius:50%;background:var(--border);}
        .screen-body{background:var(--bg-alt);border-radius:6px 6px 0 0;padding:20px;min-height:220px;}
        .screen-line{height:9px;border-radius:3px;background:var(--border);margin-bottom:10px;}
        .screen-line.w60{width:60%;}
        .screen-line.w40{width:40%;}
        .screen-line.accent{background:var(--accent);height:12px;width:70%;}
        .screen-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px;}
        .screen-cards div{aspect-ratio:1/0.8;border-radius:5px;background:var(--surface);border:1px solid var(--border);}
        .laptop-base{height:14px;background:var(--surface-2);border:1px solid var(--border);border-top:none;border-radius:0 0 12px 12px;}
        .laptop-base::after{content:'';display:block;width:60px;height:4px;background:var(--border);margin:0 auto;border-radius:2px;position:relative;top:5px;}
        .float-badge{
          position:absolute; z-index:3; background:var(--surface); border:1px solid var(--border);
          padding:12px 16px; border-radius:8px; box-shadow:var(--shadow); font-family:var(--mono);
          font-size:11px; letter-spacing:.05em; text-transform:uppercase; display:flex; align-items:center; gap:8px;
          animation: badge-in 1s cubic-bezier(.16,.8,.3,1) .3s both;
        }
        .float-badge .dot{width:7px;height:7px;border-radius:50%;background:var(--accent);}
        .badge-1{top:4%; left:-6%;}
        .badge-2{bottom:20%; right:-6%;}
        .badge-3{top:36%; right:-9%;}
        .badge-4{bottom:2%; left:2%;}
        @keyframes badge-in{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:translateY(0);}}
        @media(max-width:960px){.badge-1,.badge-2,.badge-3,.badge-4{display:none;}}
      `}</style>

      <div className="hero-grid">
        <div>
          <div className="eyebrow hero-eyebrow">
            <span className="n">ASUKA DESIGNFORGE - </span>Ideas · Visuals · Impact
          </div>
          <h1>
            We make interfaces
            <br />
            impossible to <span className="hi">confuse.</span>
          </h1>
          <p className="lead">
            Asuka Designforge is a UI/UX studio building interfaces, digital products and design systems for brands
            who want their product to feel as good as it looks — not just decorated, actually usable.
          </p>
          <div className="hero-ctas">
            <a href="#contact" className="btn btn-solid">
              Start a project <ArrowRight size={15} />
            </a>
            <a href="#work" className="play-link">
              <span className="circ">
                <Play size={13} />
              </span>
              Explore our work
            </a>
          </div>
        </div>

        <div className="mockup-wrap">
          <div className="mockup-blob" />
          <div className="float-badge badge-1">
            <span className="dot" />
            Design system
          </div>
          <div className="float-badge badge-2">
            <span className="dot" />
            98% usability score
          </div>
          <div className="float-badge badge-3">
            <span className="dot" />
            Pixel-perfect craft
          </div>
          <div className="float-badge badge-4">
            <span className="dot" />
            User-tested flows
          </div>
          <div className="laptop">
            <div className="screen">
              <div className="screen-bar">
                <span />
                <span />
                <span />
              </div>
              <div className="screen-body">
                <div className="screen-line accent" />
                <div className="screen-line w60" />
                <div className="screen-line w40" />
                <div className="screen-cards">
                  <div />
                  <div />
                  <div />
                </div>
              </div>
            </div>
            <div className="laptop-base" />
          </div>
        </div>
      </div>
    </section>
  );
}
