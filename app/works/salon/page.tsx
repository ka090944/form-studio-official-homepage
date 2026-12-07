
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lueur Beauty Studio｜美容サロン制作サンプル",
  description:
    "美容サロン向けホームページのデザイン制作サンプル。FORM STUDIO。",
};

const menuItems = [
  {
    name: "フェイシャルケア",
    english: "FACIAL CARE",
    price: "¥8,800〜",
    description: "肌の状態に合わせた丁寧なフェイシャルケア。",
  },
  {
    name: "ボディトリートメント",
    english: "BODY TREATMENT",
    price: "¥11,000〜",
    description: "心と身体をゆっくり整えるボディケア。",
  },
  {
    name: "スペシャルコース",
    english: "SPECIAL COURSE",
    price: "¥15,000〜",
    description: "自分へのご褒美に、特別なひとときを。",
  },
];

export default function SalonSample() {
  return (
    <main className="salon-site">
      <div className="sample-notice">
        FORM STUDIO｜架空店舗を使用したホームページ制作サンプル
      </div>

      <header className="salon-header">
        <a href="#top" className="salon-logo">
          <span>Lueur</span>
          <small>BEAUTY STUDIO</small>
        </a>

        <nav>
          <a href="#concept">CONCEPT</a>
          <a href="#menu">MENU</a>
          <a href="#staff">STAFF</a>
          <a href="#access">ACCESS</a>
        </nav>

        <a className="salon-header-cta" href="/">
          CONTACT ↗
        </a>
      </header>

      <section className="salon-hero" id="top">
        <div className="salon-hero-image" />
        <div className="salon-hero-content">
          <p className="salon-eyebrow">A MOMENT JUST FOR YOU</p>
          <h1>
            美しさを、
            <br />
            ゆっくり育てる。
          </h1>
          <p>
            日常から少し離れて、
            <br />
            自分自身を大切にする時間を。
          </p>
          <a href="#concept" className="salon-button">
            サロンについて <span>→</span>
          </a>
        </div>
        <span className="salon-hero-number">01 — 05</span>
      </section>

      <section className="salon-concept" id="concept">
        <p className="salon-eyebrow">OUR CONCEPT</p>
        <h2>
          自分を大切にすることから、
          <br />
          美しさは始まる。
        </h2>
        <p>
          Lueur Beauty Studioは、日々頑張るあなたが
          自分自身と向き合える場所を目指した美容サロンです。
          一人ひとりに寄り添い、心地よい時間をご提案します。
        </p>
      </section>

      <section className="salon-menu" id="menu">
        <div className="salon-section-heading">
          <div>
            <p className="salon-eyebrow">TREATMENT MENU</p>
            <h2>メニュー・料金</h2>
          </div>
          <span>心と身体を整える、特別な時間。</span>
        </div>

        <div className="salon-menu-grid">
          {menuItems.map((item, index) => (
            <article className="salon-menu-card" key={item.name}>
              <span className="salon-menu-number">0{index + 1}</span>
              <p>{item.english}</p>
              <h3>{item.name}</h3>
              <span className="salon-menu-price">{item.price}</span>
              <div className="salon-menu-line" />
              <p className="salon-menu-description">{item.description}</p>
            </article>
          ))}
        </div>
        <p className="salon-small-note">
          ※掲載しているメニュー・料金はデザイン確認用のサンプルです。
        </p>
      </section>

      <section className="salon-staff" id="staff">
        <div className="salon-staff-image" />
        <div className="salon-staff-content">
          <p className="salon-eyebrow">OUR STAFF</p>
          <h2>
            一人ひとりに、
            <br />
            丁寧に向き合う。
          </h2>
          <p>
            お客様のお悩みやご希望を丁寧にお聞きし、
            安心してお過ごしいただける時間を大切にしています。
            初めての方もお気軽にご相談ください。
          </p>
          <span className="salon-staff-caption">
            Lueur Beauty Studio
          </span>
        </div>
      </section>

      <section className="salon-access" id="access">
        <p className="salon-eyebrow">INFORMATION</p>
        <h2>店舗情報</h2>
        <div className="salon-info-table">
          <div><span>店舗名</span><strong>Lueur Beauty Studio</strong></div>
          <div><span>所在地</span><strong>北海道札幌市（サンプル）</strong></div>
          <div><span>営業時間</span><strong>10:00〜19:00（サンプル）</strong></div>
          <div><span>定休日</span><strong>不定休（サンプル）</strong></div>
        </div>
      </section>

      <section className="salon-contact">
        <p className="salon-eyebrow">CONTACT</p>
        <h2>
          あなたらしい美しさを、
          <br />
          ここから。
        </h2>
        <p>ご予約・ご相談をお待ちしております。</p>
        <a href="/" className="salon-button salon-button-light">
          FORM STUDIOに相談する ↗
        </a>
      </section>

      <footer className="salon-footer">
        <a href="#top" className="salon-logo">
          <span>Lueur</span>
          <small>BEAUTY STUDIO</small>
        </a>
        <p>DESIGN SAMPLE BY FORM STUDIO</p>
        <a href="/">FORM STUDIO 公式サイト ↗</a>
      </footer>

      <style jsx>{`
        .salon-site {
          --salon-ink: #39332f;
          --salon-muted: #766e66;
          --salon-gold: #a88b69;
          --salon-paper: #f8f5f0;
          color: var(--salon-ink);
          background: #fff;
          font-family: Arial, "Noto Sans JP", sans-serif;
          line-height: 1.9;
        }

        .sample-notice {
          padding: 7px 15px;
          background: #39332f;
          color: white;
          text-align: center;
          font-size: 10px;
          letter-spacing: .08em;
        }

        .salon-header {
          height: 85px;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: white;
        }

        .salon-logo {
          display: flex;
          flex-direction: column;
          color: var(--salon-ink);
          text-decoration: none;
          line-height: 1.2;
        }

        .salon-logo span {
          font-family: Georgia, serif;
          font-size: 28px;
          letter-spacing: .08em;
        }

        .salon-logo small {
          font-size: 8px;
          letter-spacing: .2em;
          text-align: center;
        }

        .salon-header nav {
          display: flex;
          gap: 30px;
        }

        .salon-header nav a,
        .salon-header-cta {
          color: var(--salon-ink);
          text-decoration: none;
          font-size: 10px;
          letter-spacing: .13em;
        }

        .salon-header-cta {
          padding: 10px 17px;
          border: 1px solid #c8b9a7;
        }

        .salon-hero {
          min-height: 620px;
          position: relative;
          display: flex;
          align-items: center;
          overflow: hidden;
          background: #e9e0d6;
        }

        .salon-hero-image {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(90deg, rgba(248,245,240,.96) 0%, rgba(248,245,240,.83) 42%, rgba(248,245,240,.08) 100%),
            url("https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1800&q=85") center 45% / cover;
        }

        .salon-hero-content {
          position: relative;
          z-index: 1;
          padding: 70px 11%;
        }

        .salon-eyebrow {
          color: var(--salon-gold);
          font-size: 10px;
          letter-spacing: .22em;
          font-weight: 600;
        }

        .salon-hero h1 {
          margin: 25px 0;
          font-family: Georgia, serif;
          font-size: clamp(40px, 5vw, 65px);
          line-height: 1.5;
          font-weight: 400;
          letter-spacing: .06em;
        }

        .salon-hero-content > p:not(.salon-eyebrow) {
          color: var(--salon-muted);
          font-size: 13px;
          line-height: 2.2;
        }

        .salon-button {
          display: inline-block;
          margin-top: 28px;
          padding: 13px 25px;
          border: 1px solid var(--salon-ink);
          color: var(--salon-ink);
          text-decoration: none;
          font-size: 11px;
          letter-spacing: .08em;
          transition: .25s;
        }

        .salon-button:hover {
          background: var(--salon-ink);
          color: white;
        }

        .salon-button span {
          margin-left: 25px;
        }

        .salon-hero-number {
          position: absolute;
          right: 7%;
          bottom: 30px;
          font-size: 10px;
          letter-spacing: .2em;
        }

        .salon-concept {
          padding: 115px 20px;
          text-align: center;
          background: white;
        }

        .salon-concept h2,
        .salon-staff h2,
        .salon-access h2,
        .salon-contact h2 {
          margin: 22px 0;
          font-family: Georgia, serif;
          font-size: clamp(27px, 3vw, 39px);
          line-height: 1.8;
          font-weight: 400;
          letter-spacing: .05em;
        }

        .salon-concept > p:last-child {
          max-width: 570px;
          margin: 25px auto 0;
          color: var(--salon-muted);
          font-size: 13px;
          line-height: 2.3;
        }

        .salon-menu {
          padding: 100px 10%;
          background: var(--salon-paper);
        }

        .salon-section-heading {
          display: flex;
          align-items: end;
          justify-content: space-between;
          margin-bottom: 45px;
        }

        .salon-section-heading h2,
        .salon-access h2 {
          margin: 10px 0;
          font-family: Georgia, serif;
          font-size: 35px;
          font-weight: 400;
        }

        .salon-section-heading > span {
          color: var(--salon-muted);
          font-size: 11px;
        }

        .salon-menu-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .salon-menu-card {
          padding: 32px 27px;
          background: white;
          border: 1px solid #e9e1d8;
        }

        .salon-menu-number {
          color: var(--salon-gold);
          font-family: Georgia, serif;
          font-size: 28px;
        }

        .salon-menu-card > p:first-of-type {
          margin-top: 20px;
          color: var(--salon-gold);
          font-size: 9px;
          letter-spacing: .16em;
        }

        .salon-menu-card h3 {
          margin: 8px 0;
          font-size: 18px;
          font-weight: 500;
        }

        .salon-menu-price {
          font-family: Georgia, serif;
          font-size: 22px;
        }

        .salon-menu-line {
          height: 1px;
          margin: 23px 0;
          background: #e7dfd6;
        }

        .salon-menu-description,
        .salon-small-note {
          color: var(--salon-muted);
          font-size: 11px;
        }

        .salon-small-note {
          margin-top: 22px;
        }

        .salon-staff {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 9%;
          padding: 100px 12%;
        }

        .salon-staff-image {
          min-height: 430px;
          background: url("https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1000&q=85") center / cover;
        }

        .salon-staff-content > p:not(.salon-eyebrow) {
          color: var(--salon-muted);
          font-size: 13px;
          line-height: 2.3;
        }

        .salon-staff-caption {
          display: inline-block;
          margin-top: 28px;
          color: var(--salon-gold);
          font-family: Georgia, serif;
          font-size: 14px;
        }

        .salon-access {
          padding: 90px 12%;
          background: var(--salon-paper);
          text-align: center;
        }

        .salon-info-table {
          max-width: 700px;
          margin: 35px auto 0;
          border-top: 1px solid #ded5ca;
          text-align: left;
        }

        .salon-info-table div {
          display: grid;
          grid-template-columns: 150px 1fr;
          padding: 17px 12px;
          border-bottom: 1px solid #ded5ca;
          font-size: 12px;
        }

        .salon-info-table span {
          color: var(--salon-muted);
        }

        .salon-info-table strong {
          font-weight: 500;
        }

        .salon-contact {
          padding: 95px 20px;
          background: #75675b;
          color: white;
          text-align: center;
        }

        .salon-contact .salon-eyebrow {
          color: #e5d1b9;
        }

        .salon-contact h2 {
          font-size: clamp(27px, 3vw, 39px);
        }

        .salon-contact > p:not(.salon-eyebrow) {
          color: #f1eae3;
          font-size: 12px;
        }

        .salon-button-light {
          border-color: white;
          color: white;
        }

        .salon-button-light:hover {
          background: white;
          color: #75675b;
        }

        .salon-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 35px 8%;
          background: white;
        }

        .salon-footer > p,
        .salon-footer > a:last-child {
          color: var(--salon-muted);
          font-size: 9px;
          letter-spacing: .08em;
          text-decoration: none;
        }

        @media (max-width: 700px) {
          .salon-header {
            height: auto;
            min-height: 75px;
            padding: 15px 5%;
            flex-wrap: wrap;
            gap: 15px;
          }

          .salon-logo span {
            font-size: 24px;
          }

          .salon-header nav {
            order: 3;
            width: 100%;
            justify-content: space-between;
            gap: 8px;
          }

          .salon-header nav a {
            font-size: 9px;
          }

          .salon-header-cta {
            font-size: 9px;
          }

          .salon-hero {
            min-height: 570px;
          }

          .salon-hero-image {
            background:
              linear-gradient(90deg, rgba(248,245,240,.9), rgba(248,245,240,.35)),
              url("https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1000&q=80") center / cover;
          }

          .salon-hero-content {
            padding: 65px 8%;
          }

          .salon-hero h1 {
            font-size: 43px;
          }

          .salon-concept {
            padding: 80px 8%;
          }

          .salon-menu {
            padding: 75px 7%;
          }

          .salon-section-heading {
            display: block;
          }

          .salon-section-heading > span {
            display: block;
            margin-top: 12px;
          }

          .salon-menu-grid {
            grid-template-columns: 1fr;
          }

          .salon-staff {
            grid-template-columns: 1fr;
            gap: 35px;
            padding: 75px 8%;
          }

          .salon-staff-image {
            min-height: 330px;
          }

          .salon-access {
            padding: 75px 7%;
          }

          .salon-info-table div {
            grid-template-columns: 95px 1fr;
            gap: 10px;
          }

          .salon-footer {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </main>
  );
}
