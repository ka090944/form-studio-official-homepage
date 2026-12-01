const plans = [
  {
    name: "シンプルプラン",
    subtitle: "まずはホームページを持ちたい方へ",
    price: "79,800",
    pages: "1ページ",
    features: ["オリジナルデザイン", "スマートフォン対応", "事業・サービス紹介", "料金・アクセス掲載", "基本SEO設定"],
  },
  {
    name: "スタンダードプラン",
    subtitle: "事業の魅力をしっかり伝えたい方へ",
    price: "149,800",
    pages: "約5ページ",
    features: ["オリジナルデザイン", "スマートフォン対応", "サービス・料金ページ", "プロフィール・会社概要", "基本SEO設定"],
    popular: true,
  },
  {
    name: "プレミアムプラン",
    subtitle: "ブランドの世界観まで作り込みたい方へ",
    price: "228,000",
    pages: "7〜10ページ",
    features: ["オーダーメイドデザイン", "スマートフォン対応", "ブランド設計・構成提案", "実績・よくある質問の掲載", "SEO・SNS連携設定"],
  },
];

const services = [
  {
    number: "01",
    title: "ホームページ制作",
    text: "事業やお店の魅力が伝わる、見やすく洗練されたホームページを制作します。",
  },
  {
    number: "02",
    title: "スマートフォン対応",
    text: "スマートフォン・タブレット・パソコンなど、画面に合わせて見やすく表示します。",
  },
  {
    number: "03",
    title: "企画・構成のご提案",
    text: "掲載内容やページ構成を整理し、目的に合ったホームページをご提案します。",
  },
];

const steps = [
  { number: "01", title: "ご相談・ヒアリング", text: "事業内容や制作の目的、ご希望のイメージをお聞きします。" },
  { number: "02", title: "構成・デザイン制作", text: "掲載内容を整理し、ページ構成とデザインを作成します。" },
  { number: "03", title: "ご確認・修正", text: "仕上がりをご確認いただき、ご要望に合わせて調整します。" },
  { number: "04", title: "公開・納品", text: "最終確認後、ホームページを公開して納品します。" },
];

