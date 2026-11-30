/* ================== ข้อมูลสถานที่ ================== */
const CATS = {nature:'ธรรมชาติ', sea:'ทะเล', mountain:'ภูเขา', culture:'วัฒนธรรม', city:'เมือง'};
const MONTHS = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];

const places = [
{
  id:'chiangmai', name:'เชียงใหม่', en:'Chiang Mai', region:'ภาคเหนือ', cats:['mountain','culture','city'],
  tag:'เมืองเก่าท่ามกลางขุนเขา วัฒนธรรมล้านนาและคาเฟ่น่ารัก',
  desc:'เชียงใหม่ผสมผสานวัฒนธรรมล้านนา วัดเก่าแก่ ร้านกาแฟสไตล์โฮมเมด และธรรมชาติบนดอยสูงไว้ในที่เดียว เหมาะทั้งสายคาเฟ่ สายวัด และสายเดินป่า อากาศเย็นสบายที่สุดช่วงปลายปีถึงต้นปี',
  type:'mountain', sky:['#7fb6c9','#f7d9a8'], sun:'#fff1c9', sx:610, sy:150, pal:['#6a8fa3','#3f6f7a','#1f4a4f'], chedi:true,
  best:[11,12,1,2], season:'พ.ย. – ก.พ.', budget:2, cost:'1,000 – 2,500 บาท/วัน', time:'3 – 4 วัน',
  hl:[
    ['ดอยสุเทพและพระธาตุดอยสุเทพ','ขึ้นบันไดนาคหรือนั่งรถรางไปไหว้พระธาตุ พร้อมชมวิวเมืองเชียงใหม่จากมุมสูง'],
    ['เมืองเก่าเชียงใหม่','ปั่นจักรยานเที่ยววัดเก่า เช่น วัดพระสิงห์ วัดเจดีย์หลวง และวัดเชียงมั่น'],
    ['ดอยอินทนนท์','ยอดเขาที่สูงที่สุดในประเทศไทย อากาศเย็น มีเส้นทางศึกษาธรรมชาติและน้ำตก'],
    ['ถนนคนเดินวันอาทิตย์','ตลาดงานคราฟต์และอาหารเหนือย่านถนนราชดำเนิน'],
    ['ย่านนิมมานเหมินท์','คาเฟ่ ร้านอาหาร และแกลเลอรีเก๋ ๆ เดินเล่นได้ทั้งวัน']
  ],
  days:[
    {t:'วันที่ 1 · เมืองเก่าและวัด', i:[['เช้า','ปั่นจักรยานรอบคูเมือง แวะวัดพระสิงห์และวัดเจดีย์หลวง'],['บ่าย','ชิมข้าวซอยและนั่งพักตามคาเฟ่ในเมืองเก่า'],['เย็น','เดินถนนคนเดิน (หากตรงกับวันอาทิตย์) ซื้อของฝากและอาหารเหนือ']]},
    {t:'วันที่ 2 · ดอยสุเทพและนิมมาน', i:[['เช้า','ไหว้พระธาตุดอยสุเทพและชมวิวเมือง'],['บ่าย','เดินเล่นย่านนิมมานเหมินท์ คาเฟ่และร้านงานดีไซน์'],['เย็น','ดินเนอร์อาหารเหนือหรือขันโตกพร้อมชมการแสดง']]},
    {t:'วันที่ 3 · ธรรมชาติบนดอย', i:[['เช้า','ออกแต่เช้าไปดอยอินทนนท์ ชมวิวและเดินเส้นทางธรรมชาติ'],['บ่าย','แวะน้ำตกระหว่างทางกลับ'],['เย็น','กลับเข้าเมืองและซื้อของฝากก่อนเดินทางต่อ']]}
  ],
  travel:['เครื่องบิน: ราว 1 ชม. 15 นาทีจากกรุงเทพฯ มีหลายสายการบินให้เลือก','รถไฟ/รถทัวร์: ราว 10 – 13 ชม. เหมาะกับคนที่ชอบนั่งรถไฟนอน','ในเมือง: รถแดง รถสองแถว แท็กซี่แอปฯ หรือเช่าจักรยาน/มอเตอร์ไซค์'],
  tips:['ช่วง ก.พ. – เม.ย. อาจมีหมอกควันและฝุ่น PM2.5 ควรเช็กค่าฝุ่นก่อนเดินทาง','ช่วงลอยกระทง/ยี่เป็งและสงกรานต์คนเยอะ ที่พักเต็มเร็ว ควรจองล่วงหน้า','ขึ้นดอยอากาศเย็น พกเสื้อกันหนาวบาง ๆ ติดไปด้วย']
},
{
  id:'nan', name:'น่าน', en:'Nan', region:'ภาคเหนือ', cats:['mountain','culture','nature'],
  tag:'เมืองสงบใต้ทะเลหมอก วัดงาม ธรรมชาติและวิถีชีวิตท้องถิ่น',
  desc:'น่านเป็นเมืองเล็กสงบ มีวัดศิลปะงดงาม วิถีชีวิตชนเผ่า และเส้นทางขับรถผ่านภูเขาสลับซับซ้อน เหมาะกับคนที่อยากพักช้า ๆ ห่างจากความวุ่นวาย',
  type:'mountain', sky:['#f08a6a','#fde3c1'], sun:'#fff4d6', sx:200, sy:170, pal:['#a79bc4','#7a6ba3','#463e73'],
  best:[10,11,12,1,2], season:'ต.ค. – ก.พ.', budget:1, cost:'900 – 2,000 บาท/วัน', time:'3 – 4 วัน',
  hl:[
    ['วัดภูมินทร์','วัดที่มีจิตรกรรมฝาผนังชื่อดัง "ปู่ม่านย่าม่าน" ในอุโบสถทรงจตุรมุข'],
    ['ดอยเสมอดาว','จุดชมทะเลหมอกและพระอาทิตย์ขึ้นยอดนิยมในอุทยานแห่งชาติศรีน่าน'],
    ['บ่อเกลือ','หมู่บ้านบนดอยที่ยังทำเกลือสินเธาว์จากน้ำใต้ดินแบบดั้งเดิม'],
    ['วัดพระธาตุแช่แห้ง','วัดสำคัญคู่เมืองน่าน ตั้งบนเนินสูงมองเห็นวิวเมือง'],
    ['อำเภอปัวและดอยภูคา','ทุ่งนา ภูเขา และเส้นทางขับรถเที่ยวช้า ๆ ชมวิวสวย']
  ],
  days:[
    {t:'วันที่ 1 · ในเมืองน่าน', i:[['เช้า','ชมจิตรกรรมที่วัดภูมินทร์ และเดินเที่ยวพิพิธภัณฑ์สถานแห่งชาติน่าน'],['บ่าย','ไหว้พระธาตุแช่แห้งและชมวิวเมือง'],['เย็น','ชิมอาหารเหนือและเดินเล่นย่านวัดภูมินทร์']]},
    {t:'วันที่ 2 · ขึ้นดอยชมทะเลหมอก', i:[['เช้ามืด','ขึ้นดอยเสมอดาวชมพระอาทิตย์ขึ้นและทะเลหมอก'],['บ่าย','พักผ่อนที่ที่พักหรือคาเฟ่ริมทุ่ง'],['เย็น','ขับเลียบเส้นทางชมวิวและถ่ายภาพพระอาทิตย์ตก']]},
    {t:'วันที่ 3 · บ่อเกลือและปัว', i:[['เช้า','ขับขึ้นบ่อเกลือ ชมวิธีทำเกลือโบราณ'],['บ่าย','เที่ยวอำเภอปัว ชมทุ่งนาและชุมชน'],['เย็น','ซื้อของฝากและเดินทางกลับ']]}
  ],
  travel:['เครื่องบิน: ราว 1 ชม. 20 นาทีจากกรุงเทพฯ ลงที่ท่าอากาศยานน่านนคร','รถทัวร์: ราว 10 – 11 ชม. มีรถปรับอากาศหลายเที่ยวต่อวัน','แนะนำเช่ารถหรือรถจักรยานยนต์เพื่อเที่ยวนอกเมือง เพราะระยะทางค่อนข้างไกล'],
  tips:['เส้นทางขึ้นดอยโค้งเยอะ ขับช้า ๆ และตรวจสอบสภาพรถก่อนออกเดินทาง','ทะเลหมอกขึ้นกับสภาพอากาศ ควรเผื่อวันไว้อย่างน้อย 2 เช้า','อากาศเช้าเย็นหนาวช่วงปลายปี เตรียมเสื้อกันหนาว']
},
{
  id:'sukhothai', name:'สุโขทัย', en:'Sukhothai', region:'ภาคเหนือตอนล่าง', cats:['culture'],
  tag:'ราชธานีแห่งแรกของไทย เมืองเก่ามรดกโลก',
  desc:'อุทยานประวัติศาสตร์สุโขทัยเป็นมรดกโลกขององค์การยูเนสโก เต็มไปด้วยโบราณสถาน เจดีย์ทรงพุ่มข้าวบิณฑ์ และสระน้ำที่สะท้อนเงาวัด เหมาะกับการปั่นจักรยานเที่ยวช้า ๆ',
  type:'temple', sky:['#f6a566','#fde9b8'], sun:'#fff3c4', sx:610, sy:160, pal:['#3b2c2a','#2f3d2a','#6f6b3b'],
  best:[11,12,1,2], season:'พ.ย. – ก.พ.', budget:1, cost:'800 – 1,800 บาท/วัน', time:'2 วัน',
  hl:[
    ['วัดมหาธาตุ','ศูนย์กลางเมืองเก่าสุโขทัย มีเจดีย์ประธานทรงพุ่มข้าวบิณฑ์และพระพุทธรูปรายล้อม'],
    ['วัดศรีชุม','พระอจนะนั่งขนาดใหญ่ภายในมณฑปที่มีผนังสูงตระหง่าน'],
    ['วัดสระศรี','เจดีย์ตั้งอยู่กลางสระน้ำ ถ่ายภาพสวยโดยเฉพาะช่วงเย็น'],
    ['วัดศรีสวาย','ปรางค์สามยอดแบบศิลปะขอมที่เก่าแก่'],
    ['ศรีสัชนาลัย','เมืองโบราณคู่แฝด เป็นส่วนหนึ่งของมรดกโลกเดียวกัน']
  ],
  days:[
    {t:'วันที่ 1 · อุทยานประวัติศาสตร์สุโขทัย', i:[['เช้า','เช่าจักรยานปั่นชมวัดมหาธาตุและวัดศรีสวาย'],['บ่าย','เที่ยววัดศรีชุมและวัดสระศรี'],['เย็น','ชมพระอาทิตย์ตกริมสระน้ำ แล้วกินก๋วยเตี๋ยวสุโขทัย']]},
    {t:'วันที่ 2 · ศรีสัชนาลัย', i:[['เช้า','เดินทางไปอุทยานประวัติศาสตร์ศรีสัชนาลัย'],['บ่าย','ชมวัดช้างล้อมและวัดเจดีย์เจ็ดแถว'],['เย็น','ซื้อผ้าทอและของฝากท้องถิ่น ก่อนเดินทางกลับ']]}
  ],
  travel:['เครื่องบิน: ราว 1 ชม. จากกรุงเทพฯ มีเที่ยวบินตามช่วงเวลา','รถยนต์: ราว 5 – 6 ชม. จากกรุงเทพฯ','ในอุทยาน: เช่าจักรยานหรือรถรางชมโบราณสถาน'],
  tips:['แดดแรงช่วงกลางวัน เตรียมหมวก ครีมกันแดด และน้ำดื่ม','เทศกาลลอยกระทงเผาเทียนเล่นไฟช่วงพฤศจิกายนคนเยอะ ควรจองที่พักล่วงหน้า','แต่งกายสุภาพเมื่อเข้าชมวัดและโบราณสถานที่ยังใช้ประกอบพิธี']
},
{
  id:'bangkok', name:'กรุงเทพฯ', en:'Bangkok', region:'ภาคกลาง', cats:['city','culture'],
  tag:'มหานครที่มีทั้งวัดวัง อาหารริมทาง และแสงสีไม่เคยหลับ',
  desc:'กรุงเทพฯ รวมวัดวังเก่าแก่ ตลาดน้ำ ห้างสรรพสินค้า และอาหารริมทางระดับโลกไว้ในเมืองเดียว เดินทางสะดวกด้วยรถไฟฟ้าและเรือ เหมาะเป็นจุดเริ่มต้นหรือปลายทางของทุกทริป',
  type:'city', sky:['#2b3a67','#f0a875'], sun:'#ffd79a', sx:170, sy:200, pal:['#1c2340','#10162e','#e9c46a'],
  best:[11,12,1,2], season:'พ.ย. – ก.พ.', budget:2, cost:'1,200 – 3,000 บาท/วัน', time:'3 วัน',
  hl:[
    ['พระบรมมหาราชวังและวัดพระแก้ว','สถาปัตยกรรมไทยวิจิตร พระแก้วมรกตและจิตรกรรมรามเกียรติ์'],
    ['วัดโพธิ์','พระพุทธไสยาสน์องค์ใหญ่ และแหล่งกำเนิดการนวดแผนไทย'],
    ['วัดอรุณราชวราราม','พระปรางค์ริมแม่น้ำเจ้าพระยา สวยที่สุดช่วงพระอาทิตย์ตก'],
    ['เยาวราช','ถนนสตรีทฟู้ดยามค่ำคืน ทั้งอาหารจีน ขนมหวาน และของว่าง'],
    ['ตลาดนัดจตุจักร','ตลาดใหญ่เปิดสุดสัปดาห์ ทั้งเสื้อผ้า ของแต่งบ้าน และต้นไม้']
  ],
  days:[
    {t:'วันที่ 1 · กรุงเทพฯ เมืองเก่า', i:[['เช้า','เข้าชมพระบรมมหาราชวังและวัดพระแก้ว'],['บ่าย','ไหว้พระที่วัดโพธิ์ แล้วนั่งเรือข้ามฟากไปวัดอรุณ'],['เย็น','ชมพระอาทิตย์ตกที่วัดอรุณ และกินข้าวริมแม่น้ำ']]},
    {t:'วันที่ 2 · ช้อปปิ้งและสตรีทฟู้ด', i:[['เช้า','เดินเล่นตลาดนัดจตุจักร (เสาร์ – อาทิตย์)'],['บ่าย','พักเย็นสบายในห้างหรือพิพิธภัณฑ์'],['เย็น','ลุยสตรีทฟู้ดที่เยาวราช']]},
    {t:'วันที่ 3 · ล่องเรือและริมน้ำ', i:[['เช้า','ล่องเรือแม่น้ำเจ้าพระยาหรือเที่ยวคลอง'],['บ่าย','ไอคอนสยามหรือคาเฟ่ริมน้ำ'],['เย็น','ชมวิวเมืองจากสกายบาร์หรือจุดชมวิวบนอาคารสูง']]}
  ],
  travel:['เครื่องบิน: ท่าอากาศยานสุวรรณภูมิและดอนเมือง เชื่อมต่อทั่วโลก','ในเมือง: รถไฟฟ้า BTS/MRT สะดวกที่สุด เสริมด้วยเรือด่วนเจ้าพระยาและแท็กซี่แอปฯ','เลี่ยงช่วงชั่วโมงเร่งด่วน 07:00 – 09:30 และ 16:30 – 19:30'],
  tips:['เข้าวัดต้องแต่งกายสุภาพ ปิดไหล่และเข่า','ระวังคนชวนไปเที่ยวในราคาถูกผิดปกติบริเวณวัดและวังที่อาจเป็นการหลอกลวง','ตลาดจตุจักรเปิดเฉพาะสุดสัปดาห์เป็นหลัก ควรตรวจสอบเวลาก่อนไป']
},
{
  id:'khaoyai', name:'เขาใหญ่', en:'Khao Yai', region:'ภาคตะวันออกเฉียงเหนือ', cats:['nature','mountain'],
  tag:'ป่ามรดกโลกใกล้กรุงเทพฯ สัตว์ป่า น้ำตก และไร่องุ่น',
  desc:'อุทยานแห่งชาติเขาใหญ่เป็นผืนป่าสมบูรณ์ที่ขึ้นทะเบียนมรดกโลกร่วมกับป่าดงพญาเย็น มีน้ำตก จุดชมวิว และโอกาสพบสัตว์ป่า เดินทางจากกรุงเทพฯ ไม่ไกล เหมาะกับทริปสั้น ๆ สุดสัปดาห์',
  type:'forest', sky:['#a8d8c4','#f0f4d4'], sun:'#fffbe0', sx:210, sy:140, pal:['#6fae8f','#3f8a6a','#1f5a45'],
  best:[11,12,1,2], season:'พ.ย. – ก.พ.', budget:2, cost:'1,500 – 3,500 บาท/วัน', time:'2 วัน 1 คืน',
  hl:[
    ['อุทยานแห่งชาติเขาใหญ่','เส้นทางเดินป่า จุดดูนก และจุดชมสัตว์ป่าอย่างช้างและกวาง'],
    ['น้ำตกเหวสุวัต','น้ำตกขนาดใหญ่ที่เดินลงไปชมได้ใกล้ ๆ'],
    ['จุดชมวิวเขาเขียว','จุดชมทิวเขาและพระอาทิตย์ตกดินที่ได้บรรยากาศ'],
    ['ไร่องุ่นและไวน์ปากช่อง','ชมไร่ ชิมไวน์ และถ่ายรูปในบรรยากาศยุโรป'],
    ['ฟาร์มและคาเฟ่','ฟาร์มสัตว์ ร้านอาหารและคาเฟ่รายทางที่เหมาะกับครอบครัว']
  ],
  days:[
    {t:'วันที่ 1 · เข้าป่าและน้ำตก', i:[['เช้า','เดินทางถึงปากช่อง เข้าอุทยานและเดินเส้นทางธรรมชาติ'],['บ่าย','ชมน้ำตกเหวสุวัตและจุดชมสัตว์ป่า'],['เย็น','ชมพระอาทิตย์ตกที่จุดชมวิวเขาเขียว']]},
    {t:'วันที่ 2 · ไร่และคาเฟ่', i:[['เช้า','จิบกาแฟเช้าบนเขาและเดินเล่นคาเฟ่'],['บ่าย','เที่ยวไร่องุ่นและชิมไวน์'],['เย็น','ซื้อของฝากแล้วเดินทางกลับกรุงเทพฯ']]}
  ],
  travel:['รถยนต์: ราว 2.5 – 3 ชม. จากกรุงเทพฯ','รถตู้/รถทัวร์: ไปลงที่ปากช่อง แล้วเช่ารถหรือใช้บริการรถรับส่งต่อ','ในอุทยาน: ควรมีรถส่วนตัวหรือรถเช่า เพราะจุดท่องเที่ยวอยู่ห่างกัน'],
  tips:['ห้ามให้อาหารสัตว์ป่าและควรรักษาระยะห่างอย่างปลอดภัย','ช่วงฤดูฝนมีทากและทางลื่น พกรองเท้าเดินป่าและยากันแมลง','ช่วงวันหยุดยาวควรจองที่พักและลานกางเต็นท์ล่วงหน้า']
},
{
  id:'kanchanaburi', name:'กาญจนบุรี', en:'Kanchanaburi', region:'ภาคตะวันตก', cats:['nature','culture'],
  tag:'สายน้ำ ประวัติศาสตร์ ทางรถไฟสายมรณะ และน้ำตกเอราวัณ',
  desc:'กาญจนบุรีเที่ยวได้ทั้งแนวประวัติศาสตร์และธรรมชาติ ตั้งแต่สะพานข้ามแม่น้ำแคว ทางรถไฟสายมรณะ น้ำตกเอราวัณ ไปจนถึงสังขละบุรีที่เงียบสงบริมน้ำ',
  type:'river', sky:['#9ccbe0','#fbe3b8'], sun:'#fff3c9', sx:640, sy:140, pal:['#7fa58f','#4f7f68','#3d7ea6'],
  best:[11,12,1,2], season:'พ.ย. – ก.พ.', budget:1, cost:'1,000 – 2,500 บาท/วัน', time:'2 – 3 วัน',
  hl:[
    ['สะพานข้ามแม่น้ำแคว','สะพานเหล็กสัญลักษณ์ของเมือง เดินข้ามได้และมีพิพิธภัณฑ์ใกล้เคียง'],
    ['ทางรถไฟสายมรณะ ช่วงถ้ำกระแซ','นั่งรถไฟริมหน้าผาเลียบแม่น้ำแควน้อย'],
    ['อุทยานแห่งชาติเอราวัณ','น้ำตก 7 ชั้นน้ำสีเขียวมรกต เดินขึ้นชมได้ทีละชั้น'],
    ['สังขละบุรีและสะพานมอญ','สะพานไม้ยาวข้ามแม่น้ำและวิถีชีวิตชุมชนมอญริมเขื่อน'],
    ['สุสานสัมพันธมิตรดอนรัก','สถานที่รำลึกประวัติศาสตร์สงครามโลกครั้งที่ 2']
  ],
  days:[
    {t:'วันที่ 1 · ประวัติศาสตร์เมืองกาญ', i:[['เช้า','เที่ยวสุสานดอนรักและพิพิธภัณฑ์ทางรถไฟสายไทย–พม่า'],['บ่าย','เดินข้ามสะพานข้ามแม่น้ำแคว'],['เย็น','กินข้าวริมแม่น้ำแคว ชมแสงพระอาทิตย์ตก']]},
    {t:'วันที่ 2 · เอราวัณและรถไฟ', i:[['เช้า','ไปน้ำตกเอราวัณให้เช้า เดินขึ้นชมทีละชั้น'],['บ่าย','นั่งรถไฟช่วงถ้ำกระแซริมหน้าผา'],['เย็น','พักผ่อนที่ที่พักริมน้ำหรือล่องแพ']]},
    {t:'วันที่ 3 · สังขละบุรี (เลือกเพิ่ม)', i:[['เช้า','เดินทางไปสังขละบุรี'],['บ่าย','เดินสะพานมอญและเที่ยวชุมชน'],['เย็น','ชมพระอาทิตย์ตกริมน้ำ ก่อนเดินทางกลับในวันถัดไป']]}
  ],
  travel:['รถยนต์: ราว 2 – 2.5 ชม. จากกรุงเทพฯ','รถไฟ: มีขบวนจากสถานีธนบุรีถึงกาญจนบุรี ตามวันและเวลาที่กำหนด','สังขละบุรีอยู่ไกลจากตัวเมืองราว 3.5 – 4 ชม. ควรค้างคืน'],
  tips:['น้ำตกเอราวัณคนเยอะในวันหยุด ควรไปเช้า','พกชุดว่ายน้ำและรองเท้าที่เหมาะกับพื้นลื่น','ตรวจสอบเวลารถไฟและเวลาเปิด-ปิดจุดท่องเที่ยวล่วงหน้า']
},
{
  id:'phuket', name:'ภูเก็ต', en:'Phuket', region:'ภาคใต้ ฝั่งอันดามัน', cats:['sea','city'],
  tag:'เกาะใหญ่แห่งอันดามัน ชายหาดสวย เมืองเก่าสไตล์ชิโน-โปรตุกีส',
  desc:'ภูเก็ตมีทั้งหาดทรายสวย ทะเลใส เมืองเก่าสไตล์ชิโน-โปรตุกีส และกิจกรรมครบทุกแบบ ทั้งดำน้ำ เที่ยวเกาะ และชมพระอาทิตย์ตก เหมาะกับทั้งครอบครัวและคู่รัก',
  type:'sea', sky:['#ff9e6b','#ffe0a8'], sun:'#fff0c4', sx:400, sy:250, pal:['#2a86a8','#0d4a6b','#3b5a62'], palm:true,
  best:[11,12,1,2,3,4], season:'พ.ย. – เม.ย.', budget:3, cost:'1,800 – 4,500 บาท/วัน', time:'4 – 5 วัน',
  hl:[
    ['หาดป่าตอง','หาดคึกคักที่สุดของภูเก็ต มีร้านอาหาร กิจกรรมทางน้ำ และชีวิตกลางคืน'],
    ['หาดกะตะและกะรน','หาดทรายสวย บรรยากาศสบายกว่าป่าตอง เหมาะกับครอบครัว'],
    ['แหลมพรหมเทพ','จุดชมพระอาทิตย์ตกยอดนิยมทางใต้ของเกาะ'],
    ['ย่านเมืองเก่าภูเก็ต','ตึกสไตล์ชิโน-โปรตุกีส คาเฟ่ และถนนคนเดินวันอาทิตย์'],
    ['พระใหญ่ภูเก็ต','พระพุทธรูปบนเขานาคเกิด ชมวิวได้รอบเกาะ']
  ],
  days:[
    {t:'วันที่ 1 · เมืองเก่าภูเก็ต', i:[['เช้า','เดินเที่ยวย่านเมืองเก่า ถ่ายรูปตึกสีสัน'],['บ่าย','กินติ่มซำและหมี่ฮกเกี้ยน แวะคาเฟ่'],['เย็น','เดินถนนคนเดิน (หากตรงวันอาทิตย์)']]},
    {t:'วันที่ 2 · ชายหาดฝั่งตะวันตก', i:[['เช้า','เล่นน้ำที่หาดกะตะและกะรน'],['บ่าย','พักผ่อนริมหาดหรือสปา'],['เย็น','ชมพระอาทิตย์ตกที่แหลมพรหมเทพ']]},
    {t:'วันที่ 3 · เที่ยวเกาะ', i:[['เช้า','ขึ้นเรือไปเกาะใกล้เคียง เช่น เกาะเฮ หรือเกาะพีพีแบบวันเดย์ทริป'],['บ่าย','ดำน้ำตื้นและเล่นน้ำ'],['เย็น','กลับถึงภูเก็ตและหาอาหารทะเลสด ๆ']]}
  ],
  travel:['เครื่องบิน: ราว 1 ชม. 20 นาทีจากกรุงเทพฯ ลงที่ท่าอากาศยานภูเก็ต','รถยนต์/รถทัวร์: ราว 12 – 14 ชม. จากกรุงเทพฯ','ในเกาะ: แท็กซี่แอปฯ รถรับจ้าง หรือเช่ารถ (ระมัดระวังการเช่ามอเตอร์ไซค์)'],
  tips:['ช่วง พ.ค. – ต.ค. คลื่นลมแรง ให้ดูธงเตือนและห้ามลงเล่นน้ำเมื่อธงแดง','ระวังกระแสน้ำย้อนกลับ (rip current) เวลาเล่นน้ำทะเล','ช่วงปีใหม่และหน้าหนาวที่พักราคาสูงและเต็มเร็ว']
},
{
  id:'krabi', name:'กระบี่', en:'Krabi', region:'ภาคใต้ ฝั่งอันดามัน', cats:['sea','nature'],
  tag:'หน้าผาหินปูน ทะเลสีฟ้า และหาดสวยที่ต้องไปเรือ',
  desc:'กระบี่มีภูเขาหินปูนตระหง่านเหนือทะเล น้ำใสสะอาด หาดทรายสวย และกิจกรรมมากมายทั้งปีนผา พายเรือคายัค ดำน้ำ และทัวร์เกาะ เหมาะกับคนรักธรรมชาติและทะเล',
  type:'sea', sky:['#8fd3e8','#fff1cf'], sun:'#fffbe0', sx:340, sy:130, pal:['#35b6c4','#0f7a8c','#4a5a50'], karst:true,
  best:[11,12,1,2,3,4], season:'พ.ย. – เม.ย.', budget:2, cost:'1,500 – 4,000 บาท/วัน', time:'3 – 4 วัน',
  hl:[
    ['อ่าวไร่เลย์และหาดพระนาง','หาดสวยท่ามกลางหน้าผาหินปูน เข้าถึงได้ทางเรือเท่านั้น'],
    ['เกาะพีพี','ทัวร์เรือชมน้ำทะเลใสและจุดดำน้ำตื้นยอดนิยม'],
    ['ทะเลแหวก','แนวทรายที่ปรากฏเชื่อมเกาะทับ เกาะไก่ และเกาะหม้อ ตอนน้ำลง ควรเช็กเวลาน้ำขึ้นน้ำลง'],
    ['สระมรกตและน้ำตกร้อนคลองท่อม','สระน้ำสีเขียวมรกตในป่า เล่นน้ำได้'],
    ['วัดถ้ำเสือ','เดินขึ้นบันไดราว 1,200 ขั้นไปชมวิวพาโนรามาจากยอดเขา']
  ],
  days:[
    {t:'วันที่ 1 · อ่าวนางและไร่เลย์', i:[['เช้า','เข้าพักที่อ่าวนาง แล้วนั่งเรือหางยาวไปไร่เลย์'],['บ่าย','เล่นน้ำที่หาดพระนางและเดินชมถ้ำพระนาง'],['เย็น','กลับอ่าวนางและเดินตลาดกลางคืน']]},
    {t:'วันที่ 2 · ทัวร์เกาะ', i:[['เช้า','ขึ้นเรือไปเกาะพีพีหรือทัวร์ 4 เกาะ'],['บ่าย','ดำน้ำตื้นและแวะเกาะ'],['เย็น','กลับถึงฝั่งและหาอาหารทะเลสด']]},
    {t:'วันที่ 3 · ธรรมชาติในผืนป่า', i:[['เช้า','เดินขึ้นวัดถ้ำเสือแต่เช้า'],['บ่าย','แช่น้ำที่สระมรกตและน้ำตกร้อนคลองท่อม'],['เย็น','ซื้อของฝากและเดินทางกลับ']]}
  ],
  travel:['เครื่องบิน: ราว 1 ชม. 30 นาทีจากกรุงเทพฯ ลงที่ท่าอากาศยานกระบี่','รถทัวร์: ราว 12 – 14 ชม. จากกรุงเทพฯ','ในพื้นที่: เรือหางยาวสำหรับไร่เลย์ รถสองแถวและแท็กซี่ไปอ่าวนางและตัวเมือง'],
  tips:['เวลาน้ำขึ้นน้ำลงมีผลกับทะเลแหวกและการเดินเรือ ควรเช็กก่อนออกทัวร์','ฤดูมรสุม (พ.ค. – ต.ค.) บางเส้นทางเรืออาจปิดหรือคลื่นแรง','ทาครีมกันแดดชนิดที่เป็นมิตรกับแนวปะการัง และเก็บขยะกลับทุกครั้ง']
}
];
const byId = Object.fromEntries(places.map(p => [p.id, p]));

