
"use client";

import {
  useEffect,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
  type FocusEvent,
} from "react";

type Page = "home" | "service" | "works" | "about" | "contact";

const navigation: { id: Page; label: string }[] = [
  { id: "home", label: "ホーム" },
  { id: "service", label: "サービス・料金" },
  { id: "works", label: "制作実績" },
  { id: "about", label: "事業について" },
  { id: "contact", label: "お問い合わせ" },
];

const plans = [
  {
    name: "STARTER",
    price: "79,800",
    description: "まずは必要な情報をまとめたホームページを。",
    pages: "1ページ構成",
    features: ["スマートフォン対応", "基本的なSEO設定", "お問い合わせ導線", "公開までのサポート"],
  },
  {
    name: "STANDARD",
    price: "149,800",
    description: "サービス内容や強みをしっかり伝えたい方に。",
    pages: "約5ページ構成",
    features: ["スマートフォン対応", "基本的なSEO設定", "お問い合わせフォーム", "ページ構成・デザイン設計", "公開後のサポート"],
    recommended: true,
  },
  {
    name: "PREMIUM",
    price: "228,000",
    description: "ブランドの魅力を細部まで表現したい方に。",
    pages: "7〜10ページ構成",
    features: ["スマートフォン対応", "SEOを考慮した設計", "お問い合わせフォーム", "オリジナルデザイン", "アニメーション演出", "公開後のサポート"],
  },
];

const services = [
  {
    number: "01",
    title: "ホームページ制作",
    text: "事業やサービスの魅力が伝わる、オリジナルのホームページを制作します。",
  },
  {
    number: "02",
    title: "スマートフォン対応",
    text: "スマートフォン・タブレット・パソコン、それぞれの画面に合わせて見やすく整えます。",
  },
  {
    number: "03",
    title: "公開・運用サポート",
    text: "ホームページの公開から、公開後の更新や管理までサポートします。",
  },
];

const steps = [
  ["01", "お問い合わせ", "まずはご希望やお悩みをお聞かせください。"],
  ["02", "ヒアリング・お見積もり", "目的や必要な機能を確認し、制作内容をご提案します。"],
  ["03", "デザイン・制作", "内容を確認いただきながら、ホームページを制作します。"],
  ["04", "確認・修正", "表示や文章などを確認し、必要な調整を行います。"],
  ["05", "公開・納品", "最終確認後、ホームページを公開します。"],
];

