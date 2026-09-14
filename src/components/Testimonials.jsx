import { useState, useEffect } from "react";
import Reveal from "./Reveal.jsx";
import TestimonialForm from "./TestimonialForm.jsx";

function initialFrom(name) {
  const trimmed = (name || "").trim();
  return trimmed ? trimmed[0].toUpperCase() : "?";
}

export default function Testimonials({ onAdminTrigger }) {
  const [testimonials, setTestimonials] = useState([]);


  const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

 useEffect(() => {
  const fetchTestimonials = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/testimonials`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch testimonials");
      }

      const data = await response.json();

      setTestimonials(data);
    } catch (error) {
      console.error("Error fetching testimonials:", error);
    }
  };

  fetchTestimonials();

const handleTestimonialsUpdated = () => {
  fetchTestimonials();
};

window.addEventListener(
  "testimonialsUpdated",
  handleTestimonialsUpdated
);

return () => {
  window.removeEventListener(
    "testimonialsUpdated",
    handleTestimonialsUpdated
  );
};
}, []);


  

  return (
    <section className="sec sec-alt" id="testimonials">
      <style>{`
        .t-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:1px;background:var(--border);border:1px solid var(--border);}
        @media(max-width:800px){.t-grid{grid-template-columns:1fr;}}
        .t-card{position:relative;background:var(--bg-alt);padding:32px 28px;transition:background .45s ease, transform .3s ease;}
        .t-card:hover{transform:translateY(-3px);}
        .t-quote{font-size:15px;line-height:1.7;}
        .t-quote .mark{color:var(--accent-text);font-family:var(--display);font-size:28px;line-height:0;position:relative;top:8px;}
        .t-who{display:flex;align-items:center;gap:13px;margin-top:20px;}
        .t-avatar{width:40px;height:40px;background:var(--accent);color:var(--accent-ink);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-weight:400;font-size:14px;clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%);flex-shrink:0;}
        .t-name{font-family:var(--display);font-weight:400;font-size:14.5px;text-transform:uppercase;}
        .t-role{font-family:var(--mono);font-size:10.5px;color:var(--text-muted);margin-top:2px;}
        .t-empty{
          border:1px dashed var(--border);
          border-radius:12px;
          padding:48px 28px;
          text-align:center;
          color:var(--text-muted);
          font-family:var(--mono);
          font-size:13px;
          letter-spacing:0.02em;
        }
        .t-head-row{
          display:flex;
          align-items:flex-end;
          justify-content:space-between;
          gap:16px;
          flex-wrap:wrap;
        }
        
      `}</style>

      <Reveal className="sec-head">
        <div className="t-head-row">
          <div>
            <div className="eyebrow">
              <span className="n">05</span> — TESTIMONIALS
            </div>
            <h2>What clients say.</h2>
          </div>

          
        </div>

        
      </Reveal>

      <Reveal>
        {testimonials.length === 0 ? (
          <div className="t-empty">
            No reviews yet — be the first client to share your feedback below.
          </div>
        ) : (
          <div className="t-grid">
            {testimonials.map((t) => (
              <div className="t-card" key={t.id}>
                

                

                <div className="t-quote">
                  <span className="mark">&ldquo;</span>
                  {t.message}
                </div>
                <div className="t-who">
                  <div className="t-avatar">{initialFrom(t.name)}</div>
                  <div>
                    <div className="t-name">{t.name}</div>
                    {t.designation ? <div className="t-role">{t.designation}</div> : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Reveal>
      <Reveal>
  <TestimonialForm
  onAdminTrigger={onAdminTrigger}
  onSubmitted={(newTestimonial) => {
    setTestimonials((current) => [
      newTestimonial,
      ...current,
    ]);
  }}
  
/>
</Reveal>
    </section>
  );
}
