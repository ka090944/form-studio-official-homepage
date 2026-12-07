
"use client";

import { useState } from "react";

const photos = {
  hero: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=85",
  meeting: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1300&q=85",
  office: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1300&q=85",
  discussion: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1300&q=85",
  desk: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1300&q=85"
};

const services = [
  ["01", "経営コンサルティング", "事業の現状を整理し、目標達成に向けた具体的な方針と行動計画を設計します。"],
  ["02", "事業戦略・企画支援", "新規事業やサービスの立ち上げに必要な企画・戦略づくりをサポートします。"],
  ["03", "業務改善・組織づくり", "日々の業務や組織の課題を見直し、効率的で持続可能な仕組みをつくります。"]
];

const steps = [
  ["01", "初回相談", "現状のお悩みや目指す方向性をお聞きします。"],
  ["02", "課題の整理", "現状を分析し、優先すべき課題を明確にします。"],
  ["03", "プランのご提案", "目標に合わせた具体的な改善策をご提案します。"],
  ["04", "実行・改善", "実行状況を確認しながら、継続的に改善します。"]
];

export default function ConsultingPage() {
  const [open, setOpen] = useState(false);

  return (
    <main className="frame">
      <style jsx global>{`
        *{box-sizing:border-box}
        html{scroll-behavior:smooth}
        body{margin:0}
        .frame{background:#fff;color:#20242a;font-family:Arial,"Noto Sans JP",sans-serif}
        .frame a{color:inherit;text-decoration:none}
        .frame-wrap{max-width:1160px;margin:auto}
        .frame-label{font-size:10px;letter-spacing:.2em;color:#e77a43}
        .frame-header{height:82px;padding:0 7%;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ececec;background:#fff;position:sticky;top:0;z-index:50}
        .frame-logo{font-size:23px;font-weight:800;letter-spacing:.1em}
        .frame-logo span{color:#e77a43}
        .frame-nav{display:flex;align-items:center;gap:30px;font-size:10px;letter-spacing:.1em}
        .frame-nav a:last-child{background:#20242a;color:#fff;padding:15px 22px}
        .frame-hero{min-height:700px;display:flex;align-items:center;padding:90px 9%;background:linear-gradient(90deg,rgba(18,24,31,.86),rgba(18,24,31,.42),rgba(18,24,31,.08)),url("${photos.hero}") center/cover;color:white}
        .frame-hero-inner{max-width:750px}
        .frame-hero h1{font-size:clamp(45px,7vw,82px);line-height:1.25;letter-spacing:.01em;margin:25px 0;font-weight:700}
        .frame-hero h1 span{color:#f1a477}
        .frame-hero p{font-size:13px;line-height:2.4;color:#e4e6e8}
        .frame-button{display:inline-block;background:#e77a43;color:#fff!important;padding:17px 28px;margin-top:30px;font-size:10px;letter-spacing:.15em}
        .frame-section{padding:105px 8%}
        .frame-heading{font-size:clamp(34px,4.5vw,52px);line-height:1.35;font-weight:700;margin:15px 0 25px;letter-spacing:-.02em}
        .frame-copy{font-size:13px;line-height:2.5;color:#707780}
        .frame-intro{display:grid;grid-template-columns:1fr 1.1fr;gap:75px;align-items:center}
        .frame-intro img{width:100%;height:440px;object-fit:cover}
        .frame-statement{background:#f5f5f3;padding:80px 8%;text-align:center}
        .frame-statement h2{font-size:clamp(28px,4vw,45px);line-height:1.7;font-weight:600}
        .frame-statement p{font-size:12px;line-height:2.5;color:#747a80}
        .frame-services{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:50px}
        .frame-service{border:1px solid #e5e6e7;padding:32px 25px;background:#fff}
        .frame-service span{font-size:29px;color:#e77a43;font-family:Georgia,serif}
        .frame-service h3{font-size:15px;margin:25px 0 15px}
        .frame-service p{font-size:12px;line-height:2.2;color:#747a80}
        .frame-image-grid{display:grid;grid-template-columns:1.15fr 1fr 1fr;gap:15px;margin-top:45px}
        .frame-image-grid img{width:100%;height:300px;object-fit:cover}
        .frame-image-grid img:first-child{height:390px}
        .frame-process{display:grid;grid-template-columns:repeat(4,1fr);gap:15px;margin-top:45px}
        .frame-step{padding:25px 20px;background:#f6f6f4;border-top:3px solid #e77a43}
        .frame-step strong{font-size:28px;color:#e77a43;font-family:Georgia,serif}
        .frame-step h3{font-size:13px;margin:18px 0 10px}
        .frame-step p{font-size:11px;line-height:2;color:#737b83}
        .frame-profile{display:grid;grid-template-columns:1fr 1fr;gap:65px;align-items:center}
        .frame-profile img{width:100%;height:430px;object-fit:cover}
        .frame-cta{background:#20242a;color:#fff;text-align:center;padding:90px 8%}
        .frame-cta h2{font-size:clamp(30px,4vw,48px);line-height:1.5;margin:20px 0}
        .frame-cta p{font-size:12px;line-height:2.3;color:#c5c8cb}
        .frame-footer{padding:40px 7%;background:#171a1e;color:#fff;text-align:center}
        @media(max-width:700px){
          .frame-header{height:70px;padding:0 6%}
          .frame-logo{font-size:21px}
          .frame-nav{display:none}
          .frame-menu{display:block!important;background:none;border:0;font-size:11px;color:#20242a}
          .frame-mobile{display:flex;flex-direction:column;gap:20px;padding:25px 7%;background:#fff}
          .frame-section{padding:75px 7%}
          .frame-hero{min-height:620px;padding:65px 7%;background-position:58% center}
          .frame-hero h1{font-size:clamp(42px,11vw,64px)}
          .frame-intro,.frame-profile{grid-template-columns:1fr;gap:30px}
          .frame-intro img,.frame-profile img{height:290px}
          .frame-services{grid-template-columns:1fr}
          .frame-image-grid{grid-template-columns:1fr 1fr;gap:10px}
          .frame-image-grid img,.frame-image-grid img:first-child{height:185px}
          .frame-image-grid img:first-child{grid-column:span 2;height:250px}
          .frame-process{grid-template-columns:1fr 1fr}
          .frame-statement{padding:65px 7%}
        }
      `}</style>

      <header className="frame-header">
        <a href="#top" className="frame-logo">FRAME<span>.</span></a>
        <nav className="frame-nav">
          <a href="#about">ABOUT</a>
          <a href="#service">SERVICE</a>
          <a href="#approach">APPROACH</a>
          <a href="#profile">PROFILE</a>
          <a href="#contact">CONTACT</a>
        </nav>
        <button className="frame-menu" style={{display:"none"}} onClick={() => setOpen(!open)}>
          {open ? "CLOSE" : "MENU"}
        </button>
      </header>

      {open && <nav className="frame-mobile">
        {[
          ["about","ABOUT"],["service","SERVICE"],["approach","APPROACH"],["profile","PROFILE"],["contact","CONTACT"]
        ].map(([id,label])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}>{label}</a>)}
      </nav>}

      <section className="frame-hero" id="top">
        <div className="frame-hero-inner">
          <p className="frame-label" style={{color:"#f1a477"}}>THINK CLEAR. MOVE FORWARD.</p>
          <h1>事業の可能性を、<br/><span>次のステージへ。</span></h1>
          <p>経営の課題を整理し、未来につながる一歩を。<br/>FRAME CONSULTINGは、事業の成長をともに考え、<br/>実行まで寄り添うパートナーです。</p>
          <a href="#about" className="frame-button">OUR APPROACH →</a>
        </div>
      </section>

      <section className="frame-section" id="about">
        <div className="frame-wrap frame-intro">
          <div>
            <p className="frame-label">01 / ABOUT FRAME</p>
            <h2 className="frame-heading">答えを出すだけでなく、<br/>前に進む力をつくる。</h2>
            <p className="frame-copy">
              事業を取り巻く環境が変化するなかで、目の前の課題に向き合い、
              次の一手を考え続けることは簡単ではありません。
              FRAME CONSULTINGは、対話を通じて本質的な課題を整理し、
              実行できる計画へと落とし込むことを大切にしています。
            </p>
          </div>
          <img src={photos.meeting} alt="ビジネスミーティング"/>
        </div>
      </section>

      <section className="frame-statement">
        <p className="frame-label">OUR PHILOSOPHY</p>
        <h2>変化を恐れず、<br/>本質を見つめ、<br/>一歩ずつ未来をつくる。</h2>
        <p>考えるだけで終わらせない。実行し、振り返り、改善する。<br/>私たちは、そのプロセスに伴走します。</p>
      </section>

      <section className="frame-section" id="service">
        <div className="frame-wrap">
          <p className="frame-label">02 / OUR SERVICES</p>
          <h2 className="frame-heading">課題に合わせた、実践的な支援。</h2>
          <p className="frame-copy">事業の状況や目標に合わせて、必要なサポートを組み立てます。</p>
          <div className="frame-services">
            {services.map(s=><article className="frame-service" key={s[0]}>
              <span>{s[0]}</span>
              <h3>{s[1]}</h3>
              <p>{s[2]}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="frame-section" style={{background:"#f5f5f3"}} id="approach">
        <div className="frame-wrap">
          <p className="frame-label">03 / OUR APPROACH</p>
          <h2 className="frame-heading">支援の進め方</h2>
          <p className="frame-copy">対話を重ねながら、現状に合った方法で前進をサポートします。</p>
          <div className="frame-process">
            {steps.map(s=><article className="frame-step" key={s[0]}>
              <strong>{s[0]}</strong>
              <h3>{s[1]}</h3>
              <p>{s[2]}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="frame-section">
        <div className="frame-wrap">
          <p className="frame-label">04 / WORKING SCENE</p>
          <h2 className="frame-heading">対話から、新しい視点を。</h2>
          <p className="frame-copy">さまざまな視点を持ち寄り、課題の本質を見つけていきます。</p>
          <div className="frame-image-grid">
            <img src={photos.office} alt="オフィス空間"/>
            <img src={photos.discussion} alt="打ち合わせ風景"/>
            <img src={photos.desk} alt="仕事スペース"/>
          </div>
        </div>
      </section>

      <section className="frame-section" style={{background:"#f5f5f3"}} id="profile">
        <div className="frame-wrap frame-profile">
          <div>
            <p className="frame-label">05 / PROFILE</p>
            <h2 className="frame-heading">同じ目線で、<br/>ともに考える。</h2>
            <p className="frame-copy">
              FRAME CONSULTINGは、経営者や事業担当者の皆さまと同じ目線に立ち、
              課題の整理から実行までをサポートするコンサルティングサービスです。
              対話を大切にし、現場で実行できる提案を心がけています。
            </p>
            <p style={{fontSize:11,color:"#e77a43",letterSpacing:".12em",marginTop:25}}>CONSULTANT / SAMPLE PROFILE</p>
          </div>
          <img src={photos.desk} alt="コンサルティングオフィス"/>
        </div>
      </section>

      <section className="frame-cta" id="contact">
        <p className="frame-label" style={{color:"#f1a477"}}>06 / CONTACT</p>
        <h2>次の一歩を、<br/>一緒に考えませんか。</h2>
        <p>事業のお悩みやご相談など、まずはお気軽にお問い合わせください。</p>
        <a href="mailto:info@example.com" className="frame-button">CONTACT US →</a>
      </section>

      <footer className="frame-footer">
        <div className="frame-logo">FRAME<span>.</span></div>
        <p style={{fontSize:10,color:"#aeb2b7",marginTop:12}}>CONSULTING & BUSINESS SUPPORT</p>
        <p style={{fontSize:10,color:"#aeb2b7",lineHeight:2,marginTop:25}}>このページは架空のコンサルティング会社を題材にした制作サンプルです。サービス内容・プロフィール等は実在の情報ではありません。</p>
        <a href="/" style={{display:"inline-block",fontSize:10,letterSpacing:".15em",marginTop:25}}>BACK TO FORM STUDIO →</a>
      </footer>
    </main>
  );
}
