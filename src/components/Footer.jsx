import React from 'react';

export default function Footer({ language = 'en' }) {
  const isUrdu = language === 'ur';

  if (isUrdu) {
    return (
      <footer className="minimal-footer is-urdu-footer" dir="rtl" lang="ur">
        <p className="footer-credit urdu-footer-credit">
          ڈیزائن و تیاری: منیب الرحمٰن
        </p>
        <div className="footer-links">
          <a href="tel:9021996784" className="footer-link urdu-footer-link">
            فون: <span dir="ltr">9021996784</span>
          </a>
          <span className="footer-sep" aria-hidden="true">
            &middot;
          </span>
          <a
            href="mailto:muneeburrahman0213@gmail.com"
            className="footer-link"
            dir="ltr"
          >
            muneeburrahman0213@gmail.com
          </a>
          <span className="footer-sep" aria-hidden="true">
            &middot;
          </span>
          <a
            href="https://www.linkedin.com/in/muneebur-rahman-657658319/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link urdu-footer-link"
          >
            لنکڈ اِن
          </a>
        </div>
      </footer>
    );
  }

  return (
    <footer className="minimal-footer">
      <p className="footer-credit">Designed &amp; Developed by Muneebur Rahman</p>
      <div className="footer-links">
        <a href="tel:9021996784" className="footer-link">
          Phone: 9021996784
        </a>
        <span className="footer-sep" aria-hidden="true">
          &middot;
        </span>
        <a href="mailto:muneeburrahman0213@gmail.com" className="footer-link">
          muneeburrahman0213@gmail.com
        </a>
        <span className="footer-sep" aria-hidden="true">
          &middot;
        </span>
        <a
          href="https://www.linkedin.com/in/muneebur-rahman-657658319/"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
        >
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
