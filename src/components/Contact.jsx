import { Mail, Contact2, Instagram } from "lucide-react";
import Reveal from "./Reveal.jsx";
import ContactForm from "./ContactForm.jsx";

export default function Contact() {
  return (
    <section className="sec contact" id="contact">
      <style>{`
        .contact h2 {
          font-family: var(--display);
          font-weight: 400;
          text-transform: uppercase;
          font-size: clamp(32px, 5vw, 64px);
          line-height: 0.96;
          margin-top: 4px;
        }

        .contact .hi {
          background: var(--accent);
          color: var(--accent-ink);
          padding: 0 8px;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
          margin-top: 20px;
        }

        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 44px;
          }
        }

        .contact-info-rows {
          display: flex;
          flex-direction: column;
          gap: 34px;
          margin: 30px 0 0;
        }

        .info-row {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .info-icon {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          flex-shrink: 0;
          background: var(--surface);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text);
          box-shadow: var(--shadow);
        }

        .info-line {
          width: 56px;
          height: 1px;
          background: var(--border);
          flex-shrink: 0;
        }

        @media (max-width: 480px) {
          .info-line {
            width: 28px;
          }
        }

        .info-text {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .info-title {
          font-family: var(--display);
          font-weight: 400;
          text-transform: uppercase;
          font-size: 22px;
          letter-spacing: 0.01em;
        }

        .info-emails {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .info-emails a {
          font-size: 14.5px;
          color: var(--text-muted);
          transition: color 0.2s ease;
        }

        .info-emails a:hover {
          color: var(--accent-text);
        }

        .pill-btn {
          margin-top: 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: var(--display);
          font-weight: 400;
          text-transform: uppercase;
          font-size: 13px;
          letter-spacing: 0.03em;
          border: 1.5px solid var(--text);
          border-radius: 999px;
          padding: 12px 30px;
          width: fit-content;
          transition: all 0.25s ease;
        }

        .pill-btn:hover {
          background: var(--text);
          color: var(--bg);
        }

        .contact-socials {
          display: flex;
          gap: 14px;
          margin-top: 38px;
        }

        .contact-socials a {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          transition: all 0.25s ease;
        }

        .contact-socials a:hover {
          border-color: var(--accent);
          color: var(--accent-text);
          transform: translateY(-2px);
        }

        .behance-icon {
          font-family: Arial, sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -1px;
          line-height: 1;
        }
      `}</style>

      <Reveal
        className="eyebrow"
        as="div"
        style={{
          color: "var(--accent-text)",
          marginBottom: 8,
        }}
      >
        <span className="n">06</span>CONTACT
      </Reveal>

      <div className="contact-grid">

        {/* Left column: heading, contact information and socials */}
        <div>
          <Reveal>
            <h2>
              Have a screen
              <br />
              that needs to <span className="hi">work?</span>
            </h2>
          </Reveal>

          <Reveal delay={80}>
            <div className="contact-info-rows">

              {/* Email */}
              <div className="info-row">
                <div className="info-icon">
                  <Mail size={20} />
                </div>

                <div className="info-line" />

                <div className="info-text">
                  <div className="info-title">Email</div>

                  <div className="info-emails">
                    <a href="mailto:contact.asukaforge@gmail.com">
                      contact.asukaforge@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="info-row">
                <div className="info-icon">
                  <Contact2 size={20} />
                </div>

                <div className="info-line" />

                <div className="info-text">
                  <div className="info-title">
                    Fill our contact form
                  </div>

                  <a
                    href="https://forms.gle/dVL6L32N5YseCccj9"
                    className="pill-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Contact Us
                  </a>
                </div>
              </div>

            </div>
          </Reveal>

          {/* Social Media */}
          <Reveal delay={140}>
            <div className="contact-socials">

              {/* Instagram */}
              <a
                href="https://www.instagram.com/asuka_designforge/"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={17} />
              </a>

              {/* Behance */}
              <a
                href="https://www.behance.net/asuka_design"
                aria-label="Behance"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="behance-icon">Bē</span>
              </a>

            </div>
          </Reveal>
        </div>

        {/* Right column: Contact Form */}
        <Reveal delay={150}>
          <ContactForm />
        </Reveal>

      </div>
    </section>
  );
}

