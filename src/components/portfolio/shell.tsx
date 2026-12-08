import { useEffect, useState } from "react";
import type { ReactElement, ReactNode } from "react";
import {
  ArrowDown,
  ArrowUp,
  BrainCircuit,
  Code2,
  Cpu,
  MapPin,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { navigation, profile } from "@/data/portfolio";
import { ResumeButton, SocialLinks } from "./shared";

export function PortfolioShell({ children }: { readonly children: ReactNode }): ReactElement {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    return () => {
      document.documentElement.classList.remove("dark");
    };
  }, [dark]);

  useEffect(() => {
    function updateActive(): void {
      let current = "home";
      for (const item of navigation) {
        const element = document.querySelector(`#${item.id}`);
        if (element !== null && element.getBoundingClientRect().top <= 160) {
          current = item.id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = "contact";
      }
      setActive(current);
    }
    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
    return () => {
      window.removeEventListener("scroll", updateActive);
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const element = [...elements].find((candidate) => candidate === entry.target);
            if (element !== undefined) {
              element.dataset["visible"] = "true";
            }
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 },
    );
    for (const element of elements) {
      element.dataset["visible"] = "false";
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
    };
  }, []);

  function closeMenu(): void {
    setMenuOpen(false);
  }

  return (
    <div className={dark ? "portfolio dark" : "portfolio light"}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container-main header-inner">
          <a href="#home" className="wordmark" aria-label="Akshay Pawar, home">
            <span className="logo-symbol">&lt;/&gt;</span>
            {profile.wordmark}
            <span className="text-primary">.</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a
                className="nav-link"
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <Button
              className="icon-button"
              variant="ghost"
              size="icon"
              onClick={() => {
                setDark((previous) => !previous);
              }}
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
              title={dark ? "Light theme" : "Dark theme"}
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </Button>
            <div className="header-resume">
              <ResumeButton header />
            </div>
            <Button
              className="mobile-toggle icon-button"
              variant="ghost"
              size="icon"
              onClick={() => {
                setMenuOpen((previous) => !previous);
              }}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={closeMenu}
                aria-current={active === item.id ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="container-main">
          <div className="footer-top">
            <div>
              <a href="#home" className="wordmark">
                <span className="logo-symbol">&lt;/&gt;</span>
                {profile.wordmark}
                <span className="text-primary">.</span>
              </a>
              <p className="footer-tagline">{profile.footer}</p>
            </div>
            <nav className="footer-nav" aria-label="Footer navigation">
              <a href="#about">About</a>
              <a href="#projects">Projects</a>
              <a href="#experience">Experience</a>
              <a href="#contact">Contact</a>
            </nav>
            <div className="flex text-muted-foreground">
              <SocialLinks />
            </div>
          </div>
          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} {profile.name}. All rights reserved.
            </p>
            <a href="#home">
              BACK TO TOP <ArrowUp size={13} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function Hero(): ReactElement {
  return (
    <>
      <section id="home" className="hero" aria-labelledby="hero-name">
        <div className="container-main hero-content">
          <div className="entrance">
            <p className="hero-eyebrow">
              <span className="status-dot" />
              COMPUTER SCIENCE GRADUATE · CLASS OF 2026
            </p>
            <p className="hero-greeting">Hello, I'm</p>
            <h1 id="hero-name" className="hero-name">
              {profile.name.split(" ").slice(0, -1).join(" ")}
              <span>{profile.name.split(" ").at(-1)}</span>
            </h1>
            <p className="hero-role">{profile.title}</p>
            <h2 className="hero-tagline">{profile.headline}</h2>
            <p className="hero-description">{profile.introduction}</p>
            <div className="hero-buttons">
              <Button variant="portfolio" asChild>
                <a href="#projects">
                  Explore My Projects <ArrowDown />
                </a>
              </Button>
              <ResumeButton />
            </div>
            <div className="hero-socials">
              <SocialLinks />
              <span className="social-divider" />
              <span className="hero-location">
                <MapPin size={12} />
                {profile.location}
              </span>
            </div>
          </div>
          <div
            className="hero-art entrance-art"
            aria-label="Akshay Pawar portrait and profile details"
          >
            <div className="orbit orbit-outer">
              <span className="orbit-cross" />
            </div>
            <div className="orbit orbit-middle" />
            <div className="orbit orbit-inner" />
            <div className="monogram-core">
              <img
                className="hero-portrait"
                src={profile.profileImageUrl}
                alt={`${profile.name} portrait`}
              />
            </div>
            <div className="float-label float-python">
              <Code2 />
              Python Developer
            </div>
            <div className="float-label float-ai">
              <BrainCircuit />
              AI Enthusiast
            </div>
            <div className="float-label float-code">
              <Cpu />
              Building with purpose
            </div>
            <p className="art-caption">
              <span className="status-dot" />
              LEARN. BUILD. ITERATE.
            </p>
          </div>
        </div>
        <div className="container-main hero-bottom">
          <span>A LITTLE CURIOSITY. A LOT OF POSSIBILITIES.</span>
          <a href="#about">
            SCROLL TO EXPLORE <ArrowDown size={13} />
          </a>
        </div>
      </section>
      <div className="focus-band">
        <div className="container-main focus-inner">
          <span className="focus-label">MY FOCUS</span>
          <span className="focus-item">
            <Code2 />
            Python Development
          </span>
          <span className="focus-item">
            <BrainCircuit />
            Artificial Intelligence
          </span>
          <span className="focus-item">
            <Cpu />
            Computer Vision
          </span>
          <span className="focus-item">
            <Code2 />
            Software Engineering
          </span>
        </div>
      </div>
    </>
  );
}
