import { useState } from "react";


const EMPTY = { name: "", designation: "", message: "" };
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
export default function TestimonialForm({ onSubmitted, onAdminTrigger }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [justSubmitted, setJustSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setValues((v) => ({ ...v, [field]: val }));
    setErrors((er) => (er[field] ? { ...er, [field]: undefined } : er));
    if (justSubmitted) setJustSubmitted(false);
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.message.trim()) next.message = "Please describe your experience.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const adminCommand = values.message.trim().toLowerCase();

if (adminCommand === "asuka-admin") {
  setValues(EMPTY);
  setErrors({});
  setJustSubmitted(false);

  if (onAdminTrigger) {
    onAdminTrigger();
  }

  return;
}

  if (!validate()) return;

  try {
    const response = await fetch(
      `${API_BASE_URL}/api/testimonials`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          designation: values.designation.trim(),
          message: values.message.trim(),
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      setErrors({
        submit: data.message || "Failed to submit your feedback.",
      });
      return;
    }

    if (data.testimonial && onSubmitted) {
  onSubmitted(data.testimonial);
}

window.dispatchEvent(
  new Event("testimonialsUpdated")
);

    setValues(EMPTY);
    setErrors({});
    setJustSubmitted(true);

    document
      .getElementById("testimonials")
      ?.scrollIntoView({ behavior: "smooth" });
  } catch (error) {
    console.error("Testimonial submission error:", error);

    setErrors({
      submit: "Unable to connect to the server. Please try again.",
    });
  }
};

  return (
    <div className="glass-card testimonial-form-card" style={{ padding: 36 }}>
      <style>{`
        .testimonial-form-card .form-eyebrow{
          font-family: var(--mono);
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--accent-text);
          margin-bottom: 8px;
        }
        .testimonial-form-card h3{
          font-family: var(--display);
          font-weight: 400;
          text-transform: uppercase;
          font-size: clamp(22px, 2.6vw, 28px);
          line-height: 1.05;
          margin: 0 0 22px;
        }
        .testimonial-submit{
          border: 1.5px solid var(--text);
          border-radius: 999px;
          justify-content: center;
          background: var(--accent);
          color: var(--accent-ink);
          border-color: var(--accent);
        }
        .testimonial-submit:hover{
          filter: brightness(1.08);
          transform: translateY(-2px);
          box-shadow: 0 10px 24px var(--accent-glow);
        }
      `}</style>

      <div className="form-eyebrow">Share your feedback</div>
      <h3>Tell us how we did</h3>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className={`form-group ${errors.name ? "has-error" : ""}`}>
          <label className="form-label" htmlFor="testi-name">
            Name *
          </label>
          <input
            id="testi-name"
            className="form-input"
            type="text"
            placeholder="Your name"
            value={values.name}
            onChange={handleChange("name")}
          />
          <span className="form-error-msg">{errors.name}</span>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="testi-role">
            Designation
          </label>
          <input
            id="testi-role"
            className="form-input"
            type="text"
            placeholder="ex: Founder of XYZ (optional)"
            value={values.designation}
            onChange={handleChange("designation")}
          />
        </div>

        <div className={`form-group ${errors.message ? "has-error" : ""}`}>
          <label className="form-label" htmlFor="testi-message">
            Describe our service *
          </label>
          <textarea
            id="testi-message"
            className="form-textarea"
            placeholder="Tell us what went well, what didn't — the honest version helps us most."
            value={values.message}
            onChange={handleChange("message")}
          />
          <span className="form-error-msg">{errors.message}</span>
        </div>

        <button type="submit" className="btn testimonial-submit">
  Submit feedback
</button>

{errors.submit && (
  <div className="form-status visible">
    {errors.submit}
  </div>
)}

<div className={`form-status ${justSubmitted ? "visible success" : ""}`}>
  Thank you! Your feedback has been submitted .
</div>
      </form>
    </div>
  );
}
