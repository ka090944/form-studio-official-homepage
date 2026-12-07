
"use client";

import { useState } from "react";

const photos = {
  hero: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=2000&q=85",
  coffee: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=85",
  food: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85",
  interior: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=85",
  dessert: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85",
};

const menu = [
  ["NORD BLEND", "¥550", "香ばしさと深いコクを楽しめる定番ブレンド。"],
  ["CAFE LATTE", "¥600", "ミルクの甘みとエスプレッソの調和。"],
  ["AMERICANO", "¥500", "すっきりとした後味のコーヒー。"],
  ["BASQUE CHEESECAKE", "¥650", "濃厚でなめらかな口どけのチーズケーキ。"],
];

export default function CafePage() {
  const [open, setOpen] = useState(false);

  return (
    <main className="nord">
      <style jsx global>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        .nord { background:#f7f4ee; color:#30291f; font-family:Arial,"Noto Sans JP",sans-serif; }
        .nord a { color:inherit; text-decoration:none; }
        .nord-serif { font-family:Georgia,"Times New Roman",serif; }
        .nord-label { font-size:10px; letter-spacing:.22em; }
        .nord-wrap { max-width:1180px; margin:auto; }
        .nord-section { padding:110px 8%; }
        .nord-header { height:82px; display:flex; align-items:center; justify-content:space-between; padding:0 7%; background:#f7f4ee; position:sticky; top:0; z-index:50; border-bottom:1px solid #e6dfd3; }
        .nord-logo { font:27px Georgia,serif; letter-spacing:.16em; }
        .nord-nav { display:flex; gap:35px; font-size:10px; letter-spacing:.15em; }
        .nord-hero { min-height:760px; display:flex; align-items:center; color:white; background:linear-gradient(90deg,rgba(25,20,15,.76),rgba(25,20,15,.12)),url("${photos.hero}") center/cover; padding:90px 10%; }
        .nord-hero-content { max-width:650px; }
        .nord-hero h1 { font:normal clamp(58px,8vw,108px)/.98 Georgia,serif; margin:30px 0; }
        .nord-hero h1 i { font-weight:normal; }
        .nord-hero p { font-size:13px; line-height:2.3; letter-spacing:.08em; }
        .nord-button { display:inline-block; margin-top:30px; padding:17px 30px; border:1px solid #fff; font-size:10px; letter-spacing:.2em; transition:.25s; }
        .nord-button:hover { background:#fff; color:#30291f; }
        .nord-heading { font:normal clamp(36px,5vw,56px)/1.2 Georgia,serif; margin:15px 0 25px; }
        .nord-copy { color:#71695e; font-size:13px; line-height:2.5; }
        .nord-concept { display:grid; grid-template-columns:1fr 1.1fr; gap:75px; align-items:center; }
        .nord-concept img { width:100%; height:510px; object-fit:cover; }
        .nord-menu { background:#eee8dd; }
        .nord-menu-grid { display:grid; grid-template-columns:1fr 1fr; gap:55px; margin-top:55px; }
        .nord-menu-row { display:flex; justify-content:space-between; gap:15px; padding:23px 0; border-bottom:1px solid #d6cdbf; font-size:12px; }
        .nord-menu-row p { color:#817769; font-size:11px; line-height:1.8; margin:9px 0 0; }
        .nord-gallery { display:grid; grid-template-columns:1.3fr 1fr 1fr; gap:16px; margin-top:45px; }
        .nord-gallery img { width:100%; height:320px; object-fit:cover; }
        .nord-gallery img:first-child { height:420px; }
        .nord-visit { background:#493b2d; color:#fffaf1; text-align:center; padding:100px 8%; }
        .nord-info { display:grid; grid-template-columns:1fr 1fr; gap:60px; align-items:center; }
        .nord-info img { width:100%; height:350px; object-fit:cover; }
        .nord-footer { background:#30291f; color:#f7f4ee; text-align:center; padding:45px 20px; }
        @media(max-width:700px) {
          .nord-header { height:70px; padding:0 6%; }
          .nord-logo { font-size:23px; }
          .nord-nav { display:none; }
          .nord-menu-toggle { display:block !important; border:0; background:none; font-size:11px; letter-spacing:.12em; }
          .nord-mobile { display:flex; flex-direction:column; gap:22px; padding:25px 7%; background:#f7f4ee; border-bottom:1px solid #e6dfd3; }
          .nord-section { padding:75px 7%; }
          .nord-hero { min-height:650px; padding:70px 7%; background-position:58% center; }
          .nord-hero h1 { font-size:clamp(55px,14vw,78px); }
          .nord-concept,.nord-info { grid-template-columns:1fr; gap:35px; }
          .nord-concept img { height:340px; }
          .nord-menu-grid { grid-template-columns:1fr; gap:35px; }
          .nord-gallery { grid-template-columns:1fr 1fr; gap:10px; }
          .nord-gallery img,.nord-gallery img:first-child { height:190px; }
          .nord-gallery img:first-child { grid-column:span 2; height:250px; }
          .nord-info img { height:260px; }
        }
      `}</style>

      <header className="nord-header">
        <a href="#top" className="nord-logo">NORD.</a>
        <nav className="nord-nav">
          <a href="#concept">CONCEPT</a>
          <a href="#menu">MENU</a>
          <a href="#space">OUR SPACE</a>
          <a href="#access">ACCESS</a>
        </nav>
        <button className="nord-menu-toggle" style={{display:"none"}} onClick={() => setOpen(!open)}>
          {open ? "CLOSE" : "MENU"}
        </button>
      </header>

      {open && (
        <nav className="nord-mobile">
          <a href="#concept" onClick={() => setOpen(false)}>CONCEPT</a>
          <a href="#menu" onClick={() => setOpen(false)}>MENU</a>
          <a href="#space" onClick={() => setOpen(false)}>OUR SPACE</a>
          <a href="#access" onClick={() => setOpen(false)}>ACCESS</a>
        </nav>
      )}

      <section className="nord-hero" id="top">
        <div className="nord-hero-content">
          <p className="nord-label">A QUIET MOMENT, A BETTER DAY.</p>
          <h1>Coffee for<br/>your <i>everyday.</i></h1>
          <p>いつもの一日に、少しだけ特別なひとときを。<br/>丁寧に淹れたコーヒーと、心地よい時間をご用意しています。</p>
          <a href="#concept" className="nord-button">DISCOVER NORD</a>
        </div>
      </section>

      <section className="nord-section" id="concept">
        <div className="nord-wrap nord-concept">
          <div>
            <p className="nord-label" style={{color:"#92795d"}}>01 — OUR CONCEPT</p>
            <h2 className="nord-heading">A little pause<br/><i>in your day.</i></h2>
            <p className="nord-copy">
              忙しい毎日のなかに、ほっと一息つける場所があったら。
              NORD COFFEEは、そんな想いから生まれた小さなカフェです。
              豆の個性を大切にしたコーヒーと、素材にこだわった手作りのスイーツ。
              一人で過ごす時間も、大切な人との会話も、心地よく流れる場所を目指しています。
            </p>
            <p className="nord-serif" style={{fontStyle:"italic",fontSize:20,marginTop:30}}>Take your time. Stay a while.</p>
          </div>
          <img src={photos.coffee} alt="丁寧に淹れたコーヒー"/>
        </div>
      </section>

      <section className="nord-section nord-menu" id="menu">
        <div className="nord-wrap">
          <div style={{textAlign:"center"}}>
            <p className="nord-label" style={{color:"#92795d"}}>02 — OUR MENU</p>
            <h2 className="nord-heading">Simple, but special.</h2>
            <p className="nord-copy">一杯ずつ、丁寧に。</p>
          </div>
          <div className="nord-menu-grid">
            <div>
              <img src={photos.food} alt="カフェのコーヒー" style={{width:"100%",height:260,objectFit:"cover"}}/>
              <h3 className="nord-serif" style={{fontSize:25,marginTop:28}}>COFFEE</h3>
              {menu.slice(0,3).map((item) => (
                <div className="nord-menu-row" key={item[0]}>
                  <div><strong>{item[0]}</strong><p>{item[2]}</p></div>
                  <span>{item[1]}</span>
                </div>
              ))}
            </div>
            <div>
              <img src={photos.dessert} alt="カフェのスイーツ" style={{width:"100%",height:260,objectFit:"cover"}}/>
              <h3 className="nord-serif" style={{fontSize:25,marginTop:28}}>SWEETS</h3>
              {menu.slice(3).map((item) => (
                <div className="nord-menu-row" key={item[0]}>
                  <div><strong>{item[0]}</strong><p>{item[2]}</p></div>
                  <span>{item[1]}</span>
                </div>
              ))}
              <p style={{fontSize:10,color:"#817769",marginTop:20}}>※ メニュー・価格は架空の設定です。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="nord-section" id="space">
        <div className="nord-wrap">
          <p className="nord-label" style={{color:"#92795d"}}>03 — OUR SPACE</p>
          <h2 className="nord-heading">Find your own pace.</h2>
          <p className="nord-copy">木の温もりと自然光に包まれる、穏やかな空間。</p>
          <div className="nord-gallery">
            <img src={photos.interior} alt="カフェの店内"/>
            <img src={photos.coffee} alt="コーヒーを淹れる様子"/>
            <img src={photos.dessert} alt="カフェスイーツ"/>
          </div>
        </div>
      </section>

      <section className="nord-visit">
        <p className="nord-label" style={{color:"#d2b997"}}>A MOMENT JUST FOR YOU</p>
        <h2 className="nord-heading" style={{marginTop:25}}>Make today<br/><i>a little slower.</i></h2>
        <p style={{fontSize:13,lineHeight:2}}>お気に入りの一杯とともに、ゆっくりとした時間を。</p>
        <a href="#access" className="nord-button">VISIT OUR CAFE</a>
      </section>

      <section className="nord-section" id="access">
        <div className="nord-wrap nord-info">
          <div>
            <p className="nord-label" style={{color:"#92795d"}}>04 — INFORMATION</p>
            <h2 className="nord-heading">Visit NORD.</h2>
            <div className="nord-copy">
              <p><strong>ADDRESS</strong><br/>北海道札幌市中央区北○条西○丁目</p>
              <p><strong>OPENING HOURS</strong><br/>10:00 — 18:00<br/>定休日：水曜日</p>
              <p><strong>CONTACT</strong><br/>011-000-0000</p>
            </div>
          </div>
          <img src={photos.interior} alt="NORD COFFEE 店内イメージ"/>
        </div>
        <p style={{textAlign:"center",fontSize:10,color:"#999",marginTop:55}}>このページは架空の店舗を題材にした制作サンプルです。住所・電話番号・メニュー等は実在の情報ではありません。</p>
      </section>

      <footer className="nord-footer">
        <p className="nord-logo">NORD.</p>
        <p className="nord-label" style={{color:"#b8a991",marginTop:12}}>COFFEE & SLOW LIFE</p>
        <a href="/" style={{display:"inline-block",marginTop:30,fontSize:10,textDecoration:"underline",letterSpacing:".15em"}}>BACK TO FORM STUDIO</a>
        <p style={{fontSize:9,color:"#9a8d7b",marginTop:25}}>© NORD COFFEE — FICTIONAL DESIGN SAMPLE</p>
      </footer>
    </main>
  );
}
