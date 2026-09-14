import Logo from "./Logo.jsx";

export default function Footer() {
  return (
    <footer style={{ justifyContent: "space-between" }}>
      <style>{`
        .foot-brand{display:flex;align-items:center;gap:10px;}
        .foot-brand span{font-family:var(--display);font-weight:400;font-size:15px;text-transform:uppercase;color:var(--text);}
      `}</style>
      <div className="foot-brand">
        <Logo size={22} />
        <span>Asuka Designforge</span>
      </div>
      <span>© 2026 ASUKA DESIGNFORGE — Ideas · Visuals · Impact</span>
    </footer>
  );
}
