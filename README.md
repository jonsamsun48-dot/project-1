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