import React from 'react';
import { FloralCorner, OrnamentalDivider } from './Ornaments';

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Paradise+Celebration+Lawn+Kalamna+Road+Kamptee';

export default function VenueSection({ language = 'en' }) {
  const isUrdu = language === 'ur';

  if (isUrdu) {
    return (
      <section
        className="detail-section is-urdu"
        aria-labelledby="venue-heading-ur"
        dir="rtl"
        lang="ur"
      >
        <div className="detail-card cotton-card">
          <div className="detail-inner-border urdu-detail-border">
            <FloralCorner position="top-left" size={74} className="detail-corner dc-tl" />
            <FloralCorner position="top-right" size={74} className="detail-corner dc-tr" />
            <FloralCorner position="bottom-left" size={74} className="detail-corner dc-bl" />
            <FloralCorner position="bottom-right" size={74} className="detail-corner dc-br" />
            <p className="section-eyebrow urdu-eyebrow">تقریب و ضیافت</p>
            <h2 id="venue-heading-ur" className="section-heading urdu-section-heading">
              مقام اور راستہ
            </h2>
            <OrnamentalDivider maxWidth={180} className="section-divider" />

            <div className="venue-details-grid">
              <div className="venue-card-item urdu-venue-card-item">
                <h3 className="venue-item-title urdu-venue-item-title">تقریبِ نکاح</h3>
                <p className="venue-item-place urdu-venue-item-place">
                  مسجد ڈاکٹر شیخ بنکر کالونی، کامٹی
                </p>
                <p className="venue-item-time urdu-venue-item-time">
                  بعد نمازِ مغرب (شام 6:00 بجے)
                </p>
              </div>

              <div className="venue-card-item urdu-venue-card-item">
                <h3 className="venue-item-title urdu-venue-item-title">
                  طعام و استقبالیہ
                </h3>
                <p className="venue-item-place urdu-venue-item-place">
                  پیراڈائز سیلیبریشن لان، کالمنا روڈ، کامٹی۔
                </p>
                <p className="venue-item-time urdu-venue-item-time">
                  طعام بعدِ نکاح شام 7:30 بجے تا شب
                </p>
              </div>
            </div>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="luxury-btn luxury-btn-navy venue-map-btn urdu-btn"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>مقام دیکھیں (گوگل میپس)</span>
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="detail-section" aria-labelledby="venue-heading">
      <div className="detail-card cotton-card">
        <div className="detail-inner-border">
          <FloralCorner position="top-left" size={74} className="detail-corner dc-tl" />
          <FloralCorner position="top-right" size={74} className="detail-corner dc-tr" />
          <FloralCorner position="bottom-left" size={74} className="detail-corner dc-bl" />
          <FloralCorner position="bottom-right" size={74} className="detail-corner dc-br" />
          <p className="section-eyebrow">Ceremony &amp; Celebration</p>
          <h2 id="venue-heading" className="section-heading">
            Venue &amp; Directions
          </h2>
          <OrnamentalDivider maxWidth={180} className="section-divider" />

          <div className="venue-details-grid">
            <div className="venue-card-item">
              <h3 className="venue-item-title">Nikah Ceremony</h3>
              <p className="venue-item-place">Masjid Dr. Sheikh Bunkar Colony, Kamptee</p>
              <p className="venue-item-time">After Namaz-e-Maghrib (6.00 P.M.)</p>
            </div>

            <div className="venue-card-item">
              <h3 className="venue-item-title">Dinner &amp; Celebration Venue</h3>
              <p className="venue-item-place">
                Paradise Celebration Lawn, Kalamna Road, Kamptee.
              </p>
              <p className="venue-item-time">Dinner After Nikah 7.30 PM onwards</p>
            </div>
          </div>

          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-btn luxury-btn-navy venue-map-btn"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>View Venue Location</span>
          </a>
        </div>
      </div>
    </section>
  );
}
