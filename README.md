<link rel="stylesheet" href="style.css">
<a class="skip" href="#main">ข้ามไปยังเนื้อหาหลัก</a>

<header class="nav">
  <div class="container nav-in">
    <a class="logo" href="#/" data-go="top"><i>🌴</i><span>เที่ยวไทยไปไหนดี</span></a>
    <nav class="nav-links" aria-label="เมนูหลัก">
      <a href="#/" data-go="finder">เลือกสถานที่</a>
      <a href="#/" data-go="how">วิธีเลือก</a>
      <button class="favbtn" id="favNav" type="button" aria-label="ดูสถานที่ที่บันทึกไว้">♥ ที่บันทึก <b id="favCount">0</b></button>
    </nav>
  </div>
</header>

<main id="main">
  <!-- ===================== หน้าแรก ===================== -->
  <div id="home">
    <section class="hero" id="top" style="padding:0">
      <div class="hero-art" id="heroArt" aria-hidden="true"></div>
      <div class="container">
        <div class="hero-in">
          <span class="eyebrow">✨ 8 จุดหมายคัดสรรทั่วไทย</span>
          <h1>ทริปหน้า<br>อยากไป<em>ที่ไหน</em>ดี?</h1>
          <p class="lead">จากขุนเขาเหนือจรดทะเลอันดามัน เลือกสถานที่ท่องเที่ยวตามสไตล์และช่วงเวลาที่คุณเดินทาง พร้อมไฮไลต์ แผนเที่ยว และเคล็ดลับครบในที่เดียว</p>
          <form class="search" id="heroSearch" role="search">
            <input id="heroQ" type="search" placeholder="ค้นหา เช่น ทะเล วัด ภูเขา เชียงใหม่…" aria-label="ค้นหาสถานที่ท่องเที่ยว">
            <button class="btn btn-brand" type="submit">ค้นหา</button>
          </form>
          <div class="hero-cta">
            <a class="btn btn-ghost" href="#/" data-go="finder">ดูสถานที่ทั้งหมด ↓</a>
            <button class="btn btn-ghost" type="button" id="randomHero">🎲 สุ่มให้เลย</button>
          </div>
          <div class="stats">
            <div><b>8</b>จุดหมายยอดนิยม</div>
            <div><b>5</b>สไตล์การเที่ยว</div>
            <div><b>12</b>เดือน เลือกให้ตรงฤดู</div>
          </div>
        </div>
      </div>
    </section>

    <section id="finder">
      <div class="container">
        <div class="sec-head">
          <div>
            <div class="kicker">ค้นหาแรงบันดาลใจ</div>
            <h2>เลือกสถานที่ที่ใช่สำหรับคุณ</h2>
            <p>กรองตามสไตล์การเที่ยว เดือนที่จะเดินทาง หรือพิมพ์ค้นหาได้เลย แล้วกดที่การ์ดเพื่อดูรายละเอียด</p>
          </div>
        </div>

        <div class="toolbar">
          <div class="tb-row">
            <label class="field"><span aria-hidden="true">🔎</span>
              <input id="q" type="search" placeholder="ค้นหาชื่อสถานที่ จังหวัด หรือกิจกรรม" aria-label="ค้นหา"></label>
            <label class="field"><span aria-hidden="true">🗓</span>
              <select id="month" aria-label="เลือกเดือนที่เดินทาง"></select></label>
          </div>
          <div class="chips" id="chips" role="group" aria-label="สไตล์การเที่ยว"></div>
        </div>

        <p class="count" id="count" aria-live="polite"></p>
        <div class="grid" id="grid"></div>
      </div>
    </section>

    <section class="how" id="how">
      <div class="container">
        <div class="sec-head">
          <div>
            <div class="kicker">ไม่รู้จะไปไหนดี?</div>
            <h2>เลือกที่เที่ยวง่าย ๆ ใน 3 ขั้นตอน</h2>
          </div>
        </div>
        <div class="steps">
          <div class="step"><div class="n">1</div><h3>เลือกสไตล์ที่ชอบ</h3><p>อยากนอนริมหาด เดินป่า ไหว้พระ หรือเดินเล่นในเมือง กดเลือกสไตล์แล้วระบบจะกรองให้ทันที</p></div>
          <div class="step"><div class="n">2</div><h3>ดูให้ตรงฤดู</h3><p>เลือกเดือนที่จะเดินทาง เพื่อดูเฉพาะที่เที่ยวที่อากาศและบรรยากาศดีในช่วงนั้น</p></div>
          <div class="step"><div class="n">3</div><h3>วางแผนในหน้ารายละเอียด</h3><p>ดูไฮไลต์ แผนเที่ยวรายวัน งบประมาณคร่าว ๆ การเดินทาง และเคล็ดลับก่อนออกเดินทาง</p></div>
        </div>
        <div class="surprise">
          <div><h3>ยังตัดสินใจไม่ได้?</h3><p>ให้เราสุ่มจุดหมายปลายทางให้เป็นไอเดียแรกสำหรับทริปของคุณ</p></div>
          <button class="btn" type="button" id="randomBtn">🎲 สุ่มสถานที่ท่องเที่ยว</button>
        </div>
      </div>
    </section>
  </div>

  <!-- ===================== หน้ารายละเอียด ===================== -->
  <div id="place" hidden></div>
