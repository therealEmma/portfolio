import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { ContactLinks } from "../utils/helpers";

type HeaderProps = { theme: string; toggleTheme: () => void };

function Header({ theme, toggleTheme }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
      <header className="masthead" onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}><div className="shell nav-row">
        <Link className="brand" to="/" aria-label="Ozegbe Emmanuel, home"><span className="monogram" aria-hidden="true">oe<span>.</span></span><span>Ozegbe Emmanuel</span></Link>
        <button ref={trigger} className="menu-toggle" type="button" aria-label="Main menu"
          aria-controls="site-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <FiX aria-hidden="true"/> : <FiMenu aria-hidden="true"/>}
        </button>
        <nav id="site-nav" aria-label="Main navigation" data-open={open} onClick={() => setOpen(false)}>
          <NavLink end to="/">Home</NavLink><NavLink to="/work">Work</NavLink><NavLink to="/resume">Résumé</NavLink><NavLink to="/contact">Contact</NavLink>
        </nav>
        <button className="theme-switch" type="button" onClick={toggleTheme} aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"} title={theme === "dark" ? "Use light theme" : "Use dark theme"}>{theme === "dark" ? <FiSun/> : <FiMoon/>}</button>
      </div></header>
  );
}

export default function Main({ children, theme, toggleTheme }: HeaderProps & {children: ReactNode}) {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <div className="site" data-theme={theme}>
      <a className="skip" href="#main">Skip to content</a>
      <Header key={pathname} theme={theme} toggleTheme={toggleTheme}/>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer><div className="shell footer-row"><Link to="/" className="footer-name">Ozegbe Emmanuel<span>.</span></Link><div>{ContactLinks.map(link => <a href={link.link} key={link.id}>{link.name === "github" ? "GitHub" : "Email"}</a>)}<a href="https://www.linkedin.com/in/emmanuel-ozegbe-11a7bb25b/">LinkedIn</a></div></div></footer>
    </div>
  );
}