const worksSamples = [
  {
    number: "01",
    category: "BEAUTY SALON",
    title: "美容サロン",
    description: "落ち着いた雰囲気と上質さを表現した、美容サロン向けのホームページ。",
    href: "/works/salon",
    visual: "salon",
  },
  {
    number: "02",
    category: "CAFE & RESTAURANT",
    title: "カフェ・飲食店",
    description: "店舗の世界観やメニュー、空間の魅力を伝えるカフェ向けのホームページ。",
    href: "/works/cafe",
    visual: "cafe",
  },
  {
    number: "03",
    category: "PERSONAL GYM",
    title: "パーソナルジム",
    description: "サービスの特徴やトレーニング内容を伝える、洗練されたジム向けのホームページ。",
    href: "/works/fitness",
    visual: "fitness",
  },
  {
    number: "04",
    category: "CONSTRUCTION",
    title: "建設・リフォーム",
    description: "施工技術や会社の信頼感を表現する、建設会社向けのホームページ。",
    href: "/works/construction",
    visual: "construction",
  },
  {
    number: "05",
    category: "CONSULTING",
    title: "コンサル・個人事業",
    description: "専門性や事業の強みを分かりやすく伝える、個人事業者向けのホームページ。",
    href: "/works/consulting",
    visual: "consulting",
  },
];

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  const navigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".motion-reveal");

    if (typeof IntersectionObserver === "undefined") {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [currentPage]);

  return (
    <main>
      <header className="site-header">
        <button
          className="brand"
          onClick={() => navigate("home")}
          aria-label="ホームへ戻る"
        >
          <img src="/fs-monogram.svg" alt="FORM STUDIO" />
          <span>FORM STUDIO</span>
        </button>

        <nav className="main-nav" aria-label="メインナビゲーション">
          {navigation.map((item) => (
            <button
              key={item.id}
              className={currentPage === item.id ? "nav-link active" : "nav-link"}
              onClick={() => navigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button className="header-contact" onClick={() => navigate("contact")}>
          相談してみる <span>↗</span>
        </button>
      </header>

      <div key={currentPage} className="page-content">
        {currentPage === "home" && (
          <>
            <section className="hero cinematic-hero">
              <div className="hero-atmosphere" aria-hidden="true">
                <div className="hero-light hero-light-one" />
                <div className="hero-light hero-light-two" />
                <div className="hero-grid-lines" />
                <div className="hero-grain" />
              </div>

              <div className="hero-copy">
                <p className="eyebrow hero-eyebrow">
                  SAPPORO / JAPAN — WEB CREATIVE STUDIO
                </p>
                <h1>
                  想いを、
                  <br />
                  <span>伝わるカタチへ。</span>
                </h1>
                <p className="hero-description">
                  事業の魅力を整理し、必要な人へ届ける。
                  <br />
                  FORM STUDIOは、伝わるホームページを制作します。
                </p>
                <div className="hero-actions">
                  <button className="button-primary" onClick={() => navigate("contact")}>
                    制作について相談する <span>↗</span>
                  </button>
                  <button className="button-text hero-text-link" onClick={() => navigate("service")}>
                    サービスを見る <span>→</span>
                  </button>
                </div>
              </div>

              <div className="hero-visual cinematic-visual">
                <div className="visual-glow" />
                <div className="hero-orbit orbit-one" />
                <div className="hero-orbit orbit-two" />
                <div className="hero-orbit orbit-three" />
                <div className="hero-mark">
                  <img src="/fs-monogram.svg" alt="FORM STUDIO" />
                </div>
                <div className="visual-ring-label">FORM / DESIGN / EXPERIENCE</div>
                <p className="visual-caption">DESIGN WITH PURPOSE</p>
                <span className="visual-number">FS — 01</span>
              </div>

              <div className="hero-bottom">
                <span>WEB DESIGN / DEVELOPMENT</span>
                <span>SCROLL TO EXPLORE ↓</span>
              </div>
              <div className="hero-side-index">01 — 05</div>
            </section>

            <section className="intro-section section-pad motion-reveal">
              <div className="section-label">01 / 私たちについて</div>
              <div className="intro-content">
                <p className="editorial-kicker">MORE THAN A WEBSITE.</p>
                <h2>
                  ホームページは、
                  <br />
                  事業の価値を伝える場所。
                </h2>
                <p>
                  どれだけ良いサービスでも、その魅力が伝わらなければ選ばれません。
                  FORM STUDIOは、見た目の美しさだけではなく、
                  事業の強みや想いがきちんと伝わるホームページを目指します。
                </p>
                <button className="button-text" onClick={() => navigate("about")}>
                  FORM STUDIOについて <span>→</span>
                </button>
              </div>
              <div className="intro-decoration" aria-hidden="true">
                <span>F</span>
                <span>S</span>
              </div>
            </section>

            <section className="service-preview section-pad">
              <div className="section-heading motion-reveal">
                <div>
                  <div className="section-label">02 / サービス</div>
                  <h2>できること</h2>
                  <p className="section-heading-sub">
                    企画からデザイン、公開後のサポートまで。
                  </p>
                </div>
                <button className="button-text" onClick={() => navigate("service")}>
                  サービス・料金を見る <span>→</span>
                </button>
              </div>

              <div className="service-grid">
                {services.map((service, index) => (
                  <article
                    className="service-card motion-reveal"
                    key={service.number}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <span>{service.number}</span>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                    <span className="card-arrow">↗</span>
                  </article>
                ))}
              </div>
            </section>

            <section className="works-preview section-pad">
              <div className="section-heading motion-reveal">
                <div>
                  <div className="section-label">03 / 制作サンプル</div>
                  <h2>デザインの可能性を、もっと自由に。</h2>
                  <p className="section-heading-sub">
                    業種やブランドの個性に合わせたデザインをご提案します。
                  </p>
                </div>
                <button className="button-text" onClick={() => navigate("works")}>
                  すべてのサンプルを見る <span>→</span>
                </button>
              </div>

              <WorksCarousel />
              <p className="price-note">
                ※掲載内容・店舗情報は架空の制作サンプルです。実在する店舗・顧客案件ではありません。
              </p>
            </section>

            <section className="statement-section motion-reveal">
              <div className="statement-inner">
                <p className="eyebrow">OUR PHILOSOPHY</p>
                <h2>
                  伝えることから、
                  <br />
                  事業の未来をつくる。
                </h2>
                <p>
                  デザインは、ただ飾るためのものではない。
                  <br />
                  想いを届け、信頼を生み、次の出会いにつなげるもの。
                </p>
              </div>
              <div className="statement-mark" aria-hidden="true">FS</div>
            </section>

            <ContactBanner onClick={() => navigate("contact")} />
          </>
        )}

        {currentPage === "service" && (
          <>
            <PageHero number="01" title="サービス・料金" subtitle="SERVICE & PRICE">
              <p>目的やご希望に合わせて、最適なホームページをご提案します。</p>
            </PageHero>

            <section className="section-pad service-detail">
              <div className="section-label">制作内容</div>
              <div className="service-grid">
                {services.map((service, index) => (
                  <article
                    className="service-card motion-reveal"
                    key={service.number}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <span>{service.number}</span>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="section-pad pricing-section">
              <div className="section-label">制作プラン</div>
              <h2>料金プラン</h2>
              <p className="section-lead">
                ご希望の内容に合わせて、柔軟にご提案します。
              </p>
              <div className="pricing-grid">
                {plans.map((plan, index) => (
                  <article
                    className={`price-card motion-reveal ${plan.recommended ? "recommended" : ""}`}
                    key={plan.name}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    {plan.recommended && <div className="recommend-label">おすすめ</div>}
                    <p className="plan-name">{plan.name}</p>
                    <h3>{plan.pages}</h3>
                    <p className="plan-description">{plan.description}</p>
                    <div className="price">
                      <span>¥</span>{plan.price}<small>（税込）</small>
                    </div>
                    <div className="price-divider" />
                    <ul>
                      {plan.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    <button
                      className="button-primary full-button"
                      onClick={() => navigate("contact")}
                    >
                      このプランについて相談する
                    </button>
                  </article>
                ))}
              </div>
              <p className="price-note">
                ※内容やページ数によって料金が変動する場合があります。正式なお見積もりをご案内します。
              </p>
            </section>

            <section className="section-pad">
              <div className="section-label">制作の流れ</div>
              <h2>ご依頼から公開まで</h2>
              <div className="steps-list">
                {steps.map(([number, title, description]) => (
                  <div className="step-row motion-reveal" key={number}>
                    <span>{number}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                ))}
              </div>
            </section>
            <ContactBanner onClick={() => navigate("contact")} />
          </>
        )}

        {currentPage === "works" && (
          <>
            <PageHero number="02" title="制作サンプル" subtitle="OUR WORKS">
              <p>業種や目的に合わせたホームページのデザイン例をご紹介します。</p>
            </PageHero>
            <section className="section-pad works-empty-page">
              <div className="section-label">制作サンプル一覧</div>
              <h2>さまざまな業種に対応</h2>
              <p className="works-intro">
                以下はFORM STUDIOが対応できるホームページのイメージを紹介する架空の制作サンプルです。
                それぞれのサンプルをクリックすると、専用のデモページをご覧いただけます。
              </p>
              <WorksCarousel />
              <p className="price-note">
                ※すべて架空の店舗・事業者を題材にした制作サンプルです。実際の顧客案件ではありません。
              </p>
            </section>
            <ContactBanner onClick={() => navigate("contact")} />
          </>
        )}

        {currentPage === "about" && (
          <>
            <PageHero number="03" title="事業について" subtitle="ABOUT FORM STUDIO">
              <p>伝えることに向き合い、事業の成長を支えるホームページを。</p>
            </PageHero>
            <section className="section-pad about-message motion-reveal">
              <div className="section-label">大切にしていること</div>
              <h2>
                見た目だけではなく、
                <br />
                伝わることを大切に。
              </h2>
              <p>
                FORM STUDIOは、札幌を拠点に全国の個人事業主・小規模事業者を対象とした
                ホームページ制作を行っています。
                お客様の事業内容や強みを丁寧に整理し、見る人に伝わる構成とデザインを形にします。
              </p>
            </section>
            <section className="section-pad profile-section">
              <div className="section-label">事業概要</div>
              <div className="profile-table">
                <div><span>屋号</span><strong>FORM STUDIO</strong></div>
                <div><span>事業内容</span><strong>ホームページ企画・デザイン・制作</strong></div>
                <div><span>所在地</span><strong>北海道札幌市</strong></div>
                <div><span>対応地域</span><strong>全国対応</strong></div>
              </div>
            </section>
            <ContactBanner onClick={() => navigate("contact")} />
          </>
        )}

        {currentPage === "contact" && (
          <>
            <PageHero number="04" title="お問い合わせ" subtitle="CONTACT">
              <p>ホームページ制作のご相談・お見積もりなど、お気軽にご連絡ください。</p>
            </PageHero>
            <ContactForm />
          </>
        )}
      </div>

      <footer className="site-footer">
        <div className="footer-top">
          <div>
            <img src="/fs-monogram.svg" alt="FORM STUDIO" />
            <p className="footer-brand">FORM STUDIO</p>
            <p className="footer-caption">想いを、伝わるカタチへ。</p>
          </div>
          <div className="footer-links">
            {navigation.map((item) => (
              <button key={item.id} onClick={() => navigate(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="footer-policy">
          <a href="/privacy">プライバシーポリシー</a>
        </div>
        <div className="footer-bottom">
          <span>© 2027 FORM STUDIO</span>
          <button onClick={() => navigate("home")}>ページの先頭へ ↑</button>
        </div>
      </footer>

      <MascotAssistant onClick={() => navigate("contact")} />
    </main>
  );
}

function WorksCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = worksSamples.length;

  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % count);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [paused, count]);

  const selectPrevious = () => {
    setActiveIndex((current) => (current - 1 + count) % count);
  };

  const selectNext = () => {
    setActiveIndex((current) => (current + 1) % count);
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setPaused(false);
    }
  };

  return (
    <div
      className="works-carousel motion-reveal"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={handleBlur}
    >
      <div className="carousel-stage">
        <div className="carousel-orbit" aria-hidden="true" />

        {worksSamples.map((work, index) => {
          const offset = (index - activeIndex + count) % count;
          const normalized = offset > Math.floor(count / 2) ? offset - count : offset;
          const positionClass =
            normalized === 0
              ? "position-center"
              : normalized === 1
                ? "position-right-one"
                : normalized === -1
                  ? "position-left-one"
                  : normalized === 2
                    ? "position-right-two"
                    : "position-left-two";

          const isActive = index === activeIndex;

          return (
            <a
              key={work.number}
              href={work.href}
              className={`carousel-card work-${work.visual} ${positionClass} ${isActive ? "is-active" : ""}`}
              aria-label={`${work.title}のデモを見る`}
              aria-current={isActive ? "true" : undefined}
              tabIndex={Math.abs(normalized) > 1 ? -1 : 0}
              onClick={(event) => {
                if (!isActive) {
                  event.preventDefault();
                  setActiveIndex(index);
                }
              }}
            >
              <div className="carousel-card-art">
                <span className="work-visual-number">{work.number}</span>
                <span className="work-visual-word">{work.category}</span>
                <span className="work-visual-line" />
                <span className="carousel-card-symbol">{work.number}</span>
              </div>
              <div className="carousel-card-caption">
                <span>{work.category}</span>
                <strong>{work.title}</strong>
                <small>{isActive ? "クリックしてデモを見る ↗" : "選択する"}</small>
              </div>
            </a>
          );
        })}
      </div>

      <div className="carousel-controls">
        <button type="button" onClick={selectPrevious} aria-label="前の制作サンプル">
          ←
        </button>

        <div className="carousel-pagination" aria-label="制作サンプルを選択">
          {worksSamples.map((work, index) => (
            <button
              key={work.number}
              type="button"
              className={activeIndex === index ? "active" : ""}
              onClick={() => setActiveIndex(index)}
              aria-label={`${work.title}を表示`}
              aria-current={activeIndex === index ? "true" : undefined}
            />
          ))}
        </div>

        <button type="button" onClick={selectNext} aria-label="次の制作サンプル">
          →
        </button>
      </div>

      <p className="carousel-hint">
        カードを選択して、各デザインのデモをご覧いただけます。
      </p>
    </div>
  );
}

function MascotAssistant({ onClick }: { onClick: () => void }) {
  const [messageVisible, setMessageVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setMessageVisible(true), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="mascot-assistant">
      <div className={`mascot-message ${messageVisible ? "is-visible" : ""}`}>
        ホームページ制作のご相談はこちら
      </div>

      <button
        className="mascot-button"
        type="button"
        onClick={onClick}
        aria-label="FORM STUDIOへお問い合わせ"
        onMouseEnter={() => setMessageVisible(true)}
        onFocus={() => setMessageVisible(true)}
      >
        <span className="mascot-aura" />
        <img src="/fs-mascot.png" alt="" />
        <span className="mascot-contact-mark">↗</span>
      </button>

      <span className="mascot-caption">ASK FORM STUDIO</span>
    </div>
  );
}

function PageHero({
  number,
  title,
  subtitle,
  children,
}: {
  number: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <section className="page-hero">
      <p className="eyebrow">{subtitle} / {number}</p>
      <h1>{title}</h1>
      <div className="page-hero-description">{children}</div>
    </section>
  );
}

function ContactBanner({ onClick }: { onClick: () => void }) {
  return (
    <section className="contact-banner">
      <div className="contact-banner-inner">
        <p className="eyebrow">CONTACT</p>
        <h2>ホームページ制作のご相談はこちら。</h2>
        <p>ご相談・お見積もりはお気軽にお問い合わせください。</p>
        <button className="button-light" onClick={onClick}>
          お問い合わせ <span>↗</span>
        </button>
      </div>
      <span className="contact-banner-watermark" aria-hidden="true">FORM STUDIO</span>
    </section>
  );
}

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setResult("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "送信に失敗しました。");
      }

      setResult("お問い合わせを送信しました。ありがとうございます。");
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch (error) {
      setResult(error instanceof Error ? error.message : "送信に失敗しました。");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="section-pad contact-form-section">
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          お名前 <span>必須</span>
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="例：山田 太郎"
          />
        </label>

        <label>
          メールアドレス <span>必須</span>
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="例：info@example.com"
          />
        </label>

        <label>
          会社名・屋号
          <input
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            placeholder="任意"
          />
        </label>

        <label>
          ご相談内容 <span>必須</span>
          <textarea
            required
            rows={7}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="制作したいホームページの内容やご相談事項をご記入ください。"
          />
        </label>

        <button className="button-primary submit-button" type="submit" disabled={sending}>
          {sending ? "送信中..." : "お問い合わせを送信する"} <span>↗</span>
        </button>

        {result && <p className="form-result" role="status">{result}</p>}
      </form>
    </section>
  );
}
