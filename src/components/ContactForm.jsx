export default function ContactSection() {
  return (
    <div
      className="glass-card contact-image-card"
      style={{
        padding: 36,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <img
        src="/images/contactus11.png"
        alt="Contact Us"
        style={{
          width: "100%",
          maxWidth: "600px",
          height: "auto",
          borderRadius: "16px",
        }}
      />
    </div>
  );
}