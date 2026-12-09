import React from 'react';
import {
  CornerFloral,
  FloralDivider,
  IslamicArchHeader,
} from './FloralSVGs';

export default function UrduInvitation({ onFlipToEnglish }) {
  return (
    <article
      className="invitation-face invitation-face-back paper-texture"
      lang="ur"
      dir="rtl"
      aria-label="Urdu Nikah Invitation"
    >
      <div className="card-outer-silver-border" />
      <div className="card-inner-silver-frame" />

      <CornerFloral position="top-left" />
      <CornerFloral position="top-right" />
      <CornerFloral position="bottom-left" />
      <CornerFloral position="bottom-right" />

      <div className="invitation-body urdu-body">
        <IslamicArchHeader className="card-arch-svg" />

        {/* Bismillah Calligraphy */}
        <p className="arabic-bismillah urdu-bismillah">
          بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
        </p>
        <p className="urdu-bismillah-sub">
          شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے
        </p>

        <FloralDivider className="card-divider" />

        {/* Hosts */}
        <p className="urdu-host-names">محترمہ و محترم عتیق الرحمٰن</p>
        <p className="urdu-solicit">
          اپنی لختِ جگر کے نکاح کی پُرمسرت تقریب میں آپ کی پُرخلوص شرکت کی استدعا کرتے ہیں
        </p>

        {/* Bride & Groom */}
        <div className="couple-showcase urdu-couple">
          <div className="person-block">
            <h2 className="urdu-couple-name">ثناء کوثر</h2>
            <p className="urdu-parentage">
              بنتِ عتیق الرحمٰن
              <br />
              ڈاکٹر شیخ بنکر کالونی، کامٹی
            </p>
          </div>

          <div className="with-ornament" aria-label="ہمراہ">
            <span className="with-line" />
            <span className="urdu-with-text">ہمراہ</span>
            <span className="with-line" />
          </div>

          <div className="person-block">
            <h2 className="urdu-couple-name">محمد زہیب زمان</h2>
            <p className="urdu-parentage">
              ابنِ ساجد زمان صاحب، سید نگر، کامٹی
            </p>
          </div>
        </div>

        <FloralDivider className="card-divider" />

        {/* Nikah Programme */}
        <div className="ceremony-details-box urdu-ceremony-box">
          <p className="urdu-inshallah">اِنْ شَاءَ اللّٰہُ تَعَالٰی</p>
          <h3 className="urdu-nikah-heading">تقریبِ نکاح</h3>

          <div className="urdu-schedule">
            <p className="urdu-date">بروز جمعہ، ۲۵ دسمبر ۲۰۲۶ء</p>
            <p className="urdu-time">بعد نمازِ مغرب (شام ۶:۰۰ بجے)</p>
            <p className="urdu-masjid">بمقام: مسجد ڈاکٹر شیخ بنکر کالونی، کامٹی</p>
          </div>

          <div className="dinner-venue-divider" />

          <div className="dinner-venue-block">
            <p className="urdu-dinner">طعام بعد نکاح: شام ۷:۳۰ بجے سے شب تک</p>
            <p className="urdu-venue">
              <span className="urdu-venue-label">بمقام دعوت:</span> پیراڈائز سیلیبریشن لان، کالمنا روڈ، کامٹی
            </p>
          </div>
        </div>

        <FloralDivider className="card-divider" />

        {/* Family Details */}
        <div className="family-section urdu-family-section">
          <div className="family-group">
            <h4 className="urdu-family-heading">سرپرستان:</h4>
            <p className="urdu-family-names">
              ضیاء الرحمٰن، اعجاز الرحمٰن، جمیل الرحمٰن، اسرار الرحمٰن
            </p>
            <p className="urdu-family-sub">پسرانِ (مرحوم) منشی نورالحسن</p>
          </div>

          <div className="family-group">
            <h4 className="urdu-family-heading">مع نیک تمناؤں:</h4>
            <p className="urdu-family-names">محسن الرحمٰن، وسیم الرحمٰن</p>
            <p className="urdu-family-sub">پسرانِ (مرحوم) اظہار الرحمٰن</p>
          </div>

          <div className="family-group">
            <h4 className="urdu-family-heading">چشم براہِ استقبال:</h4>
            <p className="urdu-family-names">
              امین الرحمٰن، مبین الرحمٰن، عقیل الرحمٰن، وسیع الرحمٰن، ادیب الرحمٰن، منیب الرحمٰن، عباد الرحمٰن، سعد الرحمٰن، اسد اقبال۔
            </p>
          </div>
        </div>

        <div className="card-bottom-flip-cue">
          <button
            type="button"
            className="inline-flip-link urdu-inline-flip"
            onClick={onFlipToEnglish}
          >
            ↻ View English Invitation Card
          </button>
        </div>
      </div>
    </article>
  );
}
