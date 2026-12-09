import React from 'react';
import {
  CornerFloral,
  FloralDivider,
  IslamicArchHeader,
} from './FloralSVGs';

export default function EnglishInvitation({ onFlipToUrdu }) {
  return (
    <article
      className="invitation-face invitation-face-front paper-texture"
      aria-label="English Nikah Invitation"
    >
      <div className="card-outer-silver-border" />
      <div className="card-inner-silver-frame" />

      <CornerFloral position="top-left" />
      <CornerFloral position="top-right" />
      <CornerFloral position="bottom-left" />
      <CornerFloral position="bottom-right" />

      <div className="invitation-body">
        <IslamicArchHeader className="card-arch-svg" />

        {/* Bismillah Calligraphy & English Translation */}
        <p className="arabic-bismillah" lang="ar" dir="rtl">
          بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
        </p>
        <p className="bismillah-english">
          In the Name of Allah the most Beneficent &amp; merciful
        </p>

        <FloralDivider className="card-divider" />

        {/* Hosts */}
        <p className="host-names">Mrs. &amp; Mr. Ateequr Rahman</p>
        <p className="invitation-solicit">
          Solicit your gracious presence on the auspicious occasion of Marriage ceremony of their daughter.
        </p>

        {/* Bride & Groom */}
        <div className="couple-showcase">
          <div className="person-block">
            <h2 className="bride-groom-name">Sana Kausar</h2>
            <p className="person-parentage">
              D/o. Ateequr Rahman
              <br />
              Dr. Sheikh Bunkar Colony, Kamptee
            </p>
          </div>

          <div className="with-ornament" aria-label="With">
            <span className="with-line" />
            <span className="with-text">With</span>
            <span className="with-line" />
          </div>

          <div className="person-block">
            <h2 className="bride-groom-name">Mohammad Zoheb Zaman</h2>
            <p className="person-parentage">
              S/o. Sajid Zaman Sahab, Syed Nagar, Kamptee
            </p>
          </div>
        </div>

        <FloralDivider className="card-divider" />

        {/* Nikah Programme */}
        <div className="ceremony-details-box">
          <p className="in-sha-allah">In Sha Allah</p>
          <h3 className="nikah-heading">NIKAH</h3>

          <div className="nikah-schedule">
            <p className="nikah-date">On Friday, 25th December 2026</p>
            <p className="nikah-time">After Namaz-e-Maghrib (6.00 P.M.)</p>
            <p className="nikah-masjid">At Masjid Dr. Sheikh Bunkar Colony, Kamptee</p>
          </div>

          <div className="dinner-venue-divider" />

          <div className="dinner-venue-block">
            <p className="dinner-time">Dinner After Nikah 7.30 PM onwards</p>
            <p className="venue-address">
              <span className="venue-label">Venue:</span> Paradise Celebration Lawn, Kalamna Road, Kamptee.
            </p>
          </div>
        </div>

        <FloralDivider className="card-divider" />

        {/* Family Details */}
        <div className="family-section">
          <div className="family-group">
            <h4 className="family-heading">Patrons:</h4>
            <p className="family-names">
              Ziyaur Rahman, Ejazur Rahman, Jameelur Rahman, Israrur Rahman
            </p>
            <p className="family-sub">Sons of (Late) Munshi Noorul Hasan</p>
          </div>

          <div className="family-group">
            <h4 className="family-heading">With Best Compliments From:</h4>
            <p className="family-names">Mohsinur Rahman, Waseemur Rahman</p>
            <p className="family-sub">Sons of (Late) Izharur Rahman</p>
          </div>

          <div className="family-group">
            <h4 className="family-heading">Awaiting to welcome you:</h4>
            <p className="family-names">
              Ameenur Rahman, Mobeenur Rahman, Aqueelur Rahman, Waseeur Rahman, Adeebur Rahman, Muneebur Rahman, Ebadur Rahman, Saadur Rahman, Asad Iqbal.
            </p>
          </div>
        </div>

        <div className="card-bottom-flip-cue">
          <button
            type="button"
            className="inline-flip-link"
            onClick={onFlipToUrdu}
          >
            اردو دعوت نامہ دیکھیں (Flip to Urdu Card) ↻
          </button>
        </div>
      </div>
    </article>
  );
}