/* ================== ภาพประกอบ SVG ================== */
let uid = 0;
function rnd(seed){ let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

const clouds = () => `<g fill="#fff" opacity=".5"><ellipse cx="130" cy="90" rx="70" ry="16"/><ellipse cx="175" cy="78" rx="46" ry="14"/><ellipse cx="470" cy="60" rx="80" ry="15"/><ellipse cx="520" cy="48" rx="44" ry="12"/><ellipse cx="720" cy="110" rx="60" ry="13"/></g>`;
const sunEl = p => `<circle cx="${p.sx}" cy="${p.sy}" r="115" fill="${p.sun}" opacity=".22"/><circle cx="${p.sx}" cy="${p.sy}" r="62" fill="${p.sun}"/>`;

const scenes = {
  mountain(p){
    const [c1,c2,c3] = p.pal;
    const stupa = p.chedi ? `<g transform="translate(330,274)"><path d="M-15 0 L15 0 L11 -14 L-11 -14Z" fill="#f5c04a"/><path d="M-9 -14 Q-9 -34 0 -52 Q9 -34 9 -14Z" fill="#f7d56e"/><rect x="-1.5" y="-64" width="3" height="14" fill="#f5c04a"/></g>` : '';
    return `<path d="M0 330 L90 250 L170 300 L280 200 L390 290 L480 230 L600 310 L700 240 L800 300 L800 500 L0 500Z" fill="${c1}"/>
<ellipse cx="220" cy="332" rx="300" ry="26" fill="#fff" opacity=".28"/>
<path d="M0 380 L110 300 L220 360 L330 272 L450 370 L560 300 L680 380 L800 320 L800 500 L0 500Z" fill="${c2}"/>
${stupa}
<ellipse cx="570" cy="388" rx="330" ry="24" fill="#fff" opacity=".26"/>
<path d="M0 440 L140 370 L260 430 L400 350 L540 440 L660 380 L800 430 L800 500 L0 500Z" fill="${c3}"/>
<path d="M0 470 Q200 440 400 468 T800 455 L800 500 L0 500Z" fill="#000" opacity=".18"/>`;
  },
  temple(p){
    const [c,g,t] = p.pal;
    const ch = (x,y,s,f) => `<g transform="translate(${x},${y}) scale(${s})" fill="${f}"><rect x="-90" y="-20" width="180" height="20"/><rect x="-70" y="-42" width="140" height="22"/><rect x="-50" y="-64" width="100" height="22"/><path d="M-30 -64 C-30 -120 -12 -150 0 -235 C12 -150 30 -120 30 -64Z"/><rect x="-1.5" y="-262" width="3" height="30"/></g>`;
    const all = f => ch(400,400,1.25,f) + ch(165,400,.68,f) + ch(645,400,.78,f);
    const trees = [...Array(16)].map((_,i) => `<ellipse cx="${i*55+10}" cy="372" rx="38" ry="${30+(i*7)%18}" fill="${t}"/>`).join('');
    return `<g opacity=".9">${trees}</g>
${all(c)}
<rect y="398" width="800" height="8" fill="${g}"/>
<rect y="404" width="800" height="96" fill="${p.sky[1]}"/>
<g transform="translate(0,808) scale(1,-1)" opacity=".28">${all(c)}</g>
<g stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"><path d="M60 430 q40 -8 80 0 t80 0"/><path d="M420 448 q50 -8 100 0 t100 0"/><path d="M200 470 q45 -8 90 0 t90 0"/><path d="M560 480 q40 -8 80 0 t80 0"/></g>
<path d="M0 490 Q200 470 400 488 T800 480 L800 500 L0 500Z" fill="${g}"/>`;
  },
  city(p){
    const [b1,b2,acc] = p.pal;
    const back = [[0,300,70],[70,255,60],[130,320,80],[210,280,70],[560,290,80],[640,248,70],[710,310,90]];
    const front = [[20,340,60],[90,318,55],[160,352,70],[585,332,70],[660,308,60],[730,340,70]];
    const rect = ([x,y,w],f) => `<rect x="${x}" y="${y}" width="${w}" height="${400-y}" fill="${f}"/>`;
    let wins = '';
    front.forEach(([x,y,w]) => { for (let yy = y+10; yy < 390; yy += 16) for (let xx = x+8; xx < x+w-8; xx += 14) if (((xx*7+yy*3) % 5) < 2) wins += `<rect x="${xx}" y="${yy}" width="6" height="8" fill="#ffd98a" opacity=".8"/>`; });
    const prang = (x,s,f) => `<g transform="translate(${x},400) scale(${s})" fill="${f}"><path d="M-60 0 L-40 -100 L40 -100 L60 0Z"/><path d="M-35 -100 L-22 -170 L22 -170 L35 -100Z"/><path d="M-15 -170 Q0 -285 15 -170Z"/><rect x="-1.5" y="-292" width="3" height="40"/></g>`;
    const pr = f => prang(400,1.1,f) + prang(300,.6,f) + prang(500,.6,f);
    return `${back.map(r => rect(r,b1)).join('')}${front.map(r => rect(r,b2)).join('')}${wins}${pr(acc)}
<rect y="400" width="800" height="100" fill="#0d1530"/>
<g transform="translate(0,800) scale(1,-1)" opacity=".22">${pr(acc)}</g>
<g stroke="${p.sun}" stroke-opacity=".35" stroke-width="3" fill="none"><path d="M40 430 q40 -8 80 0 t80 0"/><path d="M300 450 q50 -8 100 0 t100 0"/><path d="M520 425 q40 -8 80 0 t80 0"/><path d="M120 480 q45 -8 90 0 t90 0"/><path d="M600 478 q40 -8 80 0 t80 0"/></g>`;
  },
  sea(p){
    const [t,b,k] = p.pal;
    let o = `<path d="M0 300 Q60 268 130 300Z" fill="${k}" opacity=".45"/><rect y="300" width="800" height="200" fill="${t}"/><rect y="380" width="800" height="120" fill="${b}" opacity=".55"/>`;
    o += `<g fill="${p.sun}" opacity=".55"><rect x="${p.sx-30}" y="306" width="60" height="4" rx="2"/><rect x="${p.sx-52}" y="318" width="104" height="4" rx="2"/><rect x="${p.sx-34}" y="332" width="68" height="4" rx="2"/><rect x="${p.sx-70}" y="346" width="140" height="4" rx="2"/></g>`;
    if (p.karst) o += `<path d="M70 345 Q52 230 95 170 Q125 133 162 175 Q198 240 188 345Z" fill="${k}"/><path d="M95 170 Q125 133 162 175 Q150 160 125 165 Q108 170 95 200Z" fill="#6c8a5f" opacity=".6"/><path d="M570 335 Q548 250 585 205 Q618 178 648 215 Q676 270 662 335Z" fill="${k}"/><path d="M585 205 Q618 178 648 215 Q630 200 610 205 Q596 212 585 232Z" fill="#6c8a5f" opacity=".6"/><path d="M440 322 Q432 280 455 262 Q480 255 492 285 Q498 305 492 322Z" fill="${k}" opacity=".9"/>`;
    o += `<g stroke="#fff" stroke-opacity=".32" stroke-width="3" fill="none" stroke-linecap="round"><path d="M0 410 Q50 398 100 410 T200 410 T300 410 T400 410 T500 410 T600 410 T700 410 T800 410"/><path d="M0 438 Q60 426 120 438 T240 438 T360 438 T480 438 T600 438 T720 438 T840 438"/></g>`;
    o += `<path d="M0 492 Q180 442 380 472 T800 458 L800 500 L0 500Z" fill="#f1d9a8"/><path d="M0 500 L0 485 Q180 450 380 480 T800 468 L800 500Z" fill="#e6c88e"/>`;
    if (p.palm) o += `<path d="M700 482 Q694 410 652 340" stroke="#4a3322" stroke-width="9" fill="none" stroke-linecap="round"/><g stroke="#14472f" stroke-width="10" fill="none" stroke-linecap="round"><path d="M652 340 Q602 300 548 332"/><path d="M652 340 Q622 285 570 282"/><path d="M652 340 Q668 282 722 282"/><path d="M652 340 Q702 300 752 338"/><path d="M652 340 Q640 296 652 256"/></g><circle cx="652" cy="344" r="7" fill="#4a3322"/><circle cx="664" cy="348" r="7" fill="#4a3322"/>`;
    return o;
  },
  forest(p){
    const [h1,h2,h3] = p.pal;
    const r = rnd(7);
    let o = `<path d="M0 320 Q120 240 260 300 T520 270 T800 310 L800 500 L0 500Z" fill="${h1}"/><ellipse cx="260" cy="320" rx="300" ry="22" fill="#fff" opacity=".3"/>`;
    o += `<path d="M0 380 Q150 320 300 370 T600 340 T800 380 L800 500 L0 500Z" fill="${h2}"/>`;
    o += `<path d="M500 345 L525 245 L665 245 L690 345Z" fill="${h3}"/><rect x="574" y="245" width="22" height="125" rx="9" fill="#fff" opacity=".88"/><rect x="580" y="250" width="5" height="115" fill="#cdeee6" opacity=".7"/><ellipse cx="585" cy="372" rx="52" ry="12" fill="#fff" opacity=".55"/>`;
    const tree = (x,y,s,f) => `<path d="M${x} ${y-s*1.7} L${x-s*.55} ${y-s*.6} L${x+s*.55} ${y-s*.6}Z M${x} ${y-s*1.2} L${x-s*.7} ${y-s*.1} L${x+s*.7} ${y-s*.1}Z" fill="${f}"/><rect x="${x-s*.07}" y="${y-s*.12}" width="${s*.14}" height="${s*.2}" fill="#2b2a1e"/>`;
    for (let i = 0; i < 30; i++) o += tree(i*28+r()*14, 415+r()*14, 38+r()*26, h3);
    o += `<path d="M0 450 Q200 425 400 448 T800 440 L800 500 L0 500Z" fill="#14432f"/>`;
    for (let i = 0; i < 16; i++) o += tree(i*54+r()*20, 492+r()*8, 62+r()*34, '#0f3a28');
    return o;
  },
  river(p){
    const [h1,h2,w] = p.pal;
    let o = `<path d="M0 340 Q100 260 220 320 T450 290 T680 320 T800 290 L800 500 L0 500Z" fill="${h1}"/><ellipse cx="300" cy="330" rx="320" ry="20" fill="#fff" opacity=".3"/><path d="M0 372 Q140 330 280 362 T560 350 T800 366 L800 500 L0 500Z" fill="${h2}"/>`;
    o += `<rect y="400" width="800" height="100" fill="${w}"/><rect y="400" width="800" height="100" fill="${p.sky[1]}" opacity=".25"/>`;
    o += `<g stroke="#fff" stroke-opacity=".4" stroke-width="3" fill="none" stroke-linecap="round"><path d="M30 440 q40 -8 80 0 t80 0"/><path d="M380 460 q50 -8 100 0 t100 0"/><path d="M560 430 q40 -8 80 0 t80 0"/><path d="M180 485 q45 -8 90 0 t90 0"/></g>`;
    o += `<rect x="264" y="378" width="12" height="76" fill="#20262b"/><rect x="524" y="378" width="12" height="76" fill="#20262b"/><rect x="40" y="372" width="720" height="8" fill="#2b3036"/>`;
    [[60,270,165],[270,530,400],[530,740,635]].forEach(([x0,x1,cx]) => {
      o += `<path d="M${x0} 372 Q${cx} 262 ${x1} 372" stroke="#2b3036" stroke-width="6" fill="none"/>`;
      for (let t = .14; t < .9; t += .144) { const x = x0 + (x1-x0)*t, y = 372 - 220*t*(1-t); o += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="372" stroke="#2b3036" stroke-width="2.5"/>`; }
    });
    const r = rnd(3);
    for (let i = 0; i < 6; i++) o += `<ellipse cx="${10+i*14}" cy="${352+r()*10}" rx="22" ry="${26+r()*12}" fill="#2f5e48"/><ellipse cx="${790-i*14}" cy="${352+r()*10}" rx="22" ry="${26+r()*12}" fill="#2f5e48"/>`;
    return o;
  },
  hero(p){
    const r = rnd(11);
    let o = `<path d="M0 360 L120 270 L210 320 L340 220 L470 320 L570 260 L700 330 L800 280 L800 500 L0 500Z" fill="#2c6f7d"/><ellipse cx="300" cy="360" rx="340" ry="24" fill="#fff" opacity=".22"/>`;
    o += `<path d="M0 410 L130 330 L250 392 L400 318 L560 400 L700 340 L800 395 L800 500 L0 500Z" fill="#1d5a68"/>`;
    o += `<rect y="410" width="800" height="90" fill="#17a2a6"/><rect y="440" width="800" height="60" fill="#0e7c7b" opacity=".7"/>`;
    o += `<g fill="${p.sun}" opacity=".5"><rect x="${p.sx-34}" y="416" width="68" height="4" rx="2"/><rect x="${p.sx-56}" y="428" width="112" height="4" rx="2"/><rect x="${p.sx-30}" y="441" width="60" height="4" rx="2"/></g>`;
    o += `<g stroke="#fff" stroke-opacity=".3" stroke-width="3" fill="none" stroke-linecap="round"><path d="M0 460 Q50 450 100 460 T200 460 T300 460 T400 460 T500 460 T600 460 T700 460 T800 460"/><path d="M0 485 Q60 475 120 485 T240 485 T360 485 T480 485 T600 485 T720 485 T840 485"/></g>`;
    o += `<path d="M0 498 Q200 470 420 490 T800 482 L800 500 L0 500Z" fill="#f1d9a8"/>`;
    o += `<path d="M722 498 Q716 420 680 352" stroke="#102a2c" stroke-width="9" fill="none" stroke-linecap="round"/><g stroke="#102a2c" stroke-width="10" fill="none" stroke-linecap="round"><path d="M680 352 Q632 312 580 342"/><path d="M680 352 Q650 296 600 292"/><path d="M680 352 Q696 294 750 294"/><path d="M680 352 Q728 312 780 346"/></g>`;
    for (let i = 0; i < 5; i++) { const x = 380+r()*200, y = 110+r()*80; o += `<path d="M${x} ${y} q8 -9 16 0 q8 -9 16 0" stroke="#fff" stroke-width="2.2" fill="none" opacity=".85"/>`; }
    return o;
  }
};

function art(p){
  const id = 'a' + (++uid);
  return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="ภาพประกอบ ${p.name}" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky[0]}"/><stop offset="1" stop-color="${p.sky[1]}"/></linearGradient></defs><rect width="800" height="500" fill="url(#${id})"/>${sunEl(p)}${clouds()}${scenes[p.type](p)}</svg>`;
}

/* ================== สถานะและตัวช่วย ================== */
const $ = s => document.querySelector(s);
const state = {cat:'all', month:0, q:'', onlyFav:false, view:'home', savedY:0, cameFromHome:false, pendingGo:null};
let favs = new Set();
try { favs = new Set(JSON.parse(localStorage.getItem('thai-travel-favs') || '[]').filter(id => byId[id])); } catch(e) {}
const saveFavs = () => { try { localStorage.setItem('thai-travel-favs', JSON.stringify([...favs])); } catch(e) {} };
const baht = n => '฿'.repeat(n);
const toast = (msg) => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200); };

function toggleFav(id){
  if (favs.has(id)) { favs.delete(id); toast('นำออกจากรายการที่บันทึกแล้ว'); }
  else { favs.add(id); toast('บันทึกไว้แล้ว ♥'); }
  saveFavs(); syncFavUI();
  if (state.onlyFav) renderGrid();
}
function syncFavUI(){
  $('#favCount').textContent = favs.size;
  document.querySelectorAll('[data-fav]').forEach(b => {
    const on = favs.has(b.dataset.fav);
    b.setAttribute('aria-pressed', on);
    if (b.classList.contains('fav')) { b.textContent = on ? '♥' : '♡'; b.setAttribute('aria-label', (on ? 'เอาออกจากที่บันทึก: ' : 'บันทึก: ') + byId[b.dataset.fav].name); }
    else b.textContent = on ? '♥ บันทึกแล้ว' : '♡ บันทึกไว้';
  });
}

/* ================== หน้าแรก ================== */
function buildHome(){
  $('#heroArt').innerHTML = art({name:'ชายหาดและภูเขา', type:'hero', sky:['#18506a','#f6c28b'], sun:'#fff0c4', sx:420, sy:300});
  const chips = [['all','ทั้งหมด'], ...Object.entries(CATS)];
  $('#chips').innerHTML = chips.map(([k,v]) => `<button class="chip" type="button" data-cat="${k}" aria-pressed="${k===state.cat}">${v}</button>`).join('') +
    `<button class="chip" type="button" id="favChip" aria-pressed="false">♥ ที่บันทึกไว้</button>`;
  $('#month').innerHTML = `<option value="0">ทุกเดือน</option>` + MONTHS.map((m,i) => `<option value="${i+1}">เดือน${['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'][i]}</option>`).join('');
  renderGrid();
}
function filtered(){
  const q = state.q.trim().toLowerCase();
  return places.filter(p =>
    (state.cat === 'all' || p.cats.includes(state.cat)) &&
    (!state.month || p.best.includes(state.month)) &&
    (!state.onlyFav || favs.has(p.id)) &&
    (!q || (p.name + p.en + p.region + p.tag + p.desc + p.cats.map(c => CATS[c]).join(' ') + p.hl.map(h => h[0]).join(' ')).toLowerCase().includes(q))
  );
}
function card(p, i){
  return `<article class="card" style="animation-delay:${Math.min(i,8)*60}ms">
    <a class="card-link" href="#/place/${p.id}" aria-label="ดูรายละเอียด ${p.name}">
      <div class="card-art">${art(p)}<span class="badge">${p.region}</span></div>
      <div class="card-body">
        <h3>${p.name}</h3><p class="en">${p.en}</p>
        <p class="tag">${p.tag}</p>
        <div class="meta"><span>🗓 ${p.season}</span><span>${baht(p.budget)}</span><span>${p.cats.map(c => CATS[c]).join(' · ')}</span></div>
        <span class="more">ดูรายละเอียด →</span>
      </div>
    </a>
    <button class="fav" type="button" data-fav="${p.id}" aria-pressed="false"></button>
  </article>`;
}
function renderGrid(){
  const list = filtered();
  const parts = [];
  if (state.cat !== 'all') parts.push(`สไตล์${CATS[state.cat]}`);
  if (state.month) parts.push(`เดือน${MONTHS[state.month-1]}`);
  if (state.onlyFav) parts.push('เฉพาะที่บันทึกไว้');
  $('#count').textContent = `พบ ${list.length} จุดหมาย` + (parts.length ? ` · ${parts.join(' · ')}` : '');
  $('#grid').innerHTML = list.length ? list.map(card).join('') :
    `<div class="empty" style="grid-column:1/-1"><h3>ยังไม่พบสถานที่ที่ตรงกับเงื่อนไข</h3><p>ลองเปลี่ยนสไตล์ เดือน หรือคำค้นหา</p><button class="btn btn-brand" type="button" id="resetBtn">ล้างตัวกรองทั้งหมด</button></div>`;
  $('#favChip').setAttribute('aria-pressed', state.onlyFav);
  document.querySelectorAll('[data-cat]').forEach(c => c.setAttribute('aria-pressed', c.dataset.cat === state.cat));
  syncFavUI();
}
function resetFilters(){
  Object.assign(state, {cat:'all', month:0, q:'', onlyFav:false});
  $('#q').value = ''; $('#heroQ').value = ''; $('#month').value = '0';
  renderGrid();
}

/* ================== หน้ารายละเอียด ================== */
function placeView(p){
  const now = new Date().getMonth() + 1;
  const monthsHTML = MONTHS.map((m,i) => `<div class="m${p.best.includes(i+1) ? ' on' : ''}${i+1 === now ? ' now' : ''}">${m}</div>`).join('');
  const nowMsg = p.best.includes(now)
    ? `เดือนนี้ (${MONTHS[now-1]}) เป็นช่วงที่เหมาะกับการไป${p.name} 🎉`
    : `เดือนนี้ (${MONTHS[now-1]}) ไม่ใช่ช่วงที่เหมาะที่สุด ลองดูช่วง ${p.season}`;
  const idx = places.indexOf(p);
  const prev = places[(idx - 1 + places.length) % places.length];
  const next = places[(idx + 1) % places.length];
  const similar = places.filter(o => o !== p).map(o => ({o, s: o.cats.filter(c => p.cats.includes(c)).length})).sort((a,b) => b.s - a.s).slice(0,3).map(x => x.o);
  const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.name + ' ประเทศไทย');
  return `
  <div class="d-hero">
    <div class="art">${art(p)}</div>
    <div class="d-top"><div class="container"><a class="back" href="#/" id="backBtn">← กลับไปเลือกสถานที่</a></div></div>
    <div class="container d-title fade">
      <span class="region">${p.region}</span>
      <div class="en">${p.en}</div>
      <h1>${p.name}</h1>
      <p>${p.tag}</p>
    </div>
  </div>
  <div class="container">
    <div class="d-wrap">
      <article>
        <div class="actions" style="margin-top:0;margin-bottom:34px">
          <button class="btn btn-line" type="button" data-fav="${p.id}" aria-pressed="false"></button>
          <a class="btn btn-line" href="${mapUrl}" target="_blank" rel="noopener">📍 เปิดแผนที่</a>
          <button class="btn btn-line" type="button" id="copyBtn">🔗 คัดลอกลิงก์</button>
        </div>
        <div class="block"><h2>ภาพรวม</h2><p>${p.desc}</p></div>
        <div class="block"><h2>ไฮไลต์ห้ามพลาด</h2>
          <div class="hl-grid">${p.hl.map((h,i) => `<div class="hl"><b class="num">${i+1}</b><div><h4>${h[0]}</h4><p>${h[1]}</p></div></div>`).join('')}</div>
        </div>
        <div class="block"><h2>แผนเที่ยวแนะนำ ${p.days.length} วัน</h2>
          <div class="tabs" role="tablist" aria-label="เลือกวัน">${p.days.map((d,i) => `<button class="tab" role="tab" type="button" data-day="${i}" aria-selected="${i===0}">วันที่ ${i+1}</button>`).join('')}</div>
          <div class="panel" id="dayPanel" role="tabpanel"></div>
        </div>
        <div class="block"><h2>การเดินทาง</h2><ul class="list">${p.travel.map(t => `<li>${t}</li>`).join('')}</ul></div>
        <div class="block"><h2>เคล็ดลับก่อนไป</h2><ul class="list warn">${p.tips.map(t => `<li>${t}</li>`).join('')}</ul></div>
        <div class="pager">
          <a href="#/place/${prev.id}"><small>← สถานที่ก่อนหน้า</small><b>${prev.name}</b></a>
          <a href="#/place/${next.id}"><small>สถานที่ถัดไป →</small><b>${next.name}</b></a>
        </div>
      </article>
      <aside class="side" aria-label="ข้อมูลสรุป">
        <div class="box"><h3>ข้อมูลโดยสรุป</h3>
          <div class="fact"><span>ภูมิภาค</span><b>${p.region}</b></div>
          <div class="fact"><span>ระยะเวลาแนะนำ</span><b>${p.time}</b></div>
          <div class="fact"><span>ช่วงที่เหมาะ</span><b>${p.season}</b></div>
          <div class="fact"><span>งบโดยประมาณ</span><b>${p.cost}</b></div>
          <div class="fact"><span>ระดับค่าใช้จ่าย</span><b>${baht(p.budget)}</b></div>
          <div class="fact"><span>สไตล์</span><b>${p.cats.map(c => CATS[c]).join(', ')}</b></div>
        </div>
        <div class="box"><h3>ช่วงเวลาที่เหมาะกับการไป</h3>
          <div class="months">${monthsHTML}</div>
          <div class="legend"><span><i style="background:var(--brand)"></i>เหมาะ</span><span><i style="background:var(--chip)"></i>ปกติ</span><span><i style="border:2px solid var(--accent)"></i>เดือนนี้</span></div>
          <p class="nowmsg">${nowMsg}</p>
        </div>
        <p style="margin:0;font-size:.82rem;color:var(--muted)">* งบประมาณเป็นค่าประมาณต่อคนต่อวัน ไม่รวมตั๋วเดินทางไปกลับ</p>
      </aside>
    </div>
  </div>
  <section class="related" style="padding-top:10px"><div class="container"><h2>คุณอาจสนใจ</h2><div class="grid">${similar.map(card).join('')}</div></div></section>`;
}
function showDay(p, i){
  const d = p.days[i];
  $('#dayPanel').innerHTML = `<h3>${d.t}</h3><ul class="tl">${d.i.map(x => `<li><b>${x[0]}</b>${x[1]}</li>`).join('')}</ul>`;
  document.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-selected', +t.dataset.day === i));
}

/* ================== การนำทาง ================== */
function route(){
  const m = location.hash.match(/^#\/place\/([\w-]+)/);
  const p = m && byId[m[1]];
  if (p) {
    if (state.view === 'home') { state.savedY = window.scrollY; state.cameFromHome = true; } else state.cameFromHome = false;
    state.view = 'place';
    $('#home').hidden = true;
    const el = $('#place'); el.hidden = false; el.innerHTML = placeView(p);
    showDay(p, 0); syncFavUI();
    document.title = `${p.name} — เที่ยวไทยไปไหนดี`;
    window.scrollTo({top:0, behavior:'instant'});
  } else {
    const wasPlace = state.view === 'place';
    state.view = 'home';
    $('#place').hidden = true; $('#place').innerHTML = '';
    $('#home').hidden = false;
    document.title = 'เที่ยวไทยไปไหนดี — แนะนำสถานที่ท่องเที่ยวทั่วไทย';
    syncFavUI();
    if (state.pendingGo) { scrollToId(state.pendingGo); state.pendingGo = null; }
    else if (wasPlace) window.scrollTo({top:state.savedY, behavior:'instant'});
  }
}
function scrollToId(id){
  const el = document.getElementById(id);
  if (el) window.scrollTo({top: id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY - 76, behavior:'smooth'});
}
function goHome(target){
  if (state.view === 'home') { scrollToId(target); }
  else { state.pendingGo = target; location.hash = '#/'; }
}
function randomPlace(){
  const p = places[Math.floor(Math.random() * places.length)];
  toast(`สุ่มได้: ${p.name} 🎲`);
  location.hash = '#/place/' + p.id;
}

/* ================== เหตุการณ์ ================== */
document.addEventListener('click', e => {
  const go = e.target.closest('[data-go]');
  if (go) { e.preventDefault(); goHome(go.dataset.go); return; }
  const fav = e.target.closest('[data-fav]');
  if (fav) { e.preventDefault(); toggleFav(fav.dataset.fav); return; }
  const cat = e.target.closest('[data-cat]');
  if (cat) { state.cat = cat.dataset.cat; renderGrid(); return; }
  const day = e.target.closest('[data-day]');
  if (day) { const m = location.hash.match(/^#\/place\/([\w-]+)/); if (m) showDay(byId[m[1]], +day.dataset.day); return; }
  if (e.target.closest('#favChip')) { state.onlyFav = !state.onlyFav; renderGrid(); return; }
  if (e.target.closest('#resetBtn')) { resetFilters(); return; }
  if (e.target.closest('#randomBtn') || e.target.closest('#randomHero')) { randomPlace(); return; }
  if (e.target.closest('#favNav')) { state.onlyFav = true; renderGrid(); if (state.view === 'home') scrollToId('finder'); else { state.pendingGo = 'finder'; location.hash = '#/'; } return; }
  if (e.target.closest('#copyBtn')) {
    const done = () => toast('คัดลอกลิงก์แล้ว');
    try { navigator.clipboard.writeText(location.href).then(done, () => toast('คัดลอกไม่สำเร็จ ลองคัดลอกจากแถบที่อยู่')); }
    catch(err) { toast('คัดลอกไม่สำเร็จ ลองคัดลอกจากแถบที่อยู่'); }
    return;
  }
  const back = e.target.closest('#backBtn');
  if (back) { e.preventDefault(); if (state.cameFromHome && history.length > 1) history.back(); else location.hash = '#/'; }
});
$('#q').addEventListener('input', e => { state.q = e.target.value; renderGrid(); });
$('#month').addEventListener('change', e => { state.month = +e.target.value; renderGrid(); });
$('#heroSearch').addEventListener('submit', e => {
  e.preventDefault();
  state.q = $('#heroQ').value; $('#q').value = state.q; renderGrid(); scrollToId('finder');
});
window.addEventListener('hashchange', route);

buildHome();
route();