import { Rocket, Puzzle, CheckCircle, Layout } from "lucide-react";
import Reveal from "./Reveal.jsx";

const STATS = [
  { icon: Rocket, value: "10+", label: "Projects shipped" },
  { icon: Puzzle, value: "15+", label: "Design problems explored" },
  { icon: CheckCircle, value: "10+", label: "Problems solved" },
  { icon: Layout, value: "80+", label: "Screens designed" },
];

export default function StatsBar() {
  return (
    <section className="statsbar">
      <style>{`
        .statsbar{background:var(--bg-alt);border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding:0 7vw;}
        .statsbar-inner{
          display:grid;grid-template-columns:repeat(4,1fr);
        }
        @media(max-width:760px){.statsbar-inner{grid-template-columns:repeat(2,1fr);}}
        .stat-item{
          display:flex;align-items:center;gap:14px;padding:36px 20px;
          border-right:1px solid var(--border);
        }
        .stat-item:last-child{border-right:none;}
        @media(max-width:760px){
          .stat-item:nth-child(2n){border-right:none;}
          .stat-item{border-bottom:1px solid var(--border);}
        }
        .stat-icon{width:42px;height:42px;border-radius:50%;background:var(--accent);color:var(--accent-ink);display:flex;align-items:center;justify-content:center;flex-shrink:0;}
        .stat-value{font-family:var(--display);font-weight:400;font-size:26px;text-transform:uppercase;line-height:1;}
        .stat-label{font-family:var(--mono);font-size:10.5px;letter-spacing:.05em;text-transform:uppercase;color:var(--text-muted);margin-top:5px;}
      `}</style>

      <Reveal className="statsbar-inner">
        {STATS.map((s) => {
          const Icon = s.icon;
          return (
            <div className="stat-item" key={s.label}>
              <div className="stat-icon">
                <Icon size={18} />
              </div>
              <div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
