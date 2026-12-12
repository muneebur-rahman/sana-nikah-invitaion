import { FloralCorner, MedallionCrest, OrnamentalDivider } from './Ornaments';

export default function FamilySection({ language = 'en' }) {
  const isUrdu = language === 'ur';

  if (isUrdu) {
    return (
      <section
        className="detail-section is-urdu"
        aria-labelledby="family-heading-ur"
        dir="rtl"
        lang="ur"
      >
        <div className="detail-card cotton-card">
          <div className="detail-inner-border urdu-detail-border">
            <FloralCorner position="top-left" size={76} className="detail-corner dc-tl" />
            <FloralCorner position="top-right" size={76} className="detail-corner dc-tr" />
            <FloralCorner position="bottom-left" size={76} className="detail-corner dc-bl" />
            <FloralCorner position="bottom-right" size={76} className="detail-corner dc-br" />
            <MedallionCrest medallionSize={46} maxWidth={250} opacity={0.92} />
            <p className="section-eyebrow urdu-eyebrow">خلوص و محبت کے ساتھ</p>
            <h2 id="family-heading-ur" className="section-heading urdu-section-heading">
              خاندانی بزرگ و احباب
            </h2>
            <OrnamentalDivider maxWidth={180} className="section-divider" />

            <div className="family-groups urdu-family-groups">
              <div className="family-group">
                <h3 className="family-label urdu-family-label">سرپرست حضرات</h3>
                <p className="family-names urdu-family-names">
                  ضیاء الرحمٰن، اعجاز الرحمٰن، جمیل الرحمٰن، اسرار الرحمٰن
                </p>
                <p className="family-subnote urdu-family-subnote">
                  فرزندانِ (مرحوم) منشی نور الحسن
                </p>
              </div>

              <div className="family-separator" aria-hidden="true" />

              <div className="family-group">
                <h3 className="family-label urdu-family-label">نیک تمناؤں کے ساتھ</h3>
                <p className="family-names urdu-family-names">
                  محسن الرحمٰن، وسیم الرحمٰن
                </p>
                <p className="family-subnote urdu-family-subnote">
                  فرزندانِ (مرحوم) اظہار الرحمٰن
                </p>
              </div>

              <div className="family-separator" aria-hidden="true" />

              <div className="family-group">
                <h3 className="family-label urdu-family-label">چشمِ براہ و منتظرِ استقبال</h3>
                <p className="family-names family-names-wide urdu-family-names">
                  امین الرحمٰن، مبین الرحمٰن، عقیل الرحمٰن، وسیع الرحمٰن، ادیب الرحمٰن،
                  منیب الرحمٰن، عباد الرحمٰن، سعد الرحمٰن، اسد اقبال۔
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="detail-section" aria-labelledby="family-heading">
      <div className="detail-card cotton-card">
        <div className="detail-inner-border">
          <FloralCorner position="top-left" size={76} className="detail-corner dc-tl" />
          <FloralCorner position="top-right" size={76} className="detail-corner dc-tr" />
          <FloralCorner position="bottom-left" size={76} className="detail-corner dc-bl" />
          <FloralCorner position="bottom-right" size={76} className="detail-corner dc-br" />
          <MedallionCrest medallionSize={46} maxWidth={250} opacity={0.92} />
          <p className="section-eyebrow">With Warmth &amp; Gratitude</p>
          <h2 id="family-heading" className="section-heading">
            Family Blessings
          </h2>
          <OrnamentalDivider maxWidth={180} className="section-divider" />

          <div className="family-groups">
            <div className="family-group">
              <h3 className="family-label">Patrons</h3>
              <p className="family-names">
                Ziyaur Rahman, Ejazur Rahman, Jameelur Rahman, Israrur Rahman
              </p>
              <p className="family-subnote">Sons of (Late) Munshi Noorul Hasan</p>
            </div>

            <div className="family-separator" aria-hidden="true" />

            <div className="family-group">
              <h3 className="family-label">With Best Compliments From</h3>
              <p className="family-names">Mohsinur Rahman, Waseemur Rahman</p>
              <p className="family-subnote">Sons of (Late) Izharur Rahman</p>
            </div>

            <div className="family-separator" aria-hidden="true" />

            <div className="family-group">
              <h3 className="family-label">Awaiting to Welcome You</h3>
              <p className="family-names family-names-wide">
                Ameenur Rahman, Mobeenur Rahman, Aqueelur Rahman, Wasiur Rahman,
                Adeebur Rahman, Muneebur Rahman, Ebadur Rahman, Saadur Rahman, Asad Iqbal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
