import React, { useEffect, useRef, useState } from 'react';
import {
  FloralCorner,
  IslamicMedallion,
  OrnamentalDivider,
  ArchCrest,
} from './Ornaments';
import './InvitationFlipCard.css';

export default function InvitationFlipCard({ language, onToggleLanguage }) {
  const isUrdu = language === 'ur';
  const [isFlipping, setIsFlipping] = useState(false);
  const firstRenderRef = useRef(true);

  useEffect(() => {
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return undefined;
    }
    setIsFlipping(true);
    const timer = setTimeout(() => {
      setIsFlipping(false);
    }, 920);
    return () => clearTimeout(timer);
  }, [language]);

  const frontStateClass = !isUrdu
    ? 'is-active'
    : `is-inactive ${!isFlipping ? 'is-settled-hidden' : ''}`;

  const backStateClass = isUrdu
    ? 'is-active'
    : `is-inactive ${!isFlipping ? 'is-settled-hidden' : ''}`;

  return (
    <div className="flip-section">
      <div className="flip-perspective">
        <div className={`flip-card-inner ${isUrdu ? 'is-flipped' : ''}`}>
          {/* FRONT FACE: ENGLISH INVITATION CARD (PRESERVED EXACTLY) */}
          <article
            className={`invitation-card card-face card-face-front cotton-card ${frontStateClass}`}
            aria-hidden={isUrdu}
            lang="en"
          >
            <div className="card-double-border">
              <div className="card-silver-inner-frame" aria-hidden="true" />
              <FloralCorner position="top-left" size={112} className="ic-corner ic-tl" />
              <FloralCorner position="top-right" size={112} className="ic-corner ic-tr" />
              <FloralCorner position="bottom-left" size={112} className="ic-corner ic-bl" />
              <FloralCorner position="bottom-right" size={112} className="ic-corner ic-br" />

              <div className="card-watermark" aria-hidden="true">
                <IslamicMedallion size={240} opacity={0.11} />
              </div>

              <div className="card-content">
                <ArchCrest className="card-arch-crest" />

                <p className="arabic-bismillah" lang="ar" dir="rtl">
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </p>

                <p className="bismillah-translation">
                  In the Name of Allah the most Beneficent &amp; merciful
                </p>

                <OrnamentalDivider maxWidth={200} className="card-divider" />

                <p className="hosts-names">Mrs. &amp; Mr. Ateequr Rahman</p>

                <p className="solicit-text">
                  Solicit your gracious presence on the auspicious occasion of Marriage
                  ceremony of their daughter.
                </p>

                <div className="couple-block">
                  <div className="person-highlight">
                    <h2 className="bride-groom-name">Sana Kausar</h2>
                    <p className="person-lineage">D/o. Ateequr Rahman</p>
                    <p className="person-address">Dr. Sheikh Bunkar Colony, Kamptee</p>
                  </div>

                  <div className="with-ornament" aria-label="with">
                    <span className="with-line" />
                    <span className="with-word">With</span>
                    <span className="with-line" />
                  </div>

                  <div className="person-highlight">
                    <h2 className="bride-groom-name">Mohammad Zoheb Zaman</h2>
                    <p className="person-lineage">
                      S/o. Sajid Zaman Sahab, Syed Nagar, Kamptee
                    </p>
                  </div>
                </div>

                <div className="insha-allah-badge">
                  <span>In Sha Allah</span>
                </div>

                <div className="ceremony-box">
                  <h3 className="nikah-heading">NIKAH</h3>
                  <p className="nikah-date">On Friday, 25th December 2026</p>
                  <p className="nikah-time">After Namaz-e-Maghrib (6.00 P.M.)</p>
                  <p className="nikah-masjid">
                    At Masjid Dr. Sheikh Bunkar Colony, Kamptee
                  </p>
                </div>

                <OrnamentalDivider maxWidth={180} className="card-divider-sm" />

                <p className="dinner-line">Dinner After Nikah 7.30 PM onwards</p>

                <div className="venue-inline-block">
                  <span className="venue-inline-label">Venue:</span>
                  <p className="venue-inline-text">
                    Paradise Celebration Lawn, Kalamna Road, Kamptee.
                  </p>
                </div>

                <button
                  type="button"
                  className="card-flip-link"
                  onClick={() => onToggleLanguage('ur')}
                  tabIndex={isUrdu ? -1 : 0}
                >
                  <span>اردو دعوت نامہ دیکھیں</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
            </div>
          </article>

          {/* BACK FACE: URDU NASTALIQ INVITATION CARD */}
          <article
            className={`invitation-card card-face card-face-back cotton-card ${backStateClass}`}
            aria-hidden={!isUrdu}
            lang="ur"
            dir="rtl"
          >
            <div className="card-double-border urdu-double-border">
              <div className="card-silver-inner-frame" aria-hidden="true" />
              <FloralCorner position="top-left" size={112} className="ic-corner ic-tl" />
              <FloralCorner position="top-right" size={112} className="ic-corner ic-tr" />
              <FloralCorner position="bottom-left" size={112} className="ic-corner ic-bl" />
              <FloralCorner position="bottom-right" size={112} className="ic-corner ic-br" />

              <div className="card-watermark" aria-hidden="true">
                <IslamicMedallion size={240} opacity={0.11} />
              </div>

              <div className="card-content urdu-content">
                <ArchCrest className="card-arch-crest" />

                <p className="arabic-bismillah urdu-bismillah" lang="ar" dir="rtl">
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </p>

                <p className="urdu-bismillah-sub">
                  اللہ تبارک و تعالیٰ کے بابرکت نام سے جو بڑا مہربان نہایت رحم والا ہے
                </p>

                <OrnamentalDivider maxWidth={200} className="card-divider urdu-divider" />

                <p className="urdu-hosts">محترمہ و محترم عتیق الرحمٰن</p>

                <p className="urdu-solicit">
                  اپنی عزیز بیٹی کی تقریبِ سعیدِ نکاح کے پُرمسرت موقع پر آپ کی پُرخلوص شرکت
                  کے متمنی ہیں
                </p>

                <div className="couple-block urdu-couple-block">
                  <div className="person-highlight urdu-person">
                    <h2 className="urdu-couple-name">ثناء کوثر</h2>
                    <p className="urdu-lineage">بنتِ عتیق الرحمٰن</p>
                    <p className="urdu-address">ڈاکٹر شیخ بنکر کالونی، کامٹی</p>
                  </div>

                  <div className="with-ornament urdu-with-ornament">
                    <span className="with-line" />
                    <span className="urdu-with-word">ہمراہ</span>
                    <span className="with-line" />
                  </div>

                  <div className="person-highlight urdu-person">
                    <h2 className="urdu-couple-name">محمد زہیب زمان</h2>
                    <p className="urdu-lineage">بن ساجد زمان صاحب، سید نگر، کامٹی</p>
                  </div>
                </div>

                <div className="urdu-insha-allah">
                  <span>ان شاء اللہ</span>
                </div>

                <div className="ceremony-box urdu-ceremony-box">
                  <h3 className="urdu-nikah-heading">تقریبِ نکاح</h3>
                  <p className="urdu-nikah-line">بروز جمعہ، 25 دسمبر 2026</p>
                  <p className="urdu-nikah-line">بعد نمازِ مغرب (شام 6:00 بجے)</p>
                  <p className="urdu-nikah-masjid">
                    بمقام: مسجد ڈاکٹر شیخ بنکر کالونی، کامٹی
                  </p>
                </div>

                <OrnamentalDivider maxWidth={180} className="card-divider-sm urdu-divider-sm" />

                <p className="urdu-dinner">طعام بعدِ نکاح: شام 7:30 بجے تا شب</p>

                <div className="venue-inline-block urdu-venue-block">
                  <span className="urdu-venue-label">مقامِ تقریب:</span>
                  <p className="urdu-venue-text">
                    پیراڈائز سیلیبریشن لان، کالمنا روڈ، کامٹی۔
                  </p>
                </div>

                <button
                  type="button"
                  className="card-flip-link card-flip-link-ur-mode"
                  onClick={() => onToggleLanguage('en')}
                  tabIndex={isUrdu ? 0 : -1}
                  dir="rtl"
                >
                  <span>انگریزی دعوت نامہ دیکھیں</span>
                  <span aria-hidden="true">&larr;</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
