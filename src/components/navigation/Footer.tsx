import { BRAND, TITLE, chapters } from '../../data/content';
import { scrollToSection } from '../../hooks/scrollToSection';
import './footer.css';

const YEAR = new Date().getFullYear();

/** Colophon: a full-width wordmark, the chapter index and honest credits. */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__about">
            <p className="footer__title">{TITLE}</p>
            <p className="footer__note">
              Original fantasy artwork created with Spline AI. FANTA.SEA is a fictional world: a siren princess, her golden
              python, three sea serpents and an island beneath two suns.
            </p>
          </div>
          <nav aria-label="Chapters">
            <ol className="footer__index">
              {chapters.map((chapter) => (
                <li key={chapter.id}>
                  <a
                    href={`#${chapter.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(chapter.id);
                    }}
                  >
                    <span>{chapter.numeral}</span>
                    {chapter.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
        <p className="footer__wordmark" aria-hidden="true">
          {BRAND}
        </p>
        <p className="footer__legal">
          <span>
            © {YEAR} {BRAND}
          </span>
          <span>All rights reserved</span>
        </p>
      </div>
    </footer>
  );
}
