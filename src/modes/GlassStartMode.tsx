import React, { useEffect, useState } from 'react';
import { useSound } from '../context/SoundContext';
import { siteConfig } from '../config/site';
import logoPortfolio from '../assets/boot/PortfolioWebXP.webp';
import logoPortfolioFallback from '../assets/boot/PortfolioWebXP.png';
import iconEmail from '../assets/boot/icons/socials_email-Sheet.png';
import iconLinkedin from '../assets/boot/icons/socials_linkedin-Sheet.png';
import iconGithub from '../assets/boot/icons/socials_github-Sheet.png';
import './GlassStartMode.css';

interface GlassStartModeProps {
  onStart: () => void;
}

export const GlassStartMode: React.FC<GlassStartModeProps> = ({ onStart }) => {
  const sound = useSound();
  const [canStart, setCanStart] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setCanStart(true), 500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!canStart) return;

    const handleStart = (event: KeyboardEvent | MouseEvent) => {
      const active = document.activeElement as HTMLElement | null;
      const interactive = ['BUTTON', 'A', 'INPUT', 'SELECT', 'TEXTAREA'];
      if (active && interactive.includes(active.tagName)) return;

      if (event instanceof KeyboardEvent) {
        const ignored = ['Tab', 'Shift', 'Escape', 'Alt', 'Control', 'Meta'];
        if (ignored.includes(event.key)) return;
      }

      sound.playBootChime();
      onStart();
    };

    window.addEventListener('keydown', handleStart);
    window.addEventListener('click', handleStart);

    return () => {
      window.removeEventListener('keydown', handleStart);
      window.removeEventListener('click', handleStart);
    };
  }, [canStart, onStart, sound]);

  const mailtoHref = siteConfig.email ? `mailto:${siteConfig.email}` : '';

  return (
    <main
      className="boot-start fixed inset-0 z-[99999] flex flex-col items-center justify-center select-none"
      role="dialog"
      aria-modal="true"
      aria-labelledby="boot-logo"
    >
      <div className="boot-start__glass pointer-events-none absolute inset-0" aria-hidden />

      <section className="boot-start__header relative z-10">
        <div id="boot-logo" className="boot-start__logo-wrap">
          <picture>
            <source srcSet={logoPortfolio} type="image/webp" />
            <img
              src={logoPortfolioFallback}
              alt="Portfolio"
              width={550}
              height={225}
              className="boot-start__logo"
            />
          </picture>
        </div>

        <p className="boot-start__prompt">Press/Touch any key to start</p>

        <footer className="boot-start__footer">
          <ul className="boot-start__social-list">
            <li>
              {siteConfig.email ? (
                <a
                  href={mailtoHref}
                  title="Email"
                  aria-label="Email"
                  className="boot-start__social-link"
                >
                  <div
                    className="boot-start__social-sprite"
                    style={{ backgroundImage: `url(${iconEmail})` }}
                  />
                </a>
              ) : (
                <span
                  className="boot-start__social-link opacity-40"
                  title="Add email in src/config/site.ts"
                  aria-disabled
                >
                  <div
                    className="boot-start__social-sprite"
                    style={{ backgroundImage: `url(${iconEmail})` }}
                  />
                </span>
              )}
            </li>
            <li>
              {siteConfig.linkedInUrl ? (
                <a
                  href={siteConfig.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                  className="boot-start__social-link"
                >
                  <div
                    className="boot-start__social-sprite"
                    style={{ backgroundImage: `url(${iconLinkedin})` }}
                  />
                </a>
              ) : (
                <span
                  className="boot-start__social-link opacity-40"
                  title="Add LinkedIn URL in src/config/site.ts"
                  aria-disabled
                >
                  <div
                    className="boot-start__social-sprite"
                    style={{ backgroundImage: `url(${iconLinkedin})` }}
                  />
                </span>
              )}
            </li>
            <li>
              {siteConfig.githubUrl ? (
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub"
                  aria-label="GitHub"
                  className="boot-start__social-link"
                >
                  <div
                    className="boot-start__social-sprite"
                    style={{ backgroundImage: `url(${iconGithub})` }}
                  />
                </a>
              ) : (
                <span
                  className="boot-start__social-link opacity-40"
                  title="Add GitHub URL in src/config/site.ts"
                  aria-disabled
                >
                  <div
                    className="boot-start__social-sprite"
                    style={{ backgroundImage: `url(${iconGithub})` }}
                  />
                </span>
              )}
            </li>
          </ul>
        </footer>

        {siteConfig.bootCredit ? (
          <p className="boot-start__credits">{siteConfig.bootCredit}</p>
        ) : null}
      </section>

      <p className="boot-start__enter-hint">Press anywhere to enter</p>
    </main>
  );
};