</main>

<footer>
  <div class="container foot">
    <span>🌴 เที่ยวไทยไปไหนดี — เว็บตัวอย่างแนะนำสถานที่ท่องเที่ยว</span>
    <span>ข้อมูลเป็นค่าประมาณ ควรตรวจสอบเวลาเปิด-ปิดและราคาล่าสุดก่อนเดินทาง</span>
  </div>
</footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="script.js"></script>
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600&family=Prompt:wght@500;600;700&display=swap');

:root{
  --bg:#fbf6ec; --surface:#ffffff; --ink:#14282b; --muted:#5b6b6e; --line:#e8dfcf;
  --brand:#0e7c7b; --brand-ink:#075a59; --accent:#f2664a; --chip:#f1e9d8; --gold:#f5c04a;
  --shadow:0 10px 30px rgba(20,40,43,.10); --shadow-lg:0 22px 50px rgba(20,40,43,.18);
  --r:20px;
}
@media (prefers-color-scheme:dark){
  :root{
    --bg:#0f1b1d; --surface:#16282b; --ink:#eaf2f1; --muted:#9db3b3; --line:#27403f;
    --brand:#3cc2bd; --brand-ink:#7de3de; --chip:#1d3335;
    --shadow:0 10px 30px rgba(0,0,0,.35); --shadow-lg:0 22px 50px rgba(0,0,0,.5);
  }
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:'Noto Sans Thai','Prompt',system-ui,sans-serif;background:var(--bg);color:var(--ink);line-height:1.7;-webkit-font-smoothing:antialiased}
h1,h2,h3,h4{font-family:'Prompt','Noto Sans Thai',sans-serif;line-height:1.25;margin:0}
a{color:inherit}
button{font:inherit;color:inherit;cursor:pointer}
.container{width:min(1160px,100% - 40px);margin-inline:auto}
.skip{position:absolute;left:-999px;top:8px;background:var(--brand);color:#fff;padding:8px 14px;border-radius:10px;z-index:100}
.skip:focus{left:8px}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px;border-radius:8px}
[hidden]{display:none!important}

