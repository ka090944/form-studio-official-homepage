
const plans = [
  {
    name: "STARTER",
    price: "79,800",
    description: "まずは必要な情報を、ひとつのページに。",
    pages: "1ページ",
    features: ["オリジナルデザイン", "スマートフォン対応", "事業・サービス紹介", "料金・アクセス掲載", "基本SEO設定"],
  },
  {
    name: "STANDARD",
    price: "149,800",
    description: "事業の魅力をしっかり伝える、基本のプラン。",
    pages: "約5ページ",
    features: ["オリジナルデザイン", "スマートフォン対応", "トップ・サービス・料金", "プロフィール・会社概要", "基本SEO設定"],
    popular: true,
  },
  {
    name: "PREMIUM",
    price: "228,000",
    description: "ブランドの世界観まで丁寧につくり込む。",
    pages: "7〜10ページ",
    features: ["フルカスタムデザイン", "スマートフォン対応", "ブランド設計・構成提案", "実績・FAQなどの掲載", "SEO・SNS連携設定"],
  },
];

const services = [
  { number: "01", title: "Web Design", text: "事業やブランドの魅力が伝わる、シンプルで洗練されたデザインを制作します。" },
  { number: "02", title: "Responsive", text: "スマートフォン・タブレット・パソコン、あらゆる画面で見やすく整えます。" },
  { number: "03", title: "Web Direction", text: "掲載内容やページ構成を整理し、目的に合ったホームページをご提案します。" },
];

const steps = [
  { number: "01", title: "ご相談・ヒアリング", text: "事業内容やホームページの目的、イメージをお聞きします。" },
  { number: "02", title: "構成・デザイン制作", text: "掲載内容を整理し、デザインとページ構成を作成します。" },
  { number: "03", title: "確認・修正", text: "仕上がりをご確認いただき、ご要望に合わせて調整します。" },
  { number: "04", title: "公開・納品", text: "最終確認後、ホームページを公開して納品します。" },
];

