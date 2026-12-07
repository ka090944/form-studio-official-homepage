
"use client";

export default function SalonPage() {
  const menus = [
    {
      name: "フェイシャルケア",
      description: "肌の状態に合わせた丁寧なフェイシャルケア。",
      price: "¥8,800〜",
      time: "60分",
    },
    {
      name: "ボディトリートメント",
      description: "心と身体をゆっくり整えるリラクゼーション。",
      price: "¥11,000〜",
      time: "90分",
    },
    {
      name: "スペシャルコース",
      description: "お悩みに合わせた特別なトータルケア。",
      price: "¥15,400〜",
      time: "120分",
    },
  ];

  return (
    <main className="salon">
      <header className="header">
        <a href="#top" className="logo">
          Lueur <span>BEAUTY STUDIO</span>
        </a>
        <nav>
          <a href="#concept">CONCEPT</a>
          <a href="#menu">MENU</a>
          <a href="#access">ACCESS</a>
          <a href="#contact" className="nav-button">ご予約・お問い合わせ</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-content">
          <p className="eyebrow">A MOMENT FOR YOURSELF</p>
          <h1>
            自分を大切にする、
            <br />
            特別なひとときを。
          </h1>
          <p className="hero-text">
            日常から少し離れて、心と身体を整える。
            <br />
            あなた本来の美しさを引き出すプライベートサロン。
          </p>
          <a href="#menu" className="primary-button">
            メニューを見る
          </a>
        </div>
      </section>

      <section className="concept section" id="concept">
        <p className="eyebrow">OUR CONCEPT</p>
        <h2>美しさは、心地よさから。</h2>
        <p className="section-text">
          Lueur Beauty Studioは、一人ひとりのお客様に寄り添う
          プライベートビューティーサロンです。
          <br />
          忙しい毎日の中で、自分自身と向き合う時間を。
          <br />
          落ち着いた空間と丁寧な施術で、心まで満たされる時間をお届けします。
        </p>
        <div className="concept-image" />
      </section>

      <section className="menu-section section" id="menu">
        <p className="eyebrow">TREATMENT MENU</p>
        <h2>MENU</h2>
        <p className="section-text">
          お客様のお悩みやご希望に合わせたメニューをご用意しています。
        </p>

        <div className="menu-grid">
          {menus.map((menu) => (
            <article className="menu-card" key={menu.name}>
              <div className="menu-line" />
              <h3>{menu.name}</h3>
              <p>{menu.description}</p>
              <div className="menu-bottom">
                <span>{menu.time}</span>
                <strong>{menu.price}</strong>
              </div>
            </article>
          ))}
        </div>
        <p className="note">※ 表示価格は制作サンプル用の架空の料金です。</p>
      </section>

      <section className="staff section">
        <div className="staff-image" />
        <div className="staff-content">
          <p className="eyebrow">STAFF</p>
          <h2>一人ひとりに、<br />丁寧に向き合う。</h2>
          <p>
            お客様が安心して過ごせるよう、
            カウンセリングから施術まで丁寧に対応いたします。
            初めての方もお気軽にご相談ください。
          </p>
          <span className="staff-name">代表・セラピスト　YUKI</span>
        </div>
      </section>

      <section className="access section" id="access">
        <p className="eyebrow">ACCESS</p>
        <h2>店舗情報</h2>
        <div className="access-box">
          <div className="access-image" />
          <div className="access-info">
            <h3>Lueur Beauty Studio</h3>
            <dl>
              <div><dt>住所</dt><dd>北海道札幌市中央区（架空の住所）</dd></div>
              <div><dt>営業時間</dt><dd>10:00〜19:00</dd></div>
              <div><dt>定休日</dt><dd>毎週水曜日</dd></div>
              <div><dt>予約方法</dt><dd>お電話・公式LINE</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="eyebrow">RESERVATION</p>
        <h2>自分をいたわる時間を、<br />はじめませんか。</h2>
        <p>ご予約・お問い合わせはお気軽にご連絡ください。</p>
        <a href="mailto:info@example.com" className="primary-button">
          お問い合わせ
        </a>
      </section>

      <footer className="footer">
        <a href="#top" className="logo">
          Lueur <span>BEAUTY STUDIO</span>
        </a>
        <p>© 2026 Lueur Beauty Studio</p>
        <p className="sample-label">FORM STUDIO WEBSITE SAMPLE</p>
      </footer>

      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .salon {
          color: #403b36;
          background: #fbf9f5;
          font-family: "Noto Sans JP", sans-serif;
          overflow: hidden;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        .header {
          height: 82px;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #fbf9f5;
        }

        .logo {
          font-family: Georgia, serif;
          font-size: 27px;
          letter-spacing: 2px;
        }

        .logo span {
          display: block;
          font-family: Arial, sans-serif;
          font-size: 9px;
          letter-spacing: 3px;
          margin-top: 3px;
        }

        nav {
          display: flex;
          align-items: center;
          gap: 28px;
          font-size: 11px;
          letter-spacing: 1px;
        }

        .nav-button {
          border: 1px solid #9b8065;
          padding: 12px 18px;
          letter-spacing: 0;
        }

        .hero {
          min-height: 620px;
          display: flex;
          align-items: center;
          padding: 80px 10%;
          background:
            linear-gradient(90deg, rgba(36, 30, 24, .58), rgba(36, 30, 24, .08)),
            url("https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=2000&q=85") center/cover;
          color: white;
        }

        .hero-content {
          max-width: 620px;
        }

        .eyebrow {
          font-size: 10px;
          letter-spacing: 4px;
          color: #a7896c;
          margin-bottom: 20px;
        }

        .hero .eyebrow {
          color: #e7d5c1;
        }

        h1 {
          font-family: Georgia, "Noto Serif JP", serif;
          font-size: clamp(34px, 5vw, 58px);
          line-height: 1.65;
          font-weight: 400;
          margin: 0 0 22px;
        }

        .hero-text {
          font-size: 14px;
          line-height: 2.2;
          margin-bottom: 35px;
        }

        .primary-button {
          display: inline-block;
          background: #92765b;
          color: white;
          padding: 16px 35px;
          font-size: 12px;
          letter-spacing: 1px;
          transition: .3s;
        }

        .primary-button:hover {
          background: #6f5944;
          transform: translateY(-2px);
        }

        .section {
          padding: 110px 10%;
          text-align: center;
        }

        h2 {
          font-family: Georgia, "Noto Serif JP", serif;
          font-size: clamp(27px, 3.5vw, 38px);
          font-weight: 400;
          margin: 0 0 25px;
          line-height: 1.6;
        }

        .section-text {
          font-size: 13px;
          line-height: 2.4;
          color: #777067;
        }

        .concept-image {
          height: 350px;
          max-width: 850px;
          margin: 55px auto 0;
          background: url("https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=85") center/cover;
        }

        .menu-section {
          background: #f2eee8;
        }

        .menu-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          max-width: 1000px;
          margin: 55px auto 0;
          text-align: left;
        }

        .menu-card {
          background: #fbf9f5;
          padding: 35px 27px;
        }

        .menu-line {
          width: 35px;
          height: 2px;
          background: #aa8b6b;
          margin-bottom: 25px;
        }

        .menu-card h3 {
          font-family: Georgia, "Noto Serif JP", serif;
          font-size: 19px;
          font-weight: 400;
        }

        .menu-card p {
          min-height: 60px;
          color: #777067;
          font-size: 12px;
          line-height: 2;
        }

        .menu-bottom {
          border-top: 1px solid #e5dfd7;
          padding-top: 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 12px;
        }

        .menu-bottom strong {
          font-family: Georgia, serif;
          font-size: 19px;
          font-weight: 400;
        }

        .note {
          color: #8b8379;
          font-size: 10px;
          margin-top: 20px;
        }

        .staff {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 70px;
          align-items: center;
          text-align: left;
        }

        .staff-image {
          min-height: 430px;
          background: url("https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=85") center/cover;
        }

        .staff-content p:not(.eyebrow) {
          color: #777067;
          font-size: 13px;
          line-height: 2.4;
        }

        .staff-name {
          display: block;
          margin-top: 28px;
          font-size: 12px;
        }

        .access {
          background: #f2eee8;
        }

        .access-box {
          display: grid;
          grid-template-columns: 1fr 1fr;
          max-width: 950px;
          margin: 45px auto 0;
          background: #fbf9f5;
          text-align: left;
        }

        .access-image {
          min-height: 320px;
          background: url("https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85") center/cover;
        }

        .access-info {
          padding: 35px;
        }

        .access-info h3 {
          font-family: Georgia, serif;
          font-size: 23px;
          font-weight: 400;
          margin-bottom: 30px;
        }

        dl {
          margin: 0;
        }

        dl div {
          display: grid;
          grid-template-columns: 90px 1fr;
          border-bottom: 1px solid #e8e1d8;
          padding: 13px 0;
          font-size: 12px;
        }

        dt {
          color: #94785c;
        }

        dd {
          margin: 0;
          line-height: 1.8;
        }

        .contact {
          padding: 100px 20px;
          text-align: center;
        }

        .contact h2 {
          margin-bottom: 20px;
        }

        .contact p:not(.eyebrow) {
          color: #777067;
          font-size: 12px;
          margin-bottom: 30px;
        }

        .footer {
          padding: 45px 20px;
          text-align: center;
          background: #eae4dc;
        }

        .footer p {
          font-size: 10px;
          color: #81796f;
          margin-top: 20px;
        }

        .footer .sample-label {
          letter-spacing: 3px;
          font-size: 9px;
        }

        @media (max-width: 700px) {
          .header {
            height: auto;
            min-height: 75px;
            padding: 18px 6%;
          }

          .logo {
            font-size: 23px;
          }

          nav {
            gap: 12px;
          }

          nav a:not(.nav-button) {
            display: none;
          }

          .nav-button {
            padding: 10px 12px;
            font-size: 10px;
          }

          .hero {
            min-height: 560px;
            padding: 70px 7%;
            background-position: 60% center;
          }

          .hero-text {
            font-size: 12px;
          }

          .section {
            padding: 75px 7%;
          }

          .concept-image {
            height: 240px;
            margin-top: 35px;
          }

          .menu-grid {
            grid-template-columns: 1fr;
            gap: 14px;
            margin-top: 35px;
          }

          .menu-card {
            padding: 28px 24px;
          }

          .menu-card p {
            min-height: 0;
          }

          .staff {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .staff-image {
            min-height: 300px;
          }

          .access-box {
            grid-template-columns: 1fr;
          }

          .access-image {
            min-height: 220px;
          }

          .access-info {
            padding: 25px 20px;
          }

          dl div {
            grid-template-columns: 75px 1fr;
            font-size: 11px;
          }

          .contact {
            padding: 75px 7%;
          }
        }
      `}</style>
    </main>
  );
}
