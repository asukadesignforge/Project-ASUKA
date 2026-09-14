import logo from "../assets/IMG1.png";

export default function Logo({ size = 34 }) {
  return (
    <img
      src={logo}
      alt="Asuka Designforge logo"
      style={{
        height: size,
        width: "auto",
        // the source logo is black-on-white; invert it so it reads
        // correctly on both the dark header and light theme
        filter: "var(--logo-filter, none)",
      }}
    />
  );
}