/* NAV */
.nav{position:sticky;top:0;z-index:50;backdrop-filter:saturate(1.4) blur(14px);background:color-mix(in srgb,var(--bg) 82%,transparent);border-bottom:1px solid var(--line)}
.nav-in{display:flex;align-items:center;justify-content:space-between;height:66px;gap:16px}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none;font-family:'Prompt',sans-serif;font-weight:700;font-size:1.15rem}
.logo i{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,var(--brand),#16a39f);color:#fff;font-style:normal;font-size:1.1rem}
.nav-links{display:flex;align-items:center;gap:6px}
.nav-links a,.nav-links button{border:0;background:none;text-decoration:none;padding:8px 14px;border-radius:999px;font-weight:500;font-size:.95rem;color:var(--muted);transition:.2s}
.nav-links a:hover,.nav-links button:hover{background:var(--chip);color:var(--ink)}
.nav-links .favbtn{background:var(--chip);color:var(--ink)}
.nav-links .favbtn b{color:var(--accent)}
@media(max-width:640px){.nav-links a{display:none}}

/* HERO */
.hero{position:relative;isolation:isolate;color:#fff;min-height:min(88vh,780px);display:grid;align-items:center;overflow:hidden}
.hero-art{position:absolute;inset:0;z-index:-2}
.hero-art svg{width:100%;height:100%;display:block}
.hero::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(100deg,rgba(6,34,40,.78) 0%,rgba(6,34,40,.45) 52%,rgba(6,34,40,.05) 100%),linear-gradient(0deg,rgba(6,34,40,.55),transparent 40%)}
.hero-in{padding:70px 0 110px;max-width:680px}
.eyebrow{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.3);font-size:.88rem;font-weight:500;backdrop-filter:blur(6px)}
.hero h1{font-size:clamp(2.3rem,6vw,4.2rem);font-weight:700;margin:18px 0 14px;text-shadow:0 4px 24px rgba(0,0,0,.25)}
.hero h1 em{font-style:normal;color:var(--gold)}
.hero p.lead{font-size:clamp(1.02rem,2vw,1.2rem);max-width:540px;color:rgba(255,255,255,.92);margin:0 0 26px}
.search{display:flex;gap:8px;background:#fff;border-radius:999px;padding:7px 7px 7px 22px;box-shadow:var(--shadow-lg);max-width:520px}
.search input{flex:1;min-width:0;border:0;outline:0;background:none;font:inherit;color:#14282b;font-size:1rem}
.search input::placeholder{color:#7b8a8c}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:999px;padding:12px 24px;font-weight:600;text-decoration:none;transition:.2s}
.btn-brand{background:var(--accent);color:#fff}
.btn-brand:hover{filter:brightness(1.07);transform:translateY(-1px)}
.btn-ghost{background:rgba(255,255,255,.16);color:#fff;border:1px solid rgba(255,255,255,.45)}
.btn-ghost:hover{background:rgba(255,255,255,.28)}
.btn-line{background:var(--surface);border:1px solid var(--line);color:var(--ink)}
.btn-line:hover{border-color:var(--brand);color:var(--brand-ink)}
.hero-cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:18px}
.stats{display:flex;gap:34px;margin-top:38px;flex-wrap:wrap}
.stats div{font-size:.9rem;color:rgba(255,255,255,.85)}
.stats b{display:block;font-family:'Prompt',sans-serif;font-size:1.9rem;color:#fff;line-height:1.1}

/* SECTIONS */
section{padding:84px 0}
.sec-head{display:flex;justify-content:space-between;align-items:end;gap:20px;flex-wrap:wrap;margin-bottom:28px}
.kicker{color:var(--brand);font-weight:600;font-size:.9rem;letter-spacing:.04em;margin-bottom:6px}
.sec-head h2{font-size:clamp(1.7rem,3.6vw,2.4rem);font-weight:700}
.sec-head p{margin:8px 0 0;color:var(--muted);max-width:560px}

/* FINDER */
.toolbar{display:grid;gap:14px;background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:18px;box-shadow:var(--shadow);margin-bottom:26px}
.tb-row{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.field{flex:1;min-width:200px;display:flex;align-items:center;gap:10px;background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:0 14px}
.field input,.field select{flex:1;min-width:0;border:0;outline:0;background:none;font:inherit;color:var(--ink);padding:12px 0}
.field select option{color:#14282b}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{border:1px solid var(--line);background:var(--bg);padding:8px 16px;border-radius:999px;font-weight:500;font-size:.93rem;transition:.2s}
.chip:hover{border-color:var(--brand)}
.chip[aria-pressed="true"]{background:var(--brand);border-color:var(--brand);color:#fff}
.count{color:var(--muted);font-size:.95rem;margin:0 0 16px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(262px,1fr));gap:24px}
.card{position:relative;background:var(--surface);border:1px solid var(--line);border-radius:var(--r);overflow:hidden;box-shadow:var(--shadow);transition:transform .3s,box-shadow .3s;animation:rise .55s both}
.card:hover{transform:translateY(-7px);box-shadow:var(--shadow-lg)}
.card-link{display:block;text-decoration:none}
.card-art{position:relative;aspect-ratio:4/3;overflow:hidden}
.card-art svg{width:100%;height:100%;display:block;transition:transform .6s}
.card:hover .card-art svg{transform:scale(1.07)}
.badge{position:absolute;left:14px;bottom:14px;background:rgba(10,30,34,.62);color:#fff;font-size:.8rem;font-weight:500;padding:4px 12px;border-radius:999px;backdrop-filter:blur(6px)}
.card-body{padding:18px 20px 20px}
.card-body h3{font-size:1.3rem}
.card-body .en{margin:0;color:var(--muted);font-size:.85rem}
.card-body .tag{margin:8px 0 12px;color:var(--ink);font-size:.95rem}
.meta{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
.meta span{background:var(--chip);border-radius:999px;padding:3px 12px;font-size:.8rem}
.more{color:var(--brand-ink);font-weight:600;font-size:.93rem}
.card:hover .more{letter-spacing:.01em}
.fav{position:absolute;top:12px;right:12px;width:42px;height:42px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:#8a9a9c;font-size:1.3rem;display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.18);transition:.2s;z-index:2}
.fav:hover{transform:scale(1.1)}
.fav[aria-pressed="true"]{color:var(--accent)}
.empty{text-align:center;padding:60px 20px;background:var(--surface);border:1px dashed var(--line);border-radius:var(--r)}
.empty h3{margin-bottom:8px}
@keyframes rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}

/* HOW */
.how{background:linear-gradient(180deg,transparent,var(--chip) 30%,var(--chip) 70%,transparent)}
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:22px}
.step{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:26px;box-shadow:var(--shadow)}
.step .n{display:grid;place-items:center;width:46px;height:46px;border-radius:14px;background:var(--brand);color:#fff;font-family:'Prompt',sans-serif;font-weight:700;font-size:1.2rem;margin-bottom:14px}
.step h3{font-size:1.2rem;margin-bottom:6px}
.step p{margin:0;color:var(--muted)}
.surprise{margin-top:34px;display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between;background:linear-gradient(120deg,var(--brand),#13a29d);color:#fff;border-radius:var(--r);padding:28px 32px}
.surprise h3{font-size:1.4rem}
.surprise p{margin:4px 0 0;opacity:.9}
.surprise .btn{background:#fff;color:var(--brand-ink)}

/* FOOTER */
footer{border-top:1px solid var(--line);padding:34px 0;color:var(--muted);font-size:.92rem}
.foot{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px}

/* DETAIL */
.d-hero{position:relative;isolation:isolate;color:#fff;height:clamp(380px,62vh,560px);display:flex;align-items:flex-end;overflow:hidden}
.d-hero .art{position:absolute;inset:0;z-index:-2}
.d-hero .art svg{width:100%;height:100%;display:block}
.d-hero::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,rgba(6,28,34,.85) 0%,rgba(6,28,34,.25) 55%,rgba(6,28,34,.35) 100%)}
.d-top{position:absolute;top:22px;left:0;right:0}
.back{display:inline-flex;align-items:center;gap:8px;text-decoration:none;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.4);padding:8px 18px;border-radius:999px;font-weight:500;backdrop-filter:blur(8px);transition:.2s}
.back:hover{background:rgba(255,255,255,.3)}
.d-title{padding-bottom:36px}
.d-title .region{display:inline-block;background:var(--accent);padding:3px 14px;border-radius:999px;font-size:.85rem;font-weight:600;margin-bottom:12px}
.d-title h1{font-size:clamp(2.4rem,7vw,4.4rem);font-weight:700;text-shadow:0 4px 24px rgba(0,0,0,.35)}
.d-title p{margin:8px 0 0;font-size:clamp(1rem,2vw,1.25rem);opacity:.95}
.d-title .en{font-size:.95rem;opacity:.8;margin-bottom:2px;letter-spacing:.08em;text-transform:uppercase}
.actions{display:flex;flex-wrap:wrap;gap:10px;margin:26px 0 0}
.actions .btn{padding:10px 20px;font-size:.95rem}
.actions .btn[aria-pressed="true"]{background:var(--accent);color:#fff;border-color:var(--accent)}
.d-wrap{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:40px;padding:50px 0 30px;align-items:start}
@media(max-width:920px){.d-wrap{grid-template-columns:1fr}}
.block{margin-bottom:46px}
.block h2{font-size:1.7rem;margin-bottom:14px;display:flex;align-items:center;gap:12px}
.block h2::before{content:"";width:6px;height:28px;border-radius:4px;background:linear-gradient(var(--accent),var(--gold))}
.block>p{font-size:1.05rem;margin:0}
.hl-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
.hl{display:flex;gap:14px;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:16px;transition:.25s}
.hl:hover{transform:translateY(-3px);box-shadow:var(--shadow)}
.hl b.num{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:12px;background:var(--chip);color:var(--brand-ink);font-family:'Prompt',sans-serif}
.hl h4{font-size:1.02rem;margin-bottom:2px}
.hl p{margin:0;color:var(--muted);font-size:.93rem;line-height:1.55}
.tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.tab{border:1px solid var(--line);background:var(--surface);padding:8px 18px;border-radius:999px;font-weight:500}
.tab[aria-selected="true"]{background:var(--brand);color:#fff;border-color:var(--brand)}
.panel{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:22px 24px}
.panel h3{font-size:1.15rem;margin-bottom:12px}
.tl{list-style:none;margin:0;padding:0 0 0 18px;border-left:2px dashed var(--line)}
.tl li{position:relative;padding:0 0 16px 18px}
.tl li:last-child{padding-bottom:0}
.tl li::before{content:"";position:absolute;left:-26px;top:7px;width:14px;height:14px;border-radius:50%;background:var(--accent);border:3px solid var(--surface)}
.tl b{color:var(--brand-ink);margin-right:6px}
.list{margin:0;padding:0;list-style:none;display:grid;gap:10px}
.list li{position:relative;padding-left:30px}
.list li::before{content:"✓";position:absolute;left:0;top:1px;width:22px;height:22px;border-radius:50%;background:var(--chip);color:var(--brand-ink);display:grid;place-items:center;font-size:.75rem;font-weight:700}
.list.warn li::before{content:"!";background:#fde5df;color:#c2452a}
.side{position:sticky;top:90px;display:grid;gap:18px}
@media(max-width:920px){.side{position:static}}
.box{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:20px;box-shadow:var(--shadow)}
.box h3{font-size:1.05rem;margin-bottom:12px}
.fact{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px dashed var(--line);font-size:.95rem}
.fact:last-child{border-bottom:0}
.fact span{color:var(--muted)}
.fact b{text-align:right;font-weight:600}
.months{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}
.m{text-align:center;padding:7px 0;border-radius:10px;background:var(--chip);color:var(--muted);font-size:.82rem;font-weight:500;position:relative}
.m.on{background:var(--brand);color:#fff}
.m.now::after{content:"";position:absolute;inset:-3px;border:2px solid var(--accent);border-radius:12px}
.legend{display:flex;gap:14px;font-size:.8rem;color:var(--muted);margin-top:10px;flex-wrap:wrap}
.legend i{display:inline-block;width:12px;height:12px;border-radius:4px;margin-right:6px;vertical-align:-1px}
.nowmsg{margin:12px 0 0;font-size:.9rem;padding:10px 12px;border-radius:12px;background:var(--chip)}
.pager{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:30px 0 10px}
.pager a{display:block;text-decoration:none;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:16px 20px;transition:.2s}
.pager a:hover{border-color:var(--brand);transform:translateY(-2px)}
.pager small{color:var(--muted);display:block}
.pager a:last-child{text-align:right}
.pager b{font-family:'Prompt',sans-serif;font-size:1.15rem}
.related{padding:20px 0 70px}
.related h2{font-size:1.7rem;margin-bottom:20px}

/* TOAST */
.toast{position:fixed;left:50%;bottom:26px;transform:translate(-50%,30px);background:#14282b;color:#fff;padding:12px 22px;border-radius:999px;box-shadow:var(--shadow-lg);opacity:0;pointer-events:none;transition:.3s;z-index:90;font-size:.95rem}
.toast.show{opacity:1;transform:translate(-50%,0)}

.fade{animation:rise .6s both}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}