import { useState } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import Logo from "./Logo.jsx";

const NAV_LINKS = [
  ["Home", "#home"],
  ["Vision", "#vision"],
  ["What we do", "#services"],
  ["Work", "#work"],
  ["Process", "#process"],
  ["Contact", "#contact"],
];

export default function Header({ theme, onToggleTheme, scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <style>{`
        header{
          position:fixed;top:0;left:0;right:0;z-index:150;
          display:flex;align-items:center;justify-content:space-between;
          padding:20px 7vw; transition: all .4s cubic-bezier(.16,.8,.3,1);
          background:transparent; border-bottom:1px solid transparent;
        }
        header.scrolled{
          padding:13px 7vw; background:color-mix(in srgb, var(--bg) 78%, transparent);
          backdrop-filter:blur(14px); border-bottom:1px solid var(--border);
          box-shadow:var(--shadow);
        }
        .brand{display:flex;align-items:center;gap:11px;}
        .brand-name{font-family:var(--display);font-weight:400;font-size:17px;letter-spacing:0.02em;text-transform:uppercase;line-height:1;}
        .brand-name span{display:block;font-family:var(--mono);font-size:8.5px;letter-spacing:0.2em;color:var(--accent-text);font-weight:400;margin-top:3px;}
        nav.links{display:flex;flex:1;justify-content:flex-end;gap:24px;align-items:center;margin-right:28px;}
        nav.links a{font-family:var(--mono);font-size:11.5px;letter-spacing:0.09em;text-transform:uppercase;color:var(--text-muted);position:relative;padding:4px 0;transition:color .25s ease;}
        nav.links a:hover{color:var(--text);}
        nav.links a::after{content:'';position:absolute;bottom:0;left:0;width:0;height:1px;background:var(--accent);transition:width .3s cubic-bezier(.16,.8,.3,1);}
        nav.links a:hover::after{width:100%;}
        .nav-right{display:flex;align-items:center;gap:14px;flex-shrink:0;}
        .theme-btn{
          width:38px;height:38px;border-radius:50%;border:1px solid var(--border);
          display:flex;align-items:center;justify-content:center;color:var(--text);
          transition: border-color .25s ease, transform .4s cubic-bezier(.34,1.56,.64,1), background .25s ease;
        }
        .theme-btn:hover{border-color:var(--accent); transform:rotate(-14deg) scale(1.06);}
        .nav-cta{
          font-family:var(--mono);font-size:11.5px;letter-spacing:0.07em;text-transform:uppercase;
          border:1px solid var(--accent); padding:9px 17px; transition: all .25s ease;
        }
        .nav-cta:hover{background:var(--accent); color:var(--accent-ink);}
        .burger{display:none;width:38px;height:38px;align-items:center;justify-content:center;}
        @media(max-width:940px){
          nav.links{display:none;}
          .nav-cta{display:none;}
          .burger{display:flex;}
        }
        .mobile-menu{
  position:fixed;
  inset:0;
  z-index:300;
  width:100%;
  height:100%;
  background:var(--bg);
  display:flex;
  flex-direction:column;
  align-items:flex-start;
  justify-content:center;
  gap:26px;
  padding:90px 8vw 40px;
  overflow-y:auto;
  overflow-x:hidden;
  transform:translateY(-100%);
  transition:transform .5s cubic-bezier(.16,.8,.3,1);
}

.mobile-menu.open{
  transform:translateY(0);
}

.mobile-menu a{
  font-family:var(--display);
  font-weight:400;
  font-size:36px;
  text-transform:uppercase;
}

.mobile-menu .btn{
  margin-top:8px;
}

.mobile-close{
  position:absolute;
  top:18px;
  right:5vw;
  z-index:301;
  width:44px;
  height:44px;
  display:flex;
  align-items:center;
  justify-content:center;
  border:1px solid var(--border);
  border-radius:50%;
  color:var(--text);
  background:var(--bg);
  cursor:pointer;
}
       
      `}</style>

      <header className={scrolled ? "scrolled" : ""}>
        <div className="brand">
          <Logo />
          <div className="brand-name">
            ASUKA
            <span>DESIGNFORGE</span>
          </div>
        </div>

        <nav className="links">
          {NAV_LINKS.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-right">
          <button className="theme-btn" onClick={onToggleTheme} aria-label="Toggle dark or light mode">
            {theme === "dark" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <a href="#contact" className="nav-cta">
            Start a project
          </a>
          <button className="burger" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
          <X size={26} />
        </button>
        {NAV_LINKS.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
        <a href="#contact" className="btn btn-solid" onClick={() => setMenuOpen(false)}>
          Start a project
        </a>
      </div>
    </>
  );
}
