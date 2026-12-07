
"use client";

import { useState } from "react";

const photos = {
  hero: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=85",
  training: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=85",
  weights: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=85",
  trainer: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=1200&q=85",
  studio: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1400&q=85"
};

const programs = [
  ["01", "PERSONAL TRAINING", "一人ひとりの目標や体力に合わせたマンツーマントレーニング。", "50 MIN"],
  ["02", "BODY MAKE", "姿勢や身体のバランスを整えながら、理想のシルエットを目指します。", "50 MIN"],
  ["03", "LIFESTYLE SUPPORT", "食事や生活習慣まで、無理なく続けられる身体づくりをサポート。", "SUPPORT"]
];

const plans = [
  ["TRIAL", "3,300", "初回体験トレーニング", "50分 / 1回"],
  ["STANDARD", "29,800", "週1回の継続プラン", "50分 / 月4回"],
  ["INTENSIVE", "55,000", "しっかり取り組む集中プラン", "50分 / 月8回"]
];

export default function FitnessPage() {
  const [open, setOpen] = useState(false);

  return (
    <main className="forge">
      <style jsx global>{`
        *{box-sizing:border-box}
        html{scroll-behavior:smooth}
        body{margin:0}
        .forge{background:#111;color:#f5f5f2;font-family:Arial,"Noto Sans JP",sans-serif}
        .forge a{color:inherit;text-decoration:none}
        .forge-serif{font-family:Georgia,"Times New Roman",serif}
        .forge-label{font-size:10px;letter-spacing:.22em}
        .forge-wrap{max-width:1180px;margin:auto}
        .forge-section{padding:110px 8%}
        .forge-red{color:#e44b42}
        .forge-header{height:82px;padding:0 7%;display:flex;align-items:center;justify-content:space-between;background:#111;border-bottom:1px solid #292929;position:sticky;top:0;z-index:50}
        .forge-logo{font-size:24px;font-weight:900;letter-spacing:.12em}
        .forge-nav{display:flex;gap:32px;font-size:10px;letter-spacing:.15em}
        .forge-hero{min-height:780px;display:flex;align-items:center;background:linear-gradient(90deg,rgba(0,0,0,.9),rgba(0,0,0,.55),rgba(0,0,0,.1)),url("${photos.hero}") center/cover;padding:90px 10%;position:relative}
        .forge-hero h1{font-size:clamp(65px,9vw,120px);line-height:.9;letter-spacing:-.06em;margin:30px 0;font-weight:900}
        .forge-hero h1 span{color:#e44b42}
        .forge-hero p{font-size:13px;line-height:2.2;color:#ccc}
        .forge-button{display:inline-block;background:#e44b42;padding:17px 30px;margin-top:30px;font-size:10px;letter-spacing:.18em;transition:.2s}
        .forge-button:hover{background:#fff;color:#111}
        .forge-heading{font-size:clamp(38px,5vw,58px);font-weight:800;letter-spacing:-.04em;line-height:1.1;margin:15px 0 25px}
        .forge-copy{font-size:13px;line-height:2.5;color:#aaa}
        .forge-about{display:grid;grid-template-columns:1fr 1.1fr;gap:70px;align-items:center}
        .forge-about img{width:100%;height:500px;object-fit:cover}
        .forge-programs{display:grid;grid-template-columns:repeat(3,1fr);gap:25px;margin-top:55px}
        .forge-program{border-top:2px solid #e44b42;padding:28px 15px 25px 0}
        .forge-program h3{font-size:13px;letter-spacing:.1em;margin-top:35px}
        .forge-program p{font-size:12px;line-height:2;color:#999;margin-top:18px}
        .forge-gallery{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:15px;margin-top:45px}
        .forge-gallery img{width:100%;height:330px;object-fit:cover}
        .forge-plans{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:55px}
        .forge-plan{border:1px solid #393939;padding:35px 28px}
        .forge-plan.featured{border:1px solid #e44b42;background:#1b1717}
        .forge-plan h3{font-size:11px;letter-spacing:.2em;color:#e44b42}
        .forge-plan strong{display:block;font-size:36px;margin:28px 0}
        .forge-plan p{font-size:12px;color:#aaa;line-height:2}
        .forge-trainer{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}
        .forge-trainer img{width:100%;height:470px;object-fit:cover}
        .forge-cta{background:#e44b42;padding:95px 8%;text-align:center;color:white}
        .forge-footer{background:#080808;text-align:center;padding:45px 20px}
        @media(max-width:700px){
          .forge-header{height:70px;padding:0 6%}
          .forge-nav{display:none}
          .forge-menu{display:block!important;background:none;border:0;color:white;font-size:11px}
          .forge-mobile{display:flex;flex-direction:column;gap:22px;padding:25px 7%;background:#171717}
          .forge-section{padding:75px 7%}
          .forge-hero{min-height:680px;padding:65px 7%;background-position:58% center}
          .forge-hero h1{font-size:clamp(58px,15vw,85px)}
          .forge-about,.forge-trainer{grid-template-columns:1fr;gap:35px}
          .forge-about img,.forge-trainer img{height:330px}
          .forge-programs,.forge-plans{grid-template-columns:1fr}
          .forge-gallery{grid-template-columns:1fr 1fr;gap:10px}
          .forge-gallery img{height:190px}
          .forge-gallery img:first-child{grid-column:span 2;height:260px}
        }
      `}</style>

      <header className="forge-header">
        <a href="#top" className="forge-logo">FORGE<span className="forge-red">.</span></a>
        <nav className="forge-nav">
          <a href="#concept">CONCEPT</a>
          <a href="#program">PROGRAM</a>
          <a href="#gallery">GALLERY</a>
          <a href="#price">PRICE</a>
          <a href="#trainer">TRAINER</a>
        </nav>
        <button className="forge-menu" style={{display:"none"}} onClick={() => setOpen(!open)}>{open ? "CLOSE" : "MENU"}</button>
      </header>

      {open && <nav className="forge-mobile">
        {["concept","program","gallery","price","trainer"].map(id=><a key={id} href={`#${id}`} onClick={()=>setOpen(false)}>{id.toUpperCase()}</a>)}
      </nav>}

      <section className="forge-hero" id="top">
        <div>
          <p className="forge-label forge-red">DISCIPLINE. STRENGTH. TRANSFORMATION.</p>
          <h1>BUILD<br/>YOUR<br/><span>LIMITLESS.</span></h1>
          <p>昨日の自分を超えていく。<br/>一人ひとりの可能性を引き出す、プライベートトレーニング。</p>
          <a href="#concept" className="forge-button">START YOUR JOURNEY</a>
        </div>
      </section>

      <section className="forge-section" id="concept">
        <div className="forge-wrap forge-about">
          <div>
            <p className="forge-label forge-red">01 / OUR PHILOSOPHY</p>
            <h2 className="forge-heading">STRONGER<br/>THAN YESTERDAY.</h2>
            <p className="forge-copy">身体を変えることは、自分自身と向き合うこと。FORGEは、目標や体力に合わせたトレーニングを提供するプライベートスタジオです。正しいフォームと継続できる習慣づくりを通じて、理想の身体と自信を育てていきます。</p>
          </div>
          <img src={photos.training} alt="トレーニング風景"/>
        </div>
      </section>

      <section className="forge-section" style={{background:"#191919"}} id="program">
        <div className="forge-wrap">
          <p className="forge-label forge-red">02 / TRAINING PROGRAM</p>
          <h2 className="forge-heading">TRAIN WITH PURPOSE.</h2>
          <p className="forge-copy">目標に合わせた、3つのサポート。</p>
          <div className="forge-programs">
            {programs.map(p=><article className="forge-program" key={p[0]}>
              <span className="forge-serif forge-red" style={{fontSize:32}}>{p[0]}</span>
              <h3>{p[1]}</h3>
              <p>{p[2]}</p>
              <span className="forge-label forge-red">{p[3]}</span>
            </article>)}
          </div>
        </div>
      </section>

      <section className="forge-section" id="gallery">
        <div className="forge-wrap">
          <p className="forge-label forge-red">03 / THE STUDIO</p>
          <h2 className="forge-heading">BUILT FOR PROGRESS.</h2>
          <p className="forge-copy">集中できる環境で、自分の可能性に挑戦する。</p>
          <div className="forge-gallery">
            <img src={photos.studio} alt="トレーニングスタジオ"/>
            <img src={photos.weights} alt="ウェイトトレーニング"/>
            <img src={photos.training} alt="トレーニング風景"/>
          </div>
        </div>
      </section>

      <section className="forge-section" style={{background:"#191919"}} id="price">
        <div className="forge-wrap">
          <p className="forge-label forge-red">04 / MEMBERSHIP</p>
          <h2 className="forge-heading">CHOOSE YOUR PLAN.</h2>
          <div className="forge-plans">
            {plans.map((p,i)=><div key={p[0]} className={`forge-plan ${i===1?"featured":""}`}>
              <h3>{p[0]}</h3>
              <strong>¥{p[1]}</strong>
              <p>{p[2]}</p>
              <p>{p[3]}</p>
            </div>)}
          </div>
          <p className="forge-copy" style={{fontSize:10,marginTop:25}}>※ 料金・プラン内容は制作サンプル用の架空の設定です。</p>
        </div>
      </section>

      <section className="forge-section" id="trainer">
        <div className="forge-wrap forge-trainer">
          <div>
            <p className="forge-label forge-red">05 / YOUR TRAINER</p>
            <h2 className="forge-heading">YOUR GOAL.<br/>OUR MISSION.</h2>
            <p className="forge-copy">一人ひとりの身体や目標に真剣に向き合い、最適なトレーニングを一緒に考えます。小さな変化を積み重ねながら、目標までの道のりをサポートします。</p>
            <p className="forge-label forge-red" style={{marginTop:30}}>HEAD TRAINER / DEMO PROFILE</p>
            <h3 className="forge-serif" style={{fontSize:24}}>TRAINER NAME</h3>
          </div>
          <img src={photos.trainer} alt="トレーナーイメージ"/>
        </div>
      </section>

      <section className="forge-cta">
        <p className="forge-label">YOUR NEXT LEVEL STARTS HERE.</p>
        <h2 className="forge-heading" style={{marginTop:25}}>NO EXCUSES.<br/>JUST PROGRESS.</h2>
        <p style={{fontSize:13,lineHeight:2}}>新しい自分への一歩を、ここから。</p>
        <a href="#top" className="forge-button" style={{background:"#111"}}>BACK TO TOP</a>
      </section>

      <footer className="forge-footer">
        <p className="forge-logo">FORGE<span className="forge-red">.</span></p>
        <p className="forge-label" style={{color:"#888",marginTop:12}}>PRIVATE TRAINING STUDIO</p>
        <p style={{fontSize:10,color:"#888",marginTop:25}}>このページは架空のジムを題材にした制作サンプルです。料金・所在地等は実在の情報ではありません。</p>
        <a href="/" style={{display:"inline-block",marginTop:25,fontSize:10,letterSpacing:".15em",textDecoration:"underline"}}>BACK TO FORM STUDIO</a>
      </footer>
    </main>
  );
}
