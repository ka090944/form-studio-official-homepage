
"use client";

import { useState } from "react";

const services = [
  { no: "01", title: "BUSINESS STRATEGY", jp: "事業戦略サポート", desc: "事業の現状や目標を整理し、次に取り組むべきことを明確にします。" },
  { no: "02", title: "BRAND DEVELOPMENT", jp: "ブランディング支援", desc: "強みや価値を言語化し、お客様に伝わるブランドづくりを支援します。" },
  { no: "03", title: "DIGITAL SUPPORT", jp: "デジタル活用支援", desc: "ホームページやSNSなど、事業の成長につながる情報発信をサポートします。" },
];

const steps = [
  ["01", "LISTEN", "現状や課題、目標を丁寧にヒアリングします。"],
  ["02", "ANALYZE", "情報を整理し、優先順位と方向性を明確にします。"],
  ["03", "DESIGN", "実行可能なプランを一緒に設計します。"],
  ["04", "SUPPORT", "取り組みの進捗を確認しながら改善を続けます。"],
];

export default function ConsultingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="bg-[#f8f8f6] text-[#20211f]">
      <style jsx global>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        .frame-serif { font-family: Georgia, 'Times New Roman', serif; }
        .frame-label { font-size: 9px; letter-spacing: .23em; }
        .frame-section { padding: 110px 8%; }
        .frame-inner { max-width: 1120px; margin: 0 auto; }
        .frame-orange { color: #e66b3e; }
        .frame-photo {
          position: relative; overflow: hidden;
          background: linear-gradient(135deg,#e3dfd8,#bdb8ae 60%,#8f8b82);
        }
        .frame-photo:after {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(145deg,transparent 55%,rgba(0,0,0,.13));
        }
        .frame-photo span {
          position: absolute; z-index: 1; bottom: 18px; left: 20px;
          font-size: 9px; letter-spacing: .2em; color: #fff;
        }
        .frame-button {
          display: inline-block; background: #e66b3e; color: white;
          padding: 16px 27px; font-size: 10px; letter-spacing: .15em;
          transition: .25s;
        }
        .frame-button:hover { background: #c95730; }
        .frame-service { border-top: 1px solid #d8d8d3; padding-top: 25px; }
        @media(max-width:700px) {
          .frame-section { padding: 75px 7%; }
          .frame-nav { display: none; }
          .frame-hero { min-height: 670px !important; }
          .frame-title { font-size: clamp(49px,12vw,78px) !important; }
          .frame-two { grid-template-columns: 1fr !important; }
          .frame-photo-large { height: 320px !important; }
          .frame-services { grid-template-columns: 1fr !important; }
          .frame-steps { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>

      <header className="sticky top-0 z-50 border-b border-[#e4e3df] bg-[#f8f8f6]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1300px] items-center justify-between px-[7%] py-5">
          <a href="#top" className="frame-serif text-2xl font-semibold tracking-[-.04em]">FRAME<span className="frame-orange">.</span></a>
          <nav className="frame-nav flex gap-8">
            <a href="#about" className="frame-label">ABOUT</a>
            <a href="#service" className="frame-label">SERVICE</a>
            <a href="#strength" className="frame-label">STRENGTH</a>
            <a href="#flow" className="frame-label">FLOW</a>
            <a href="#profile" className="frame-label">PROFILE</a>
          </nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-[10px] tracking-widest md:hidden">
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
        {menuOpen && (
          <nav className="flex flex-col gap-5 border-t border-[#e4e3df] px-[7%] py-6 md:hidden">
            {["about","service","strength","flow","profile"].map((id) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="frame-label">{id.toUpperCase()}</a>
            ))}
          </nav>
        )}
      </header>

      <section id="top" className="frame-hero relative flex min-h-[770px] items-center overflow-hidden">
        <div className="absolute right-0 top-0 h-full w-[42%] bg-[#eeece6]" />
        <div className="absolute right-[8%] top-[15%] h-[70%] w-[29%] bg-[#e3dfd7]" />
        <div className="relative z-10 mx-auto w-full max-w-[1120px] px-[8%] py-24">
          <p className="frame-label frame-orange mb-10">THINK CLEAR. MOVE FORWARD.</p>
          <h1 className="frame-serif frame-title text-[100px] leading-[.98] tracking-tight">
            Make your<br/><i>next move.</i>
          </h1>
          <div className="mt-9 h-px w-16 bg-[#e66b3e]" />
          <p className="mt-8 text-sm leading-8 text-[#656660]">
            考えを整理し、可能性を形にする。<br/>
            あなたの事業の次の一歩を、ともに考えます。
          </p>
          <a href="#about" className="frame-button mt-10">EXPLORE FRAME</a>
        </div>
        <div className="absolute bottom-8 right-[8%] frame-label text-[#8b8b84]">BUSINESS / BRAND / DIGITAL</div>
      </section>

      <section id="about" className="frame-section">
        <div className="frame-inner frame-two grid grid-cols-2 items-center gap-20">
          <div>
            <p className="frame-label frame-orange mb-6">01 / OUR APPROACH</p>
            <h2 className="frame-serif text-5xl leading-tight">Clarity creates<br/><i>possibility.</i></h2>
            <div className="my-8 h-px w-14 bg-[#e66b3e]" />
            <p className="text-sm leading-9 text-[#666761]">
              事業を成長させたい。新しいことを始めたい。
              そう思っていても、何から手をつければいいのか
              分からなくなることがあります。
              FRAME CONSULTINGは、対話を通じて考えを整理し、
              目標までの道筋を一緒につくるビジネスパートナーです。
              大きな計画だけでなく、今日からできる小さな一歩を大切にします。
            </p>
          </div>
          <div className="frame-photo frame-photo-large h-[470px]">
            <span>THINK / PLAN / CREATE</span>
          </div>
        </div>
      </section>

      <section id="service" className="frame-section bg-[#eeece6]">
        <div className="frame-inner">
          <p className="frame-label frame-orange mb-6">02 / WHAT WE DO</p>
          <h2 className="frame-serif text-5xl">Our services.</h2>
          <p className="mt-5 text-sm text-[#666761]">事業の状況に合わせた、実践的なサポート。</p>
          <div className="frame-services mt-14 grid grid-cols-3 gap-9">
            {services.map((service) => (
              <article key={service.no} className="frame-service">
                <p className="frame-serif frame-orange text-3xl">{service.no}</p>
                <h3 className="mt-8 text-xs font-semibold tracking-[.12em]">{service.title}</h3>
                <p className="mt-3 text-sm">{service.jp}</p>
                <p className="mt-6 text-xs leading-7 text-[#777870]">{service.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="strength" className="frame-section">
        <div className="frame-inner">
          <p className="frame-label frame-orange mb-6">03 / WHY FRAME</p>
          <h2 className="frame-serif text-5xl">The way we work.</h2>
          <div className="frame-two mt-14 grid grid-cols-2 gap-16">
            <div className="frame-photo h-[390px]">
              <span>IDEAS INTO ACTION</span>
            </div>
            <div className="space-y-9">
              <div>
                <p className="frame-label frame-orange">01 — LISTEN FIRST</p>
                <h3 className="mt-3 text-lg font-medium">まず、話を聞く。</h3>
                <p className="mt-3 text-xs leading-7 text-[#777870]">表面的な課題だけでなく、その背景にある想いや目標まで丁寧に理解します。</p>
              </div>
              <div>
                <p className="frame-label frame-orange">02 — KEEP IT PRACTICAL</p>
                <h3 className="mt-3 text-lg font-medium">実行できる形にする。</h3>
                <p className="mt-3 text-xs leading-7 text-[#777870]">理想論だけで終わらせず、具体的な行動に落とし込んだ提案を行います。</p>
              </div>
              <div>
                <p className="frame-label frame-orange">03 — GROW TOGETHER</p>
                <h3 className="mt-3 text-lg font-medium">継続的に改善する。</h3>
                <p className="mt-3 text-xs leading-7 text-[#777870]">状況の変化に合わせて見直しながら、次の成長につなげます。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="flow" className="frame-section bg-[#20211f] text-white">
        <div className="frame-inner">
          <p className="frame-label text-[#f08a61] mb-6">04 / HOW WE WORK</p>
          <h2 className="frame-serif text-5xl">A clear process.</h2>
          <p className="mt-5 text-sm text-white/55">ご相談から実行まで、段階的に進めます。</p>
          <div className="frame-steps mt-14 grid grid-cols-4 gap-7">
            {steps.map((step) => (
              <div key={step[0]} className="border-t border-white/25 pt-7">
                <p className="frame-serif text-3xl text-[#f08a61]">{step[0]}</p>
                <h3 className="mt-7 text-xs tracking-[.16em]">{step[1]}</h3>
                <p className="mt-5 text-xs leading-7 text-white/55">{step[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#e66b3e] px-[8%] py-24 text-center text-white">
        <p className="frame-label mb-7">EVERY BIG CHANGE STARTS SOMEWHERE.</p>
        <h2 className="frame-serif text-5xl leading-tight">Let's shape<br/><i>what comes next.</i></h2>
        <p className="mt-7 text-sm">まずは、今考えていることを聞かせてください。</p>
        <a href="#profile" className="mt-10 inline-block border border-white px-9 py-4 text-[10px] tracking-[.18em] transition hover:bg-white hover:text-[#e66b3e]">ABOUT THE CONSULTANT</a>
      </section>

      <section id="profile" className="frame-section">
        <div className="frame-inner frame-two grid grid-cols-2 items-center gap-20">
          <div>
            <p className="frame-label frame-orange mb-6">05 / PROFILE</p>
            <h2 className="frame-serif text-5xl leading-tight">A partner for<br/><i>your next step.</i></h2>
            <p className="mt-8 text-sm leading-9 text-[#666761]">
              事業に関わる一人ひとりの想いを大切にしながら、
              課題の整理から具体的な実行まで伴走します。
              専門用語を並べるのではなく、分かりやすく、
              実践につながる提案を心がけています。
            </p>
            <div className="mt-8 border-t border-[#d8d8d3] pt-6">
              <p className="frame-label frame-orange">CONSULTANT / DEMO PROFILE</p>
              <p className="frame-serif mt-3 text-2xl">YOUR NAME</p>
              <p className="mt-2 text-xs text-[#777870]">Business Consultant</p>
            </div>
          </div>
          <div className="frame-photo frame-photo-large h-[450px]">
            <span>YOUR BUSINESS PARTNER</span>
          </div>
        </div>
        <p className="mt-16 text-center text-[10px] text-[#92928b]">このページは架空のコンサルティング事業を題材にした制作サンプルです。プロフィール・サービス内容等は実在の情報ではありません。</p>
      </section>

      <footer className="border-t border-[#e4e3df] bg-[#20211f] px-[8%] py-10 text-center text-white">
        <p className="frame-serif text-2xl font-semibold tracking-[-.04em]">FRAME<span className="text-[#e66b3e]">.</span></p>
        <p className="frame-label mt-4 text-white/45">THINK CLEAR. MOVE FORWARD.</p>
        <a href="/" className="mt-8 inline-block text-[10px] tracking-widest text-[#f08a61] underline underline-offset-4">BACK TO FORM STUDIO</a>
        <p className="mt-8 text-[9px] text-white/35">© FRAME CONSULTING — FICTIONAL DESIGN SAMPLE</p>
      </footer>
    </main>
  );
}