function ServiceIcon({ number }: { number: string }) {
  return (
    <div className="service-icon" aria-hidden="true">
      {number === "01" ? (
        <svg viewBox="0 0 48 48" fill="none">
          <rect x="8" y="9" width="32" height="29" rx="2" />
          <path d="M8 17h32M14 23h20M14 28h20M14 33h12" />
        </svg>
      ) : number === "02" ? (
        <svg viewBox="0 0 48 48" fill="none">
          <rect x="14" y="5" width="20" height="38" rx="3" />
          <path d="M21 10h6M21 37h6" />
        </svg>
      ) : (
        <svg viewBox="0 0 48 48" fill="none">
          <path d="M8 13h32M8 24h32M8 35h21" />
          <circle cx="35" cy="35" r="5" />
        </svg>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="header">
        <a className="logo" href="#top">
          <img className="logo-symbol" src="/fs-monogram.svg" alt="FORM STUDIO" />
          <span className="logo-name">FORM STUDIO</span>
        </a>
        <nav>
          <a href="#service">サービス</a>
          <a href="#works">制作イメージ</a>
          <a href="#price">料金</a>
          <a href="#about">スタジオ紹介</a>
        </nav>
        <a className="header-contact" href="#contact">お問い合わせ <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-inner">
          <p className="eyebrow"><span /> ホームページ制作・Webデザイン</p>
          <h1>
            想いを、
            <br />
            <span>伝わるカタチ</span>に。
          </h1>
          <p className="hero-copy">
            あなたの事業の魅力を、もっと多くの人へ。
            <br />
            シンプルで美しく、伝わりやすいホームページを。
          </p>
          <a className="text-link" href="#service">サービスを見る <span>↘</span></a>
          <div className="hero-index">FORM STUDIO — 2027</div>
        </div>
        <div className="hero-visual" aria-label="FORM STUDIOのデザインイメージ">
          <div className="visual-top"><span>FORM STUDIO</span><span>WEB DESIGN</span></div>
          <div className="visual-center">
            <span className="visual-small">DESIGN WITH PURPOSE</span>
            <div className="visual-shape visual-logo">
              <img src="/fs-monogram.svg" alt="FORM STUDIO" />
            </div>
            <span className="visual-caption">あなたの事業に、<br />ふさわしいデザインを。</span>
          </div>
          <div className="visual-bottom"><span>WEB PRODUCTION</span><span>01 — 2027</span></div>
        </div>
        <div className="hero-side">札幌を拠点に全国対応</div>
      </section>

      <section className="intro section-pad">
        <p className="eyebrow">FORM STUDIOについて</p>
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
          伝えたい想いや価値が届くホームページを制作します。
        </p>
        <div className="intro-line"><span>デザイン</span><span>×</span><span>伝わりやすさ</span><span>×</span><span>価値</span></div>
      </section>

      <section className="service section-pad" id="service">
        <div className="section-heading">
          <div><p className="eyebrow">サービス内容</p><h2>できること<span>.</span></h2></div>
          <p>目的に合わせた設計とデザインで、<br />事業の魅力を伝えるホームページを。</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <ServiceIcon number={service.number} />
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="works section-pad" id="works">
        <div className="section-heading">
          <div><p className="eyebrow">制作イメージ</p><h2>制作サンプル<span>.</span></h2></div>
          <p>ホームページの仕上がりをイメージできるよう、<br />デザインサンプルをご紹介します。</p>
        </div>

        <div className="works-feature">
          <div className="device-showcase">
            <div className="desktop-device">
              <div className="desktop-screen">
                <div className="browser-bar">
                  <span>● ● ●</span>
                  <span>RESET — PERSONAL TRAINING</span>
                  <span>↗</span>
                </div>
                <div className="reset-preview">
                  <div className="reset-nav">
                    RESET <span>PERSONAL TRAINING</span>
                    <span className="reset-menu">MENU　 ☰</span>
                  </div>
                  <div className="reset-content">
                    <p>CHANGE YOUR LIFE.</p>
                    <h3>新しい自分に、<br />出会うために。</h3>
                    <span>90日間のパーソナルトレーニング</span>
                    <div className="preview-button">プログラムについて　 →</div>
                  </div>
                  <div className="reset-bottom">TRAINING　 /　 NUTRITION　 /　 LIFESTYLE</div>
                </div>
              </div>
              <div className="desktop-base"></div>
            </div>

            <div className="phone-device">
              <div className="phone-frame">
                <div className="phone-camera"></div>
                <div className="phone-screen">
                  <div className="phone-status">
                    <span>9:41</span>
                    <span>●●●　▰</span>
                  </div>
                  <div className="phone-nav">
                    <strong>RESET</strong>
                    <span>☰</span>
                  </div>
                  <div className="phone-hero">
                    <span>PERSONAL TRAINING</span>
                    <h3>新しい自分に、<br />出会うために。</h3>
                    <p>理想の身体と、新しい習慣を。</p>
                    <div className="phone-hero-mark">R</div>
                  </div>
                  <div className="phone-section">
                    <span>OUR PROGRAM</span>
                    <strong>90日間の卒業プログラム</strong>
                    <p>身体づくりの知識を身につけ、自分で続けられる習慣へ。</p>
                  </div>
                  <div className="phone-section phone-price">
                    <span>COURSE</span>
                    <strong>PERSONAL PLAN</strong>
                    <b>¥88,000</b>
                    <small>90日間プログラム</small>
                  </div>
                  <div className="phone-cta">体験トレーニングはこちら　→</div>
                </div>
              </div>
              <span className="phone-caption">SMARTPHONE VIEW</span>
            </div>
          </div>

          <div className="work-info">
            <p className="eyebrow">制作サンプル 01</p>
            <h3>RESET</h3>
            <p className="work-description">
              パーソナルトレーニング事業を想定したホームページ。
              ブランドの世界観を表現しながら、サービス内容や料金、
              体験案内まで分かりやすく整理したデザインです。
            </p>
            <div className="work-details">
              <div><span>業種</span><strong>パーソナルトレーニング</strong></div>
              <div><span>デザイン</span><strong>ブラック × ゴールド</strong></div>
              <div><span>対応</span><strong>PC・スマートフォン</strong></div>
              <div><span>構成</span><strong>サービス・料金・体験案内</strong></div>
            </div>
            <span className="work-tag">制作サンプル</span>
          </div>
        </div>
        <p className="works-note">※画面は制作イメージです。実際の制作事例・表示内容とは異なる場合があります。</p>
      </section>

      <section className="price section-pad" id="price">
        <div className="section-heading">
          <div><p className="eyebrow">制作料金</p><h2>料金プラン<span>.</span></h2></div>
          <p>目的や必要なページ数に合わせて、<br />最適なプランをお選びいただけます。</p>
        </div>
        <div className="plan-grid">
          {plans.map((plan) => (
            <article className={`plan-card ${plan.popular ? "popular" : ""}`} key={plan.name}>
              {plan.popular && <div className="popular-label">おすすめ</div>}
              <p className="plan-name">{plan.name}</p>
              <p className="plan-desc">{plan.subtitle}</p>
              <p className="plan-price"><span>¥</span>{plan.price}<small>〜</small></p>
              <p className="plan-tax">税込・制作費</p>
              <div className="plan-pages">{plan.pages}</div>
              <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="option-area">
          <h3>追加オプション</h3>
          <div className="option-list">
            <p><span>追加ページ</span><strong>¥11,000〜</strong></p>
            <p><span>お問い合わせフォーム</span><strong>¥15,000〜</strong></p>
            <p><span>予約フォーム連携</span><strong>¥22,000〜</strong></p>
            <p><span>ブログ機能</span><strong>¥33,000〜</strong></p>
            <p><span>ロゴ制作</span><strong>¥22,000〜</strong></p>
            <p><span>アクセス解析設定</span><strong>¥5,500〜</strong></p>
          </div>
          <p className="price-note">※掲載価格は税込の目安です。内容・ページ数・機能により正式なお見積もりをいたします。ドメイン・外部サービス等の費用は別途必要となる場合があります。</p>
        </div>
        <div className="maintenance">
          <div><p className="eyebrow">公開後のサポート</p><h3>運用・管理サポート</h3><p>公開後も安心してホームページを運用できるよう、管理や更新をサポートします。</p></div>
          <div className="maintenance-prices">
            <p><span>サーバー管理</span><strong>月額 ¥2,200</strong></p>
            <p><span>基本保守</span><strong>月額 ¥3,300〜</strong></p>
            <p><span>運用サポート</span><strong>月額 ¥5,500〜</strong></p>
          </div>
        </div>
      </section>

      <section className="flow section-pad" id="flow">
        <div className="section-heading">
          <div><p className="eyebrow">制作の流れ</p><h2>ご依頼から公開まで<span>.</span></h2></div>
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
        <div className="about-left">
          <p className="eyebrow">スタジオ紹介</p>
          <h2>FORM STUDIO<span>.</span></h2>
          <div className="about-mark">
            <img src="/fs-monogram.svg" alt="FORM STUDIO" />
          </div>
        </div>
        <div className="about-right">
          <p className="about-lead">事業の魅力を、<br />デザインの力で伝える。</p>
          <p>FORM STUDIOは、個人事業主様や小規模店舗様を中心に、ホームページの企画・デザイン・制作を行うWeb制作スタジオです。</p>
          <p>大切にしているのは、見た目の美しさと、伝えたい情報の分かりやすさ。お客様の事業に寄り添い、その魅力が伝わるホームページを形にします。</p>
          <div className="about-details">
            <p><span>名称</span>FORM STUDIO</p>
            <p><span>拠点</span>北海道札幌市</p>
            <p><span>事業内容</span>ホームページ企画・デザイン・制作</p>
            <p><span>対応エリア</span>札幌を中心に全国対応</p>
          </div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <p className="eyebrow">2027年1月 始動予定</p>
        <h2>あなたの事業に、<br /><span>新しいカタチを。</span></h2>
        <p>FORM STUDIOは、2027年1月の本格始動に向けて準備中です。</p>
        <span className="contact-status">ご相談・制作の受付開始に向けて準備中</span>
      </section>

      <footer className="footer">
        <a className="logo" href="#top">
          <img className="logo-symbol" src="/fs-monogram.svg" alt="FORM STUDIO" />
          <span className="logo-name">FORM STUDIO</span>
        </a>
        <p>あなたの事業に、伝わるデザインを。</p>
        <a href="#top">ページ上部へ ↑</a>
      </footer>
    </main>
  );
}
