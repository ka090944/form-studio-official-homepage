
"use client";

import { useState } from "react";

const services = [
  { no: "01", title: "NEW CONSTRUCTION", jp: "新築工事", desc: "土地の特性やご家族の暮らし方に合わせた、長く愛される住まいをご提案します。" },
  { no: "02", title: "RENOVATION", jp: "リフォーム・改修", desc: "今ある住まいの魅力を活かし、機能性とデザイン性を高める改修を行います。" },
  { no: "03", title: "COMMERCIAL SPACE", jp: "店舗・施設施工", desc: "使いやすさと空間の印象を大切に、店舗や事業空間の施工を手がけます。" },
];

const projects = [
  { no: "01", name: "MODERN RESIDENCE", type: "新築住宅 / 札幌市", detail: "素材の質感を活かした、開放感のある住まい。" },
  { no: "02", name: "LIVING RENEWAL", type: "住宅リフォーム / 小樽市", detail: "既存の空間を活かした、明るく快適なリビング。" },
  { no: "03", name: "URBAN SHOP", type: "店舗内装 / 江別市", detail: "機能性とデザインを両立した店舗空間。" },
];

export default function ConstructionPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="bg-[#f1f0ec] text-[#202321]">
      <style jsx global>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        .nexus-serif { font-family: Georgia, 'Times New Roman', serif; }
        .nexus-label { font-size: 9px; letter-spacing: .24em; }
        .nexus-section { padding: 110px 8%; }
        .nexus-inner { max-width: 1140px; margin: 0 auto; }
        .nexus-accent { color: #987c54; }
        .nexus-dark { background: #202321; color: #f1f0ec; }
        .nexus-photo {
          position: relative; overflow: hidden;
          background: linear-gradient(135deg,#b8b6ad,#77766f 55%,#3b3d39);
        }
        .nexus-photo:after {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(145deg,transparent 45%,rgba(0,0,0,.32));
        }
        .nexus-photo span {
          position: absolute; z-index: 1; bottom: 18px; left: 20px;
          color: white; font-size: 9px; letter-spacing: .2em;
        }
        .nexus-link {
          display: inline-block; border: 1px solid #987c54;
          padding: 16px 28px; font-size: 9px; letter-spacing: .2em;
          transition: .25s;
        }
        .nexus-link:hover { background: #987c54; color: white; }
        .nexus-project { border-top: 1px solid #cbc9c1; padding-top: 18px; }
        @media(max-width:700px) {
          .nexus-section { padding: 75px 7%; }
          .nexus-nav { display: none; }
          .nexus-hero { min-height: 680px !important; }
          .nexus-title { font-size: clamp(48px,12vw,78px) !important; }
          .nexus-two { grid-template-columns: 1fr !important; }
          .nexus-image-large { height: 330px !important; }
          .nexus-projects { grid-template-columns: 1fr !important; }
          .nexus-project-image { height: 240px !important; }
        }
      `}</style>

      <header className="sticky top-0 z-50 border-b border-[#d7d5cd] bg-[#f1f0ec]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1300px] items-center justify-between px-[7%] py-5">
          <a href="#top" className="nexus-serif text-xl font-semibold tracking-[.16em]">NEXUS<span className="nexus-accent">.</span></a>
          <nav className="nexus-nav flex gap-8">
            <a href="#about" className="nexus-label">ABOUT</a>
            <a href="#business" className="nexus-label">BUSINESS</a>
            <a href="#works" className="nexus-label">PROJECTS</a>
            <a href="#flow" className="nexus-label">FLOW</a>
            <a href="#company" className="nexus-label">COMPANY</a>
          </nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-[10px] tracking-widest md:hidden">
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
        {menuOpen && (
          <nav className="flex flex-col gap-5 border-t border-[#d7d5cd] px-[7%] py-6 md:hidden">
            {["about","business","works","flow","company"].map((id) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="nexus-label">{id.toUpperCase()}</a>
            ))}
          </nav>
        )}
      </header>

      <section id="top" className="nexus-hero relative flex min-h-[780px] items-center overflow-hidden bg-[#343733] text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-[#171a18]/90 via-[#202421]/55 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-[1140px] px-[8%] py-24">
          <p className="nexus-label mb-9 text-[#c2a77d]">BUILDING THE FUTURE, WITH INTEGRITY.</p>
          <h1 className="nexus-serif nexus-title text-[94px] leading-[1.02] tracking-tight">
            Crafting<br/>spaces.<br/><i>Creating</i><br/>future.
          </h1>
          <p className="mt-9 text-sm leading-8 tracking-wider text-white/75">
            確かな技術と誠実な仕事で、暮らしの未来をつくる。<br/>
            建築からリフォームまで、理想の空間づくりを支えます。
          </p>
          <a href="#about" className="nexus-link mt-10 border-[#c2a77d] text-white">DISCOVER NEXUS</a>
        </div>
        <div className="absolute bottom-8 right-[8%] nexus-label text-white/50">ARCHITECTURE / CONSTRUCTION / DESIGN</div>
      </section>

      <section id="about" className="nexus-section">
        <div className="nexus-inner nexus-two grid grid-cols-2 items-center gap-20">
          <div>
            <p className="nexus-label nexus-accent mb-6">01 / WHO WE ARE</p>
            <h2 className="nexus-serif text-5xl leading-tight">Built on trust.<br/><i>Made to last.</i></h2>
            <div className="my-8 h-px w-14 bg-[#987c54]" />
            <p className="text-sm leading-9 text-[#656760]">
              建物をつくることは、その先にある暮らしや時間をつくること。
              NEXUS CONSTRUCTIONは、お客様との対話を大切にし、
              一つひとつの工程に誠実に向き合う建設会社です。
              見た目の美しさだけでなく、使いやすさや将来の安心まで考えた
              空間づくりを目指しています。
            </p>
          </div>
          <div className="nexus-photo nexus-image-large h-[500px]">
            <span>DETAILS MAKE THE DIFFERENCE</span>
          </div>
        </div>
      </section>

      <section id="business" className="nexus-section nexus-dark">
        <div className="nexus-inner">
          <p className="nexus-label nexus-accent mb-6">02 / OUR BUSINESS</p>
          <h2 className="nexus-serif text-5xl">What we build.</h2>
          <p className="mt-5 text-sm text-white/60">幅広い施工ニーズに、柔軟な対応力でお応えします。</p>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {services.map((s) => (
              <article key={s.no} className="border-t border-white/20 pt-7">
                <p className="nexus-serif nexus-accent text-3xl">{s.no}</p>
                <h3 className="mt-8 text-xs tracking-[.16em]">{s.title}</h3>
                <p className="mt-3 text-sm">{s.jp}</p>
                <p className="mt-6 text-xs leading-7 text-white/55">{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="works" className="nexus-section">
        <div className="nexus-inner">
          <p className="nexus-label nexus-accent mb-6">03 / SELECTED PROJECTS</p>
          <h2 className="nexus-serif text-5xl">Our projects.</h2>
          <p className="mt-5 text-sm text-[#656760]">細部までこだわった、空間づくりの一例。</p>
          <div className="nexus-projects mt-14 grid grid-cols-3 gap-7">
            {projects.map((p, i) => (
              <article key={p.no} className="nexus-project">
                <div className={`nexus-photo nexus-project-image h-[280px] ${i === 1 ? "bg-[#aaa69b]" : i === 2 ? "bg-[#777b73]" : ""}`}>
                  <span>PROJECT / {p.no}</span>
                </div>
                <p className="nexus-label nexus-accent mt-7">{p.type}</p>
                <h3 className="nexus-serif mt-3 text-xl">{p.name}</h3>
                <p className="mt-4 text-xs leading-7 text-[#77786f]">{p.detail}</p>
              </article>
            ))}
          </div>
          <p className="mt-10 text-center text-[10px] text-[#88877f]">※ 施工事例は制作サンプル用の架空の設定です。</p>
        </div>
      </section>

      <section id="flow" className="nexus-section bg-[#e5e3dc]">
        <div className="nexus-inner">
          <p className="nexus-label nexus-accent mb-6">04 / WORK FLOW</p>
          <h2 className="nexus-serif text-5xl">From idea to reality.</h2>
          <div className="mt-14 grid gap-0 md:grid-cols-4">
            {[
              ["01","CONSULTATION","ご相談・ヒアリング"],
              ["02","PLANNING","プラン・お見積もり"],
              ["03","CONSTRUCTION","施工・進捗確認"],
              ["04","COMPLETION","完成・お引き渡し"],
            ].map((step) => (
              <div key={step[0]} className="border-t border-[#bdbbb2] py-7 md:mr-5">
                <p className="nexus-serif nexus-accent text-3xl">{step[0]}</p>
                <h3 className="mt-7 text-[10px] tracking-[.15em]">{step[1]}</h3>
                <p className="mt-3 text-xs text-[#656760]">{step[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="nexus-dark px-[8%] py-24 text-center">
        <p className="nexus-label nexus-accent mb-7">LET'S BUILD SOMETHING MEANINGFUL.</p>
        <h2 className="nexus-serif text-5xl leading-tight">Your vision,<br/><i>our craftsmanship.</i></h2>
        <p className="mt-7 text-sm text-white/60">理想の空間づくりについて、お気軽にご相談ください。</p>
        <a href="#company" className="nexus-link mt-10">CONTACT & COMPANY</a>
      </section>

      <section id="company" className="nexus-section">
        <div className="nexus-inner nexus-two grid grid-cols-2 gap-20">
          <div>
            <p className="nexus-label nexus-accent mb-6">05 / COMPANY PROFILE</p>
            <h2 className="nexus-serif mb-10 text-5xl">Company.</h2>
            <div className="divide-y divide-[#d7d5cd] text-xs">
              {[
                ["会社名","株式会社 NEXUS CONSTRUCTION"],
                ["所在地","北海道札幌市○○区"],
                ["事業内容","新築工事・リフォーム・店舗施工"],
                ["営業時間","平日 9:00 — 18:00"],
                ["電話番号","011-000-0000"],
              ].map((row) => (
                <div key={row[0]} className="grid grid-cols-[100px_1fr] gap-4 py-5">
                  <span className="text-[#8c806c]">{row[0]}</span>
                  <span>{row[1]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex min-h-[330px] items-center justify-center bg-[#e5e3dc] p-10 text-center">
            <div>
              <p className="nexus-serif text-3xl tracking-[.16em]">NEXUS.</p>
              <p className="nexus-label nexus-accent mt-5">CONSTRUCTION & DESIGN</p>
              <p className="mt-8 text-xs leading-7 text-[#77786f]">LOCATION MAP<br/>MAP AREA / DEMO</p>
            </div>
          </div>
        </div>
        <p className="mt-16 text-center text-[10px] text-[#88877f]">このページは架空の建設会社を題材にした制作サンプルです。会社名・所在地・電話番号・施工事例等は実在の情報ではありません。</p>
      </section>

      <footer className="border-t border-[#d7d5cd] bg-[#202321] px-[8%] py-10 text-center text-[#f1f0ec]">
        <p className="nexus-serif text-2xl tracking-[.18em]">NEXUS<span className="nexus-accent">.</span></p>
        <p className="nexus-label mt-4 text-white/45">BUILDING THE FUTURE</p>
        <a href="/" className="mt-8 inline-block text-[10px] tracking-widest text-[#c2a77d] underline underline-offset-4">BACK TO FORM STUDIO</a>
        <p className="mt-8 text-[9px] text-white/35">© NEXUS CONSTRUCTION — FICTIONAL DESIGN SAMPLE</p>
      </footer>
    </main>
  );
}
