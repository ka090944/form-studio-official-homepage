
"use client";

import { useState } from "react";

const menu = [
  { category: "COFFEE", items: [
    ["NORD BLEND", "¥550", "香ばしさと深いコクを楽しめる、当店の定番ブレンド。"],
    ["CAFE LATTE", "¥600", "ミルクの甘みとエスプレッソが調和した一杯。"],
    ["AMERICANO", "¥500", "すっきりとした後味のシンプルなコーヒー。"],
  ]},
  { category: "SWEETS", items: [
    ["BASQUE CHEESECAKE", "¥650", "なめらかな口どけと香ばしい表面が特徴。"],
    ["BUTTER SCONES", "¥480", "外はさっくり、中はしっとり焼き上げました。"],
    ["SEASONAL TART", "¥680", "季節の果物を使った数量限定のタルト。"],
  ]},
];

export default function CafePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#f5f1e9] text-[#30291f]">
      <style jsx global>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        .nord-serif { font-family: Georgia, 'Times New Roman', serif; }
        .nord-label { letter-spacing: .22em; font-size: 10px; }
        .nord-section { padding: 110px 8%; }
        .nord-inner { max-width: 1100px; margin: 0 auto; }
        .nord-button {
          display: inline-block; border: 1px solid #75634d;
          padding: 15px 28px; color: #30291f; font-size: 11px;
          letter-spacing: .15em; transition: .25s;
        }
        .nord-button:hover { background: #30291f; color: #f5f1e9; }
        .nord-nav a { font-size: 10px; letter-spacing: .12em; }
        .nord-photo {
          background: linear-gradient(135deg,#c9b99f,#8e795f);
          position: relative; overflow: hidden;
        }
        .nord-photo:after {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(145deg,transparent 40%,rgba(45,32,20,.24));
        }
        .nord-photo span {
          position: absolute; z-index: 1; bottom: 18px; left: 20px;
          color: white; font-size: 10px; letter-spacing: .2em;
        }
        .nord-menu-item { border-bottom: 1px solid #d8cfc0; padding: 20px 0; }
        @media(max-width:700px) {
          .nord-section { padding: 75px 7%; }
          .nord-nav { display: none; }
          .nord-hero { min-height: 650px !important; }
          .nord-hero-title { font-size: clamp(48px,13vw,76px) !important; }
          .nord-about-grid,.nord-story-grid { grid-template-columns: 1fr !important; }
          .nord-about-image { height: 340px !important; }
          .nord-gallery { grid-template-columns: 1fr 1fr !important; }
          .nord-gallery > div:first-child { grid-column: span 2; height: 230px !important; }
          .nord-gallery > div { height: 170px !important; }
        }
      `}</style>

      <header className="sticky top-0 z-50 border-b border-[#d8cfc0] bg-[#f5f1e9]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1300px] items-center justify-between px-[7%] py-5">
          <a href="#top" className="nord-serif text-2xl tracking-[.18em]">NORD.</a>
          <nav className="nord-nav flex items-center gap-8">
            <a href="#concept">CONCEPT</a>
            <a href="#menu">MENU</a>
            <a href="#space">OUR SPACE</a>
            <a href="#access">ACCESS</a>
          </nav>
          <button className="text-xs tracking-widest md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
        {menuOpen && (
          <nav className="flex flex-col gap-5 border-t border-[#d8cfc0] px-[7%] py-6 md:hidden">
            <a href="#concept" onClick={() => setMenuOpen(false)}>CONCEPT</a>
            <a href="#menu" onClick={() => setMenuOpen(false)}>MENU</a>
            <a href="#space" onClick={() => setMenuOpen(false)}>OUR SPACE</a>
            <a href="#access" onClick={() => setMenuOpen(false)}>ACCESS</a>
          </nav>
        )}
      </header>

      <section id="top" className="nord-hero relative flex min-h-[760px] items-center overflow-hidden bg-[#594a39]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#241c14]/80 via-[#382b20]/45 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-[1100px] px-[8%] py-24 text-[#fffaf1]">
          <p className="nord-label mb-8">A QUIET MOMENT, A BETTER DAY.</p>
          <h1 className="nord-serif nord-hero-title text-[100px] leading-[.95] tracking-tight">
            Coffee<br/>for your<br/><i>everyday.</i>
          </h1>
          <p className="mt-9 text-sm leading-8 tracking-wider text-[#eee2d1]">
            いつもの一日に、少しだけ特別なひとときを。<br/>
            丁寧に淹れたコーヒーと、心地よい時間をご用意しています。
          </p>
          <a href="#concept" className="mt-10 inline-block border border-[#e8dccb] px-8 py-4 text-[10px] tracking-[.2em] transition hover:bg-[#f5f1e9] hover:text-[#30291f]">
            DISCOVER NORD
          </a>
        </div>
        <div className="absolute bottom-8 right-[8%] z-10 text-[9px] tracking-[.25em] text-white/70">SLOW DOWN. ENJOY THE MOMENT.</div>
      </section>

      <section id="concept" className="nord-section">
        <div className="nord-inner nord-about-grid grid grid-cols-2 items-center gap-20">
          <div>
            <p className="nord-label mb-6 text-[#8b765c]">01 — OUR CONCEPT</p>
            <h2 className="nord-serif text-5xl leading-tight">A little pause<br/><i>in your day.</i></h2>
            <div className="my-8 h-px w-14 bg-[#9b8669]" />
            <p className="text-sm leading-9 text-[#716758]">
              忙しい毎日のなかに、ほっと一息つける場所があったら。
              NORD COFFEEは、そんな想いから生まれた小さなカフェです。
              豆の個性を大切にしたコーヒーと、素材にこだわった手作りのスイーツ。
              一人で過ごす時間も、大切な人との会話も、心地よく流れる場所を目指しています。
            </p>
            <p className="nord-serif mt-8 text-xl italic text-[#8b765c]">Take your time. Stay a while.</p>
          </div>
          <div className="nord-photo nord-about-image h-[520px]">
            <span>THE ART OF SLOW LIVING</span>
          </div>
        </div>
      </section>

      <section id="menu" className="nord-section bg-[#eae3d7]">
        <div className="nord-inner">
          <div className="mb-16 text-center">
            <p className="nord-label mb-5 text-[#8b765c]">02 — OUR MENU</p>
            <h2 className="nord-serif text-5xl">Simple, but special.</h2>
            <p className="mt-5 text-xs tracking-widest text-[#716758]">一杯ずつ、丁寧に。</p>
          </div>
          <div className="grid gap-16 md:grid-cols-2">
            {menu.map((group) => (
              <div key={group.category}>
                <h3 className="nord-serif mb-5 text-2xl tracking-widest">{group.category}</h3>
                {group.items.map((item) => (
                  <div className="nord-menu-item" key={item[0]}>
                    <div className="flex justify-between gap-4">
                      <span className="text-xs font-medium tracking-wider">{item[0]}</span>
                      <span className="nord-serif text-sm">{item[1]}</span>
                    </div>
                    <p className="mt-3 text-xs leading-6 text-[#827563]">{item[2]}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-[10px] text-[#827563]">※ メニュー・価格は制作サンプル用の架空の設定です。</p>
        </div>
      </section>

      <section id="space" className="nord-section">
        <div className="nord-inner">
          <div className="mb-12">
            <p className="nord-label mb-5 text-[#8b765c]">03 — OUR SPACE</p>
            <h2 className="nord-serif text-5xl">Find your own pace.</h2>
            <p className="mt-5 text-sm text-[#716758]">木の温もりと自然光に包まれる、穏やかな空間。</p>
          </div>
          <div className="nord-gallery grid grid-cols-3 gap-4">
            <div className="nord-photo h-[340px]"><span>01 / COUNTER</span></div>
            <div className="nord-photo h-[340px] bg-[#b8a48a]"><span>02 / TABLE</span></div>
            <div className="nord-photo h-[340px] bg-[#a18a6d]"><span>03 / COFFEE TIME</span></div>
          </div>
        </div>
      </section>

      <section className="bg-[#45382b] px-[8%] py-24 text-center text-[#f5f1e9]">
        <p className="nord-label mb-7 text-[#c8b69d]">A MOMENT JUST FOR YOU</p>
        <h2 className="nord-serif text-5xl leading-tight">Make today<br/><i>a little slower.</i></h2>
        <p className="mt-7 text-sm leading-8 text-[#d5c8b6]">お気に入りの一杯とともに、ゆっくりとした時間を。</p>
        <a href="#access" className="nord-button mt-10 border-[#d5c8b6] text-[#f5f1e9] hover:bg-[#f5f1e9] hover:text-[#30291f]">VISIT OUR CAFE</a>
      </section>

      <section id="access" className="nord-section">
        <div className="nord-inner nord-story-grid grid grid-cols-2 gap-20">
          <div>
            <p className="nord-label mb-6 text-[#8b765c]">04 — INFORMATION</p>
            <h2 className="nord-serif mb-10 text-5xl">Visit NORD.</h2>
            <div className="space-y-6 text-sm">
              <div><p className="nord-label mb-2 text-[#8b765c]">ADDRESS</p><p>北海道札幌市中央区北○条西○丁目</p></div>
              <div><p className="nord-label mb-2 text-[#8b765c]">OPENING HOURS</p><p>10:00 — 18:00</p><p className="mt-1 text-xs text-[#827563]">定休日：水曜日</p></div>
              <div><p className="nord-label mb-2 text-[#8b765c]">CONTACT</p><p>011-000-0000</p></div>
            </div>
          </div>
          <div className="flex min-h-[300px] items-center justify-center bg-[#eae3d7] p-10 text-center">
            <div>
              <p className="nord-serif text-3xl tracking-[.2em]">NORD COFFEE</p>
              <p className="nord-label mt-5 text-[#8b765c]">A PLACE TO SLOW DOWN</p>
              <p className="mt-8 text-xs leading-7 text-[#827563]">ACCESS MAP<br/>MAP AREA / DEMO</p>
            </div>
          </div>
        </div>
        <p className="mt-16 text-center text-[10px] text-[#9a8d7b]">このページは架空の店舗を題材にした制作サンプルです。住所・電話番号・メニュー等は実在の情報ではありません。</p>
      </section>

      <footer className="bg-[#30291f] px-[8%] py-10 text-center text-[#f5f1e9]">
        <p className="nord-serif text-2xl tracking-[.2em]">NORD.</p>
        <p className="nord-label mt-4 text-[#b8a991]">COFFEE & SLOW LIFE</p>
        <a href="/" className="mt-8 inline-block text-[10px] tracking-widest text-[#d8cfc0] underline underline-offset-4">BACK TO FORM STUDIO</a>
        <p className="mt-8 text-[9px] text-[#9a8d7b]">© NORD COFFEE — FICTIONAL DESIGN SAMPLE</p>
      </footer>
    </main>
  );
}
