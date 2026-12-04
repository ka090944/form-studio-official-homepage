"use client";

import { useState, type FormEvent } from "react";

type Page = "HOME" | "SERVICE" | "WORKS" | "ABOUT" | "CONTACT";

const navItems: Page[] = [
  "HOME",
  "SERVICE",
  "WORKS",
  "ABOUT",
  "CONTACT",
];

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
    popular: true,
    features: ["オリジナルデザイン", "スマートフォン対応", "サービス・料金ページ", "プロフィール・会社概要", "基本SEO設定"],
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

const options = [
  ["追加ページ", "¥11,000〜"],
  ["お問い合わせフォーム", "¥15,000〜"],
  ["予約フォーム連携", "¥22,000〜"],
  ["ブログ機能", "¥33,000〜"],
  ["ロゴ制作", "¥22,000〜"],
  ["アクセス解析設定", "¥5,500〜"],
];

const maintenance = [
  ["サーバー管理", "月額 ¥2,200"],
  ["基本保守", "月額 ¥3,300〜"],
  ["運用サポート", "月額 ¥5,500〜"],
];

export default function Home() {
  const [page, setPage] = useState<Page>("HOME");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  function navigate(next: Page) {
    setMenuOpen(false);
    if (next === page) return;
    setPage(next);
    setFormMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setFormMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "送信できませんでした。");
      }

      form.reset();
      setFormMessage("お問い合わせを受け付けました。ありがとうございます。");
    } catch (error) {
      setFormMessage(
        error instanceof Error
          ? error.message
          : "送信に失敗しました。時間をおいて再度お試しください。"
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="site-shell">
      <header className="site-header">
        <button className="brand" onClick={() => navigate("HOME")} aria-label="FORM STUDIO HOME">
          <span className="brand-symbol">
            <img src="/fs-monogram.svg" alt="" />
          </span>
          <span className="brand-word">FORM STUDIO</span>
        </button>

        <button
          className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="メニューを開く"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>

        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
          {navItems.map((item, index) => (
            <button
              key={item}
              className={page === item ? "nav-item active" : "nav-item"}
              onClick={() => navigate(item)}
            >
              <span className="nav-index">0{index + 1}</span>
              {item}
            </button>
          ))}
        </nav>

        <button className="header-cta" onClick={() => navigate("CONTACT")}>
          お問い合わせ <span>↗</span>
        </button>
      </header>

      <div className="page-progress">
        <span>FORM STUDIO</span>
        <i />
        <span>{page}</span>
      </div>

      <div className="page-view" key={page}>
        {page === "HOME" && (
          <>
            <section className="hero">
              <div className="hero-copy">
                <p className="eyebrow reveal">WEB DESIGN & DEVELOPMENT</p>
                <h1 className="hero-heading reveal delay-1">
                  Ideas into
                  <br />
                  <em>Form.</em>
                </h1>
                <p className="hero-japanese reveal delay-2">
                  想いを、伝わるカタチへ。
                </p>
                <p className="hero-description reveal delay-3">
                  あなたの事業の魅力を、もっと多くの人へ。
                  <br />
                  シンプルで美しく、伝わりやすいホームページを。
                </p>
                <button className="line-link reveal delay-3" onClick={() => navigate("SERVICE")}>
                  サービスを見る <span>↗</span>
                </button>
              </div>

              <div className="hero-art" aria-label="FORM STUDIO brand visual">
                <div className="art-top">
                  <span>FORM STUDIO</span>
                  <span>EST. 2027</span>
                </div>
                <div className="art-center">
                  <div className="art-orbit orbit-one" />
                  <div className="art-orbit orbit-two" />
                  <img src="/fs-monogram.svg" alt="FORM STUDIO" className="hero-logo-draw" />
                  <span className="art-caption">DESIGN WITH PURPOSE</span>
                </div>
                <div className="art-bottom">
                  <span>WEB DESIGN</span>
                  <span>札幌 / JAPAN</span>
                </div>
              </div>

              <div className="hero-side-note">SAPPORO — JAPAN / AVAILABLE NATIONWIDE</div>
              <div className="scroll-cue"><span /> SCROLL TO EXPLORE</div>
            </section>

            <section className="philosophy section-wrap">
              <div className="section-kicker">01 / PHILOSOPHY</div>
              <div className="philosophy-content">
                <h2>
                  ただ作るだけではなく、
                  <br />
                  <span>伝わるホームページ</span>を。
                </h2>
                <p>
                  ホームページは、事業の第一印象をつくる大切な場所。
                  FORM STUDIOは、デザインの美しさだけでなく、
                  伝えたい想いや価値が届くホームページを制作します。
                </p>
                <div className="philosophy-tags">
                  <span>DESIGN</span><b>×</b><span>COMMUNICATION</span><b>×</b><span>VALUE</span>
                </div>
              </div>
            </section>

            <section className="home-services section-wrap">
              <SectionHeading number="02" kicker="WHAT WE DO" title="Our Service" />
              <div className="service-grid">
                {services.map((service) => (
                  <article className="service-card" key={service.number}>
                    <span className="service-card-number">{service.number}</span>
                    <div className="service-card-icon">
                      {service.number === "01" ? "↗" : service.number === "02" ? "▯" : "⌘"}
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </article>
                ))}
              </div>
              <button className="line-link" onClick={() => navigate("SERVICE")}>
                サービス詳細 <span>↗</span>
              </button>
            </section>

            <section className="home-works section-wrap">
              <SectionHeading number="03" kicker="SELECTED PROJECTS" title="Works" />
              <div className="works-coming">
                <span>PROJECT ARCHIVE</span>
                <h3>Quality over quantity.</h3>
                <p>公開許可をいただいた実案件のみ、制作実績として掲載します。</p>
                <button className="line-link" onClick={() => navigate("WORKS")}>
                  制作実績を見る <span>↗</span>
                </button>
              </div>
            </section>

            <ContactBanner onClick={() => navigate("CONTACT")} />
          </>
        )}

        {page === "SERVICE" && (
          <>
            <PageHero number="01" kicker="WHAT WE DO" title="Our Service" subtitle="目的に合わせた設計とデザインで、事業の魅力を伝えるホームページを。" />

            <section className="section-wrap service-detail">
              <div className="section-kicker">OUR SERVICES</div>
              {services.map((service) => (
                <article className="service-detail-row" key={service.number}>
                  <span>{service.number}</span>
                  <div><h2>{service.title}</h2><p>{service.text}</p></div>
                  <b>↗</b>
                </article>
              ))}
            </section>

            <section className="section-wrap pricing-section">
              <SectionHeading number="02" kicker="PRODUCTION PRICE" title="Pricing" />
              <p className="section-intro">目的や必要なページ数に合わせて、最適なプランをお選びいただけます。</p>
              <div className="plan-grid">
                {plans.map((plan) => (
                  <article className={`plan-card ${plan.popular ? "plan-popular" : ""}`} key={plan.name}>
                    {plan.popular && <span className="popular-label">RECOMMENDED</span>}
                    <p className="plan-name">{plan.name}</p>
                    <p className="plan-subtitle">{plan.subtitle}</p>
                    <p className="plan-price"><small>¥</small>{plan.price}<span>〜</span></p>
                    <p className="plan-tax">税込・制作費</p>
                    <div className="plan-pages">{plan.pages}</div>
                    <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                    <button className="plan-link" onClick={() => navigate("CONTACT")}>このプランについて相談 <span>↗</span></button>
                  </article>
                ))}
              </div>

              <div className="option-area">
                <div className="section-kicker">OPTION MENU</div>
                <h3>追加オプション</h3>
                <div className="option-list">
                  {options.map(([name, price]) => (
                    <div className="option-row" key={name}><span>{name}</span><strong>{price}</strong></div>
                  ))}
                </div>
                <p className="fine-print">
                  ※掲載価格は税込の目安です。内容・ページ数・機能により正式なお見積もりをいたします。
                  ドメイン・外部サービス等の費用は別途必要となる場合があります。
                </p>
              </div>

              <div className="maintenance-area">
                <div>
                  <div className="section-kicker">AFTER SUPPORT</div>
                  <h3>運用・管理サポート</h3>
                  <p>公開後も安心してホームページを運用できるよう、管理や更新をサポートします。</p>
                </div>
                <div className="maintenance-list">
                  {maintenance.map(([name, price]) => (
                    <div className="option-row" key={name}><span>{name}</span><strong>{price}</strong></div>
                  ))}
                </div>
              </div>
            </section>

            <section className="section-wrap flow-section">
              <SectionHeading number="03" kicker="PRODUCTION FLOW" title="How We Work" />
              <div className="flow-list">
                {steps.map((step) => (
                  <article className="flow-row" key={step.number}>
                    <span>{step.number}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                    <b>↗</b>
                  </article>
                ))}
              </div>
            </section>
            <ContactBanner onClick={() => navigate("CONTACT")} />
          </>
        )}

        {page === "WORKS" && (
          <>
            <PageHero number="02" kicker="SELECTED PROJECTS" title="Our Works" subtitle="一つひとつの事業に向き合い、丁寧に制作します。" />
            <section className="section-wrap works-page-content">
              <div className="works-empty">
                <span className="section-kicker">PROJECT ARCHIVE / 2027</span>
                <div className="works-empty-mark">FS</div>
                <h2>Every project<br /><em>has a story.</em></h2>
                <p>
                  FORM STUDIOの制作実績は、公開許可をいただいた実案件のみ掲載します。
                  新しいプロジェクトを順次ご紹介していきます。
                </p>
              </div>
            </section>
            <ContactBanner onClick={() => navigate("CONTACT")} />
          </>
        )}

        {page === "ABOUT" && (
          <>
            <PageHero number="03" kicker="WHO WE ARE" title="About Us" subtitle="事業の魅力を、デザインの力で伝える。" />
            <section className="section-wrap about-page">
              <div className="about-statement">
                <div className="section-kicker">OUR PHILOSOPHY</div>
                <h2>Make your<br /><em>vision visible.</em></h2>
                <p>
                  FORM STUDIOは、個人事業主様や小規模店舗様を中心に、
                  ホームページの企画・デザイン・制作を行うWeb制作スタジオです。
                </p>
                <p>
                  大切にしているのは、見た目の美しさと、伝えたい情報の分かりやすさ。
                  お客様の事業に寄り添い、その魅力が伝わるホームページを形にします。
                </p>
              </div>
              <div className="about-profile">
                <div className="section-kicker">STUDIO PROFILE</div>
                {[
                  ["名称", "FORM STUDIO"],
                  ["代表", "渡邊 魁"],
                  ["拠点", "北海道札幌市"],
                  ["事業内容", "ホームページ企画・デザイン・制作"],
                  ["対応エリア", "札幌を中心に全国対応"],
                ].map(([label, value]) => (
                  <div className="profile-row" key={label}><span>{label}</span><strong>{value}</strong></div>
                ))}
              </div>
            </section>
            <ContactBanner onClick={() => navigate("CONTACT")} />
          </>
        )}

        {page === "CONTACT" && (
          <>
            <PageHero number="04" kicker="GET IN TOUCH" title="Contact" subtitle="ホームページ制作のご相談・お見積もりはこちら。" />
            <section className="section-wrap contact-section">
              <div className="contact-intro">
                <div className="section-kicker">LET'S TALK</div>
                <h2>Let's create<br /><em>something meaningful.</em></h2>
                <p>制作のご相談、お見積もりなど、お気軽にお問い合わせください。</p>
                <p>内容を確認のうえ、メールにてご連絡いたします。</p>
              </div>

              <form className="contact-form" onSubmit={submitContact}>
                <label>お名前 <span>必須</span>
                  <input name="name" required maxLength={100} placeholder="山田 太郎" />
                </label>
                <label>メールアドレス <span>必須</span>
                  <input name="email" type="email" required maxLength={254} placeholder="example@email.com" />
                </label>
                <label>会社名・店舗名
                  <input name="company" maxLength={150} placeholder="会社名・店舗名（任意）" />
                </label>
                <label>お問い合わせ内容 <span>必須</span>
                  <select name="category" required defaultValue="">
                    <option value="" disabled>選択してください</option>
                    <option value="ホームページ制作">ホームページ制作</option>
                    <option value="お見積もり">お見積もり</option>
                    <option value="リニューアル">リニューアル</option>
                    <option value="その他">その他</option>
                  </select>
                </label>
                <label>ご相談内容 <span>必須</span>
                  <textarea name="message" required minLength={10} maxLength={5000} rows={6} placeholder="ご相談内容をご記入ください。" />
                </label>

                <div className="privacy-field">
                  <label className="privacy-check">
                    <input type="checkbox" name="privacy" value="同意する" required />
                    <span>個人情報の取り扱いに同意する</span>
                  </label>
                  <p>送信いただいた情報は、お問い合わせへの対応以外の目的には使用しません。</p>
                </div>

                <div className="form-honey" aria-hidden="true">
                  <label>この欄は入力しないでください<input name="website" tabIndex={-1} autoComplete="off" /></label>
                </div>

                <button className="submit-button" type="submit" disabled={sending}>
                  {sending ? "SENDING..." : "SEND MESSAGE"} <span>↗</span>
                </button>
                {formMessage && <p className="form-feedback" role="status">{formMessage}</p>}
              </form>
            </section>
          </>
        )}
      </div>

      <footer className="site-footer">
        <div className="footer-main">
          <button className="footer-brand" onClick={() => navigate("HOME")}>
            <img src="/fs-monogram.svg" alt="" />
            <span>FORM STUDIO</span>
          </button>
          <p>Ideas into Form.</p>
          <button className="footer-top" onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); }}>
            BACK TO TOP ↑
          </button>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} FORM STUDIO</span>
          <span>WEB DESIGN & DEVELOPMENT / SAPPORO, JAPAN</span>
        </div>
      </footer>
    </main>
  );
}

function SectionHeading({ number, kicker, title }: { number: string; kicker: string; title: string }) {
  return (
    <div className="section-heading">
      <div className="section-kicker">{number} / {kicker}</div>
      <h2>{title}<span>.</span></h2>
    </div>
  );
}

function PageHero({ number, kicker, title, subtitle }: { number: string; kicker: string; title: string; subtitle: string }) {
  return (
    <section className="page-hero">
      <div className="section-kicker">{number} / {kicker}</div>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <div className="page-hero-line" />
    </section>
  );
}

function ContactBanner({ onClick }: { onClick: () => void }) {
  return (
    <section className="contact-banner">
      <div className="section-kicker">HAVE A PROJECT IN MIND?</div>
      <h2>あなたの事業に、<br /><em>新しいカタチを。</em></h2>
      <p>まずはお気軽にご相談ください。</p>
      <button onClick={onClick}>CONTACT US <span>↗</span></button>
    </section>
  );
}