export default function Home() {
  return (
    <main>
      <header className="header">
        <a className="logo" href="#top">
          <span className="logo-mark">F.</span>
          <span className="logo-name">FORM STUDIO</span>
        </a>
        <nav>
          <a href="#service">SERVICE</a>
          <a href="#works">WORKS</a>
          <a href="#price">PRICE</a>
          <a href="#about">ABOUT</a>
        </nav>
        <a className="header-contact" href="#contact">CONTACT <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-inner">
          <p className="eyebrow"><span /> WEB DESIGN & CREATIVE STUDIO</p>
          <h1>
            Your business,
            <br />
            <span>beautifully</span> expressed.
          </h1>
          <p className="hero-copy">
            想いを、伝わるカタチに。
            <br />
            事業の魅力を引き出すホームページを。
          </p>
          <a className="text-link" href="#service">DISCOVER MORE <span>↘</span></a>
          <div className="hero-index">01 / 06</div>
        </div>
        <div className="hero-visual" aria-label="FORM STUDIOのデザインイメージ">
          <div className="visual-top"><span>FORM STUDIO</span><span>CREATIVE DIRECTION / 2027</span></div>
          <div className="visual-center">
            <span className="visual-small">DESIGN WITH PURPOSE.</span>
            <div className="visual-shape"><span>F</span></div>
            <span className="visual-caption">A NEW PERSPECTIVE<br />FOR YOUR BUSINESS.</span>
          </div>
          <div className="visual-bottom"><span>WEB DESIGN</span><span>01 — 2027</span></div>
        </div>
        <div className="hero-side">SAPPORO, JAPAN — AVAILABLE NATIONWIDE</div>
      </section>

      <section className="intro section-pad">
        <p className="eyebrow">OUR PHILOSOPHY</p>
        <h2>
          ただ作るだけではなく、
          <br />
          <span>伝わるホームページ</span>を。
        </h2>
        <p className="intro-text">
          ホームページは、事業の第一印象をつくる大切な場所。
          <br />
          FORM STUDIOは、デザインの美しさだけでなく、
          <br />
          伝えたい想いや価値が届くWebサイトを制作します。
        </p>
        <div className="intro-line"><span>DESIGN</span><span>×</span><span>STRATEGY</span><span>×</span><span>VALUE</span></div>
      </section>

      <section className="service section-pad" id="service">
        <div className="section-heading">
          <div><p className="eyebrow">WHAT WE DO</p><h2>SERVICE<span>.</span></h2></div>
          <p>目的に合わせた設計とデザインで、<br />事業の魅力を伝えるWebサイトを。</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <div className="service-icon">{service.number === "01" ? "✳" : service.number === "02" ? "▱" : "⌘"}</div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="works section-pad" id="works">
        <div className="section-heading">
          <div><p className="eyebrow">SELECTED PROJECT</p><h2>WORKS<span>.</span></h2></div>
          <p>制作イメージをご覧いただけます。<br />実際の制作事例は順次掲載予定です。</p>
        </div>
        <div className="works-feature">
          <div className="work-browser">
            <div className="browser-bar"><span>● ● ●</span><span>RESET — PERSONAL TRAINING</span><span>↗</span></div>
            <div className="reset-preview">
              <div className="reset-nav">RESET <span>PERSONAL TRAINING</span></div>
              <div className="reset-content">
                <p>CHANGE YOUR LIFE.</p>
                <h3>新しい自分に、<br />出会うために。</h3>
                <span>PERSONAL TRAINING / SAPPORO</span>
              </div>
              <div className="reset-bottom">RESET — 90 DAYS PROGRAM</div>
            </div>
          </div>
          <div className="work-info">
            <p className="eyebrow">01 / PERSONAL TRAINING</p>
            <h3>RESET</h3>
            <p>パーソナルトレーニング事業のブランドサイトを想定した制作イメージ。サービスの特徴や想いを、落ち着いたデザインで伝えます。</p>
            <span className="work-tag">BRAND WEBSITE</span>
          </div>
        </div>
        <p className="works-note">※掲載画面は制作イメージです。実際の公開サイト・制作事例とは異なります。</p>
      </section>

      <section className="price section-pad" id="price">
        <div className="section-heading">
          <div><p className="eyebrow">PRICING PLAN</p><h2>PRICE<span>.</span></h2></div>
          <p>目的や必要なページ数に合わせて、<br />最適なプランをお選びいただけます。</p>
        </div>
        <div className="plan-grid">
          {plans.map((plan) => (
            <article className={`plan-card ${plan.popular ? "popular" : ""}`} key={plan.name}>
              {plan.popular && <div className="popular-label">RECOMMENDED</div>}
              <p className="plan-name">{plan.name}</p>
              <p className="plan-desc">{plan.description}</p>
              <p className="plan-price"><span>¥</span>{plan.price}<small>〜</small></p>
              <p className="plan-tax">税込・制作費</p>
              <div className="plan-pages">{plan.pages}</div>
              <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="option-area">
          <h3>OPTION MENU</h3>
          <div className="option-list">
            <p><span>追加ページ</span><strong>¥11,000〜</strong></p>
            <p><span>お問い合わせフォーム</span><strong>¥15,000〜</strong></p>
            <p><span>予約フォーム連携</span><strong>¥22,000〜</strong></p>
            <p><span>ブログ機能</span><strong>¥33,000〜</strong></p>
            <p><span>ロゴ制作</span><strong>¥22,000〜</strong></p>
            <p><span>アクセス解析設定</span><strong>¥5,500〜</strong></p>
          </div>
          <p className="price-note">※掲載価格は税込の目安です。内容・ページ数・機能によりお見積もりいたします。ドメイン・外部サービス等の費用は別途必要となる場合があります。</p>
        </div>
        <div className="maintenance">
          <div><p className="eyebrow">AFTER SUPPORT</p><h3>公開後の運用サポート</h3><p>ホームページを安心して運用できるよう、公開後の管理・更新もサポートします。</p></div>
          <div className="maintenance-prices"><p><span>サーバー管理</span><strong>¥2,200 / 月</strong></p><p><span>基本保守</span><strong>¥3,300 / 月〜</strong></p><p><span>運用サポート</span><strong>¥5,500 / 月〜</strong></p></div>
        </div>
      </section>

      <section className="flow section-pad" id="flow">
        <div className="section-heading">
          <div><p className="eyebrow">PRODUCTION PROCESS</p><h2>FLOW<span>.</span></h2></div>
          <p>ご相談から公開まで、<br />一つひとつ丁寧に進めていきます。</p>
        </div>
        <div className="flow-list">
          {steps.map((step) => (
            <div className="flow-item" key={step.number}>
              <span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p><b>↗</b>
            </div>
          ))}
        </div>
      </section>

      <section className="about section-pad" id="about">
        <div className="about-left"><p className="eyebrow">ABOUT US</p><h2>ABOUT<span>.</span></h2><div className="about-mark">F.</div></div>
        <div className="about-right">
          <p className="about-lead">Design that gives<br />your business a form.</p>
          <p>FORM STUDIOは、個人事業主様や小規模店舗様を中心に、ホームページの企画・デザイン・制作を行うWeb制作スタジオです。</p>
          <p>大切にしているのは、見た目の美しさと、伝えたい情報の分かりやすさ。お客様の事業に寄り添い、その魅力が伝わるWebサイトを形にします。</p>
          <div className="about-details"><p><span>NAME</span>FORM STUDIO</p><p><span>LOCATION</span>SAPPORO, HOKKAIDO / JAPAN</p><p><span>BUSINESS</span>WEB DESIGN / WEBSITE PRODUCTION</p><p><span>SUPPORT</span>JAPAN WIDE / ONLINE</p></div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <p className="eyebrow">COMING SOON</p>
        <h2>Let's create<br /><span>something meaningful.</span></h2>
        <p>FORM STUDIOは、2027年1月の本格始動に向けて準備中です。</p>
        <span className="contact-status">NEW PROJECTS — COMING JANUARY 2027</span>
      </section>

      <footer className="footer">
        <a className="logo" href="#top"><span className="logo-mark">F.</span><span className="logo-name">FORM STUDIO</span></a>
        <p>DESIGN WITH PURPOSE. © 2027 FORM STUDIO.</p>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
