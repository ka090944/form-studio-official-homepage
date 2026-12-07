
"use client";

import { useState } from "react";

const programs = [
  { no: "01", name: "PERSONAL TRAINING", desc: "一人ひとりの目標や体力に合わせたマンツーマントレーニング。基礎から丁寧にサポートします。", time: "50 MIN" },
  { no: "02", name: "BODY MAKE", desc: "姿勢や身体のバランスを整えながら、理想のシルエットを目指すプログラム。", time: "50 MIN" },
  { no: "03", name: "LIFESTYLE SUPPORT", desc: "無理なく続けられる食事と生活習慣のアドバイスで、日々の変化を支えます。", time: "SUPPORT" },
];

const plans = [
  { name: "TRIAL", price: "3,300", detail: "初回体験トレーニング", count: "50分 / 1回" },
  { name: "MONTHLY 4", price: "29,800", detail: "週1回の継続プラン", count: "50分 / 月4回" },
  { name: "MONTHLY 8", price: "55,000", detail: "しっかり取り組む集中プラン", count: "50分 / 月8回" },
];

export default function FitnessPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="bg-[#111211] text-[#f0eee8]">
      <style jsx global>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        .atelier-serif { font-family: Georgia, 'Times New Roman', serif; }
        .atelier-label { font-size: 9px; letter-spacing: .28em; }
        .atelier-section { padding: 110px 8%; }
        .atelier-inner { max-width: 1120px; margin: 0 auto; }
        .atelier-accent { color: #b79b70; }
        .atelier-photo {
          position: relative; overflow: hidden;
          background: linear-gradient(135deg,#55534d,#242522 65%,#171817);
        }
        .atelier-photo:after {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(145deg,transparent 45%,rgba(0,0,0,.45));
        }
        .atelier-photo span {
          position: absolute; z-index: 1; bottom: 18px; left: 20px;
          font-size: 9px; letter-spacing: .2em; color: #eee8dc;
        }
        .atelier-link {
          display: inline-block; padding: 15px 28px;
          border: 1px solid #b79b70; color: #e9ddc8;
          font-size: 9px; letter-spacing: .2em; transition: .25s;
        }
        .atelier-link:hover { background: #b79b70; color: #111211; }
        .atelier-plan { border: 1px solid #48453e; padding: 30px; }
        .atelier-plan.featured { border-color: #b79b70; }
        @media(max-width:700px) {
          .atelier-section { padding: 75px 7%; }
          .atelier-nav { display: none; }
          .atelier-hero { min-height: 680px !important; }
          .atelier-title { font-size: clamp(52px,13vw,82px) !important; }
          .atelier-two { grid-template-columns: 1fr !important; }
          .atelier-photo-large { height: 340px !important; }
          .atelier-plans { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111211]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1300px] items-center justify-between px-[7%] py-5">
          <a href="#top" className="atelier-serif text-xl tracking-[.24em]">ATELIER<span className="atelier-accent">.</span></a>
          <nav className="atelier-nav flex gap-9">
            <a className="atelier-label" href="#concept">CONCEPT</a>
            <a className="atelier-label" href="#program">PROGRAM</a>
            <a className="atelier-label" href="#price">PRICE</a>
            <a className="atelier-label" href="#trainer">TRAINER</a>
            <a className="atelier-label" href="#access">ACCESS</a>
          </nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-[10px] tracking-widest md:hidden">
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
        {menuOpen && (
          <nav className="flex flex-col gap-5 border-t border-white/10 px-[7%] py-6 md:hidden">
            {["concept","program","price","trainer","access"].map((id) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="atelier-label">{id.toUpperCase()}</a>
            ))}
          </nav>
        )}
      </header>

      <section id="top" className="atelier-hero relative flex min-h-[790px] items-center overflow-hidden bg-[#292923]">
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/10" />
        <div className="relative z-10 mx-auto w-full max-w-[1120px] px-[8%] py-24">
          <p className="atelier-label atelier-accent mb-9">TRAIN WITH PURPOSE. LIVE WITH CONFIDENCE.</p>
          <h1 className="atelier-serif atelier-title text-[104px] leading-[.94] tracking-tight">
            Build your<br/><i>stronger</i><br/>self.
          </h1>
          <p className="mt-9 text-sm leading-8 tracking-wider text-white/70">
            身体が変われば、毎日が変わる。<br/>
            あなたの目標に寄り添う、プライベートトレーニング。
          </p>
          <a href="#concept" className="atelier-link mt-10">DISCOVER OUR APPROACH</a>
        </div>
        <div className="absolute bottom-8 right-[8%] atelier-label text-white/50">PRIVATE TRAINING STUDIO / 01</div>
      </section>

      <section id="concept" className="atelier-section">
        <div className="atelier-inner atelier-two grid grid-cols-2 items-center gap-20">
          <div>
            <p className="atelier-label atelier-accent mb-6">01 / OUR PHILOSOPHY</p>
            <h2 className="atelier-serif text-5xl leading-tight">Strength is<br/><i>personal.</i></h2>
            <div className="my-8 h-px w-14 bg-[#b79b70]" />
            <p className="text-sm leading-9 text-[#aaa79e]">
              大切なのは、誰かと比べることではなく、自分自身の変化を感じること。
              ATELIER TRAININGは、一人ひとりの目標やライフスタイルに合わせた
              トレーニングを提案するプライベートスタジオです。
              正しい知識と無理のない習慣づくりを通じて、
              長く付き合える身体づくりをサポートします。
            </p>
          </div>
          <div className="atelier-photo atelier-photo-large h-[520px]">
            <span>YOUR JOURNEY STARTS HERE</span>
          </div>
        </div>
      </section>

      <section id="program" className="atelier-section bg-[#1b1c1a]">
        <div className="atelier-inner">
          <p className="atelier-label atelier-accent mb-6">02 / TRAINING PROGRAM</p>
          <h2 className="atelier-serif text-5xl">Designed around you.</h2>
          <p className="mt-5 text-sm text-[#aaa79e]">目的に合わせた、3つのサポート。</p>
          <div className="mt-14 grid gap-0 md:grid-cols-3">
            {programs.map((p) => (
              <article key={p.no} className="border-t border-[#48453e] px-7 py-9 first:pl-0">
                <p className="atelier-serif atelier-accent text-3xl">{p.no}</p>
                <h3 className="mt-8 text-xs tracking-[.15em]">{p.name}</h3>
                <p className="mt-5 min-h-[100px] text-xs leading-7 text-[#aaa79e]">{p.desc}</p>
                <p className="atelier-label mt-5 text-[#b79b70]">{p.time}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="atelier-section">
        <div className="atelier-inner atelier-two grid grid-cols-2 items-center gap-16">
          <div className="atelier-photo h-[420px]">
            <span>FOCUS ON YOURSELF</span>
          </div>
          <div>
            <p className="atelier-label atelier-accent mb-6">03 / OUR COMMITMENT</p>
            <h2 className="atelier-serif text-5xl leading-tight">Not just a<br/><i>workout.</i></h2>
            <p className="mt-8 text-sm leading-9 text-[#aaa79e]">
              トレーニングの時間だけでなく、その先の日常まで。
              正しいフォーム、身体の使い方、継続できる生活習慣。
              小さな積み重ねを大切にしながら、
              自分の身体を自分で理解できることを目指します。
            </p>
          </div>
        </div>
      </section>

      <section id="price" className="atelier-section bg-[#1b1c1a]">
        <div className="atelier-inner">
          <div className="text-center">
            <p className="atelier-label atelier-accent mb-6">04 / MEMBERSHIP</p>
            <h2 className="atelier-serif text-5xl">Choose your plan.</h2>
            <p className="mt-5 text-xs text-[#aaa79e]">ライフスタイルに合わせてお選びいただけます。</p>
          </div>
          <div className="atelier-plans mt-14 grid gap-5 md:grid-cols-3">
            {plans.map((plan, i) => (
              <div key={plan.name} className={`atelier-plan ${i === 1 ? "featured" : ""}`}>
                <p className="atelier-label atelier-accent">{plan.name}</p>
                <p className="atelier-serif mt-8 text-4xl">¥{plan.price}<span className="ml-2 text-xs">/ 月</span></p>
                <p className="mt-5 text-xs text-[#aaa79e]">{plan.detail}</p>
                <div className="my-7 h-px bg-[#48453e]" />
                <p className="text-xs text-[#d5c8b6]">{plan.count}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-[10px] text-[#8e8a80]">※ 表示価格・プラン内容は制作サンプル用の架空の設定です。</p>
        </div>
      </section>

      <section id="trainer" className="atelier-section">
        <div className="atelier-inner atelier-two grid grid-cols-2 items-center gap-20">
          <div>
            <p className="atelier-label atelier-accent mb-6">05 / YOUR TRAINER</p>
            <h2 className="atelier-serif text-5xl leading-tight">Your partner<br/><i>in progress.</i></h2>
            <p className="mt-8 text-sm leading-9 text-[#aaa79e]">
              一人ひとりの身体や目標に真剣に向き合い、
              その人に合った方法を一緒に考えること。
              小さな変化も見逃さず、目標までの道のりを丁寧にサポートします。
            </p>
            <p className="atelier-label mt-8 atelier-accent">HEAD TRAINER / DEMO PROFILE</p>
            <p className="atelier-serif mt-3 text-2xl">TRAINER NAME</p>
          </div>
          <div className="atelier-photo atelier-photo-large h-[440px]">
            <span>MEET YOUR TRAINER</span>
          </div>
        </div>
      </section>

      <section className="bg-[#b79b70] px-[8%] py-24 text-center text-[#171714]">
        <p className="atelier-label mb-7">YOUR NEXT CHAPTER STARTS TODAY</p>
        <h2 className="atelier-serif text-5xl leading-tight">Make the first move.</h2>
        <p className="mt-7 text-sm">理想の自分へ向けた、一歩をここから。</p>
        <a href="#access" className="mt-10 inline-block border border-[#171714] px-9 py-4 text-[10px] tracking-[.2em] transition hover:bg-[#171714] hover:text-white">STUDIO INFORMATION</a>
      </section>

      <section id="access" className="atelier-section">
        <div className="atelier-inner atelier-two grid grid-cols-2 gap-20">
          <div>
            <p className="atelier-label atelier-accent mb-6">06 / STUDIO INFORMATION</p>
            <h2 className="atelier-serif mb-10 text-5xl">Find us.</h2>
            <div className="space-y-7 text-sm">
              <div><p className="atelier-label atelier-accent mb-2">ADDRESS</p><p>北海道札幌市中央区○○</p></div>
              <div><p className="atelier-label atelier-accent mb-2">HOURS</p><p>平日 10:00 — 21:00</p><p className="mt-1 text-xs text-[#aaa79e]">土日祝 10:00 — 18:00 / 不定休</p></div>
              <div><p className="atelier-label atelier-accent mb-2">CONTACT</p><p>011-000-0000</p></div>
            </div>
          </div>
          <div className="flex min-h-[300px] items-center justify-center border border-[#48453e] p-10 text-center">
            <div>
              <p className="atelier-serif text-3xl tracking-[.18em]">ATELIER.</p>
              <p className="atelier-label atelier-accent mt-5">PRIVATE TRAINING STUDIO</p>
              <p className="mt-8 text-xs leading-7 text-[#aaa79e]">ACCESS MAP<br/>MAP AREA / DEMO</p>
            </div>
          </div>
        </div>
        <p className="mt-16 text-center text-[10px] text-[#77766f]">このページは架空のジムを題材にした制作サンプルです。住所・電話番号・料金等は実在の情報ではありません。</p>
      </section>

      <footer className="border-t border-white/10 bg-[#0b0c0b] px-[8%] py-10 text-center">
        <p className="atelier-serif text-2xl tracking-[.24em]">ATELIER<span className="atelier-accent">.</span></p>
        <p className="atelier-label mt-4 text-[#88847a]">PRIVATE TRAINING STUDIO</p>
        <a href="/" className="mt-8 inline-block text-[10px] tracking-widest text-[#b79b70] underline underline-offset-4">BACK TO FORM STUDIO</a>
        <p className="mt-8 text-[9px] text-[#77766f]">© ATELIER TRAINING — FICTIONAL DESIGN SAMPLE</p>
      </footer>
    </main>
  );
}
