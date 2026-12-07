
"use client";

import { useState } from "react";

const photos = {
  hero: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85",
  building: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=85",
  site: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
  interior: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
  architecture: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85",
};

const projects = [
  { no: "01", name: "MODERN OFFICE", type: "オフィス新築工事", year: "2025", image: photos.building },
  { no: "02", name: "RESIDENCE DESIGN", type: "住宅リノベーション", year: "2025", image: photos.interior },
  { no: "03", name: "URBAN DEVELOPMENT", type: "商業施設改修工事", year: "2024", image: photos.architecture },
];

const services = [
  ["01", "建築工事", "住宅・店舗・オフィスなど、用途や環境に合わせた建築工事を行います。"],
  ["02", "リフォーム・改修", "既存の建物の価値を活かし、快適で機能的な空間へと生まれ変わらせます。"],
  ["03", "施工管理", "工程・品質・安全を大切にし、計画から完成まで責任を持って管理します。"],
];

export default function ConstructionPage() {
  const [open, setOpen] = useState(false);

  return (
    <main className="nexus">
      <style jsx global>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        .nexus { background:#f5f6f7; color:#172b40; font-family:Arial,"Noto Sans JP",sans-serif; }
        .nexus a { color:inherit; text-decoration:none; }
        .nexus-wrap { max-width:1200px; margin:auto; }
        .nexus-label { font-size:10px; letter-spacing:.2em; }
        .nexus-orange { color:#ef792e; }
        .nexus-header { height:84px; padding:0 7%; display:flex; align-items:center; justify-content:space-between; background:#fff; position:sticky; top:0; z-index:50; border-bottom:1px solid #e4e8ec; }
        .nexus-logo { font-size:24px; font-weight:900; letter-spacing:.06em; }
        .nexus-logo span { color:#ef792e; }
        .nexus-nav { display:flex; align-items:center; gap:30px; font-size:10px; letter-spacing:.12em; }
        .nexus-nav .nexus-contact { background:#ef792e; color:#fff; padding:15px 22px; }
        .nexus-hero { min-height:690px; display:flex; align-items:center; padding:80px 9%; color:white; background:linear-gradient(90deg,rgba(9,27,46,.92),rgba(9,27,46,.58),rgba(9,27,46,.12)),url("${photos.hero}") center/cover; }
        .nexus-hero-inner { max-width:760px; }
        .nexus-hero h1 { font-size:clamp(45px,7vw,86px); line-height:1.15; letter-spacing:.02em; margin:28px 0; font-weight:800; }
        .nexus-hero p { font-size:13px; line-height:2.3; color:#e1e7ec; }
        .nexus-hero-line { width:55px; height:4px; background:#ef792e; margin-top:35px; }
        .nexus-button { display:inline-block; background:#ef792e; color:white!important; padding:17px 30px; margin-top:30px; font-size:10px; letter-spacing:.15em; }
        .nexus-section { padding:105px 8%; }
        .nexus-heading { font-size:clamp(34px,4.5vw,54px); line-height:1.2; margin:15px 0 25px; font-weight:800; }
        .nexus-copy { font-size:13px; line-height:2.5; color:#657383; }
        .nexus-intro { display:grid; grid-template-columns:1fr 1.15fr; gap:75px; align-items:center; }
        .nexus-intro img { width:100%; height:450px; object-fit:cover; }
        .nexus-stats { display:grid; grid-template-columns:repeat(3,1fr); background:#142b43; color:#fff; padding:42px 8%; }
        .nexus-stat { text-align:center; border-right:1px solid #43576b; }
        .nexus-stat:last-child { border:0; }
        .nexus-stat strong { display:block; font-size:35px; letter-spacing:.03em; }
        .nexus-stat span { display:block; font-size:10px; color:#c0ccd6; margin-top:10px; letter-spacing:.12em; }
        .nexus-dark { background:#142b43; color:white; }
        .nexus-dark .nexus-copy { color:#c2cbd4; }
        .nexus-services { display:grid; grid-template-columns:repeat(3,1fr); gap:20px; margin-top:50px; }
        .nexus-service { background:#203b55; padding:35px 28px; border-top:3px solid #ef792e; }
        .nexus-service h3 { font-size:17px; margin:25px 0 15px; }
        .nexus-service p { font-size:12px; line-height:2.2; color:#c4ced8; }
        .nexus-projects { display:grid; grid-template-columns:repeat(3,1fr); gap:22px; margin-top:45px; }
        .nexus-project img { width:100%; height:250px; object-fit:cover; display:block; }
        .nexus-project-info { padding:20px 0; border-bottom:1px solid #d5dce2; }
        .nexus-project-info span { font-size:10px; color:#ef792e; letter-spacing:.15em; }
        .nexus-project-info h3 { font-size:16px; margin:12px 0 8px; }
        .nexus-project-info p { font-size:11px; color:#73808d; }
        .nexus-flow { display:grid; grid-template-columns:repeat(4,1fr); gap:15px; margin-top:45px; }
        .nexus-flow-item { background:#fff; padding:27px 20px; border-bottom:3px solid #ef792e; }
        .nexus-flow-item strong { font-size:25px; color:#ef792e; }
        .nexus-flow-item h3 { font-size:14px; margin:18px 0 10px; }
        .nexus-flow-item p { font-size:11px; line-height:2; color:#718090; }
        .nexus-message { display:grid; grid-template-columns:1fr 1fr; gap:60px; align-items:center; }
        .nexus-message img { width:100%; height:380px; object-fit:cover; }
        .nexus-cta { background:#ef792e; color:white; padding:80px 8%; text-align:center; }
        .nexus-cta h2 { font-size:clamp(32px,5vw,55px); margin:20px 0; }
        .nexus-cta a { display:inline-block; background:#142b43; padding:17px 30px; margin-top:20px; font-size:11px; letter-spacing:.12em; }
        .nexus-footer { background:#0d1d2d; color:white; padding:45px 7%; }
        .nexus-footer-inner { max-width:1200px; margin:auto; display:flex; justify-content:space-between; align-items:center; gap:25px; }
        .nexus-footer small { color:#aebbc8; font-size:10px; line-height:2; }
        @media(max-width:700px) {
          .nexus-header { height:70px; padding:0 6%; }
          .nexus-logo { font-size:21px; }
          .nexus-nav { display:none; }
          .nexus-menu { display:block!important; border:0; background:none; color:#172b40; font-size:11px; letter-spacing:.1em; }
          .nexus-mobile { display:flex; flex-direction:column; gap:20px; padding:25px 7%; background:#fff; }
          .nexus-section { padding:75px 7%; }
          .nexus-hero { min-height:620px; padding:65px 7%; background-position:60% center; }
          .nexus-hero h1 { font-size:clamp(43px,11vw,65px); }
          .nexus-intro,.nexus-message { grid-template-columns:1fr; gap:30px; }
          .nexus-intro img,.nexus-message img { height:290px; }
          .nexus-stats { padding:30px 5%; }
          .nexus-stat strong { font-size:23px; }
          .nexus-stat span { font-size:8px; }
          .nexus-services,.nexus-projects { grid-template-columns:1fr; }
          .nexus-project img { height:240px; }
          .nexus-flow { grid-template-columns:1fr 1fr; }
          .nexus-footer-inner { flex-direction:column; align-items:flex-start; }
        }
      `}</style>

      <header className="nexus-header">
        <a href="#top" className="nexus-logo">NEXUS<span>.</span></a>
        <nav className="nexus-nav">
          <a href="#about">私たちについて</a>
          <a href="#service">事業内容</a>
          <a href="#works">施工実績</a>
          <a href="#flow">施工の流れ</a>
          <a href="#contact" className="nexus-contact">お問い合わせ</a>
        </nav>
        <button className="nexus-menu" style={{display:"none"}} onClick={() => setOpen(!open)}>
          {open ? "CLOSE" : "MENU"}
        </button>
      </header>

      {open && <nav className="nexus-mobile">
        {[
          ["about","私たちについて"],["service","事業内容"],["works","施工実績"],["flow","施工の流れ"],["contact","お問い合わせ"]
        ].map(([id,label])=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}>{label}</a>)}
      </nav>}

      <section className="nexus-hero" id="top">
        <div className="nexus-hero-inner">
          <p className="nexus-label nexus-orange">BUILDING THE FUTURE TOGETHER.</p>
          <h1>街の未来を、<br/>確かな技術で<br/>つくり続ける。</h1>
          <p>建築から改修、施工管理まで。<br/>一つひとつの仕事に誠実に向き合い、<br/>長く愛される建物と街づくりを目指します。</p>
          <div className="nexus-hero-line"/>
          <a href="#works" className="nexus-button">施工実績を見る →</a>
        </div>
      </section>

      <div className="nexus-stats">
        <div className="nexus-stat"><strong>QUALITY</strong><span>品質へのこだわり</span></div>
        <div className="nexus-stat"><strong>SAFETY</strong><span>安全第一の施工</span></div>
        <div className="nexus-stat"><strong>TRUST</strong><span>信頼を積み重ねる</span></div>
      </div>

      <section className="nexus-section" id="about">
        <div className="nexus-wrap nexus-intro">
          <div>
            <p className="nexus-label nexus-orange">01 / ABOUT US</p>
            <h2 className="nexus-heading">確かな仕事が、<br/>街の明日をつくる。</h2>
            <p className="nexus-copy">
              建物は、完成した瞬間がゴールではありません。
              その先に続く暮らしや仕事、地域の未来を支える存在です。
              NEXUS CONSTRUCTIONは、確かな技術と丁寧な施工を通じて、
              お客様の想いをかたちにします。
            </p>
          </div>
          <img src={photos.building} alt="建築物の外観"/>
        </div>
      </section>

      <section className="nexus-section nexus-dark" id="service">
        <div className="nexus-wrap">
          <p className="nexus-label nexus-orange">02 / OUR BUSINESS</p>
          <h2 className="nexus-heading">事業内容</h2>
          <p className="nexus-copy">幅広い建築ニーズに、柔軟かつ丁寧に対応します。</p>
          <div className="nexus-services">
            {services.map(s=><article className="nexus-service" key={s[0]}>
              <span className="nexus-label nexus-orange">SERVICE {s[0]}</span>
              <h3>{s[1]}</h3>
              <p>{s[2]}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="nexus-section" id="works">
        <div className="nexus-wrap">
          <p className="nexus-label nexus-orange">03 / PROJECTS</p>
          <h2 className="nexus-heading">施工実績</h2>
          <p className="nexus-copy">さまざまな現場で培った経験を、次の仕事へ。</p>
          <div className="nexus-projects">
            {projects.map(p=><article className="nexus-project" key={p.no}>
              <img src={p.image} alt={p.name}/>
              <div className="nexus-project-info">
                <span>PROJECT {p.no} / {p.year}</span>
                <h3>{p.name}</h3>
                <p>{p.type}</p>
              </div>
            </article>)}
          </div>
          <p style={{fontSize:10,color:"#8793a0",marginTop:25}}>※ 写真・案件名はすべて架空の制作サンプルです。</p>
        </div>
      </section>

      <section className="nexus-section" style={{background:"#e9edf0"}} id="flow">
        <div className="nexus-wrap">
          <p className="nexus-label nexus-orange">04 / WORK FLOW</p>
          <h2 className="nexus-heading">ご依頼から完成まで</h2>
          <p className="nexus-copy">ご相談からお引き渡しまで、分かりやすく丁寧に進めます。</p>
          <div className="nexus-flow">
            {[
              ["01","お問い合わせ","まずはご要望やお悩みをお聞かせください。"],
              ["02","お打ち合わせ","現地確認や内容の整理を行います。"],
              ["03","お見積もり・施工","内容をご確認いただいたうえで施工します。"],
              ["04","完成・お引き渡し","最終確認を行い、お引き渡しします。"]
            ].map(f=><article className="nexus-flow-item" key={f[0]}>
              <strong>{f[0]}</strong><h3>{f[1]}</h3><p>{f[2]}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="nexus-section">
        <div className="nexus-wrap nexus-message">
          <div>
            <p className="nexus-label nexus-orange">05 / OUR COMMITMENT</p>
            <h2 className="nexus-heading">見えない部分にも、<br/>妥協しない。</h2>
            <p className="nexus-copy">
              建物の価値を守るのは、目に見える仕上がりだけではありません。
              安全への配慮、工程の管理、細部への気配り。
              当たり前のことを丁寧に積み重ねる姿勢を大切にしています。
            </p>
          </div>
          <img src={photos.site} alt="建設現場の作業風景"/>
        </div>
      </section>

      <section className="nexus-cta" id="contact">
        <p className="nexus-label">CONTACT US</p>
        <h2>建物づくりのご相談は、<br/>お気軽にお問い合わせください。</h2>
        <p style={{fontSize:12,lineHeight:2}}>新築・改修・その他建築に関するご相談を承ります。</p>
        <a href="mailto:info@example.com">お問い合わせはこちら →</a>
      </section>

      <footer className="nexus-footer">
        <div className="nexus-footer-inner">
          <div>
            <div className="nexus-logo">NEXUS<span>.</span></div>
            <small>CONSTRUCTION & ARCHITECTURE</small>
          </div>
          <div>
            <small>〒060-0000 北海道札幌市中央区（架空の所在地）<br/>TEL 011-000-0000（架空の番号）</small>
          </div>
          <a href="/" style={{fontSize:10,letterSpacing:".12em"}}>BACK TO FORM STUDIO →</a>
        </div>
        <p style={{textAlign:"center",fontSize:9,color:"#8291a0",marginTop:35}}>このページは架空の建設会社を題材にした制作サンプルです。施工実績・所在地・連絡先等は実在の情報ではありません。</p>
      </footer>
    </main>
  );
}
