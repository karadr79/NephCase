var f="Prof. Dr. Ekrem Kara",K="2026",A=`© ${K} ${f}. Tüm hakları saklıdır.`,H=`<h2>Telif ve kullanım koşulları</h2><p><b>${A}</b></p>
<p>NephCase’in vaka metinleri, soruları, geri bildirimleri, okuma yazıları, arayüzü ve özgün kodu ${f} adına telif bildirimi taşır ve 5846 sayılı Fikir ve Sanat Eserleri Kanunu kapsamında korunur.</p>
<h3>İzin verilen</h3><ul><li>Eser sahibinin erişim verdiği asistan, öğrenci ve öğretim üyelerinin kişisel eğitim amacıyla kullanması.</li><li>Çözülen vakanın çözümünün ve konu metninin kişisel çalışma için PDF olarak indirilmesi.</li><li>Derste ekrandan gösterilmesi.</li></ul>
<h3>Yazılı izin gerektiren</h3><ul><li>İçeriğin bir bölümünün veya tamamının kopyalanması, çoğaltılması, yayımlanması.</li><li>Kodun veya vakaların başka bir uygulamada, sınavda ya da eğitim ürününde kullanılması.</li><li>Satılması, kiralanması, erişimin başkasına devredilmesi.</li><li>İçeriğin toplu olarak indirilmesi veya yapay zekâ modeli eğitiminde kullanılması.</li></ul>
<p>İzin için: <a href="mailto:ekrem.kara@erdogan.edu.tr">ekrem.kara@erdogan.edu.tr</a></p>
<h3>Tıbbi uyarı</h3><p>Bu bir eğitim simülasyonudur. Hastalar kurgusaldır. Gerçek hastada karar vermek için güncel kılavuza, ürün bilgisine ve sorumlu hekime başvurun.</p>
<h3>Üçüncü taraf bileşenler</h3><p>Aşağıdakiler kendi lisanslarıyla kullanılır, bu telif bildiriminin dışındadır:</p><ul><li>three.js (MIT)</li><li>Atkinson Hyperlegible Next yazı tipi (SIL OFL 1.1)</li><li>Kol, el ve bacak yüzeyleri: MakeHuman taban modeli (CC0)</li><li>Muayene görüntüleri: MakeHuman taban modelinden (CC0) bu uygulama için üretilmiş 3B görüntülerdir; gerçek kişi fotoğrafı değildir. Göz dibi görüntüleri: “Fundus photograph of normal left eye”, Mikael Häggström, Wikimedia Commons (CC0); bulgular sonradan işlenmiştir</li><li>Mobilyalar: KayKit Furniture Bits, Kay Lousberg (CC0); simgeler Health Icons (CC0); başlık yazı tipi Sofia Sans (OFL)</li><li>PDF belgeleri: pdfmake (MIT); yazı tipi Source Sans 3’ten türetilmiştir (SIL OFL 1.1)</li><li>Menü müziği: özgün beste; çalgı kayıtları VSCO 2 Community Edition (CC0)</li><li>Konuşmalar gerçek kişilere ait değildir; Supertonic 3 ile yapay olarak üretildi (Supertone Inc.; kod MIT, model OpenRAIL-M)</li></ul>`,I="İçerik, güncel kılavuzlara ve bilimsel yayınlara dayanır. Eğitim amaçlıdır; klinik kararın yerine geçmez.",L=`<h2>İçerik ve kaynaklar</h2>
<h3>Dayanak</h3><p>Vakalar, konu metinleri ve sorular KDIGO, KDOQI, ISPD ve ERA gibi kuruluşların kılavuzlarına ve hakemli yayınlara dayanır. Kaynaklar ilgili vaka, konu ya da sorunun sonunda yer alır.</p>
<h3>Hazırlanışı</h3><p>İçerik yapay zekâ desteğiyle hazırlanmış, kaynaklarla karşılaştırılarak gözden geçirilmiştir. Son gözden geçirme: Aralık 2026.</p>
<h3>Sınırları</h3><p>Hastalar kurgusaldır. Kılavuzlar ve ilaç bilgileri değişebilir. Tedavi kararından önce güncel kılavuza, ürün bilgisine ve kurumunuzun protokolüne bakın.</p>
<h3>Hata bildirimi</h3><p>Yanlış ya da eksik gördüğünüz bilgiyi, hesabınızla giriş yaptıktan sonra menüdeki “Yöneticiye yaz” bölümünden iletebilirsiniz.</p>`;function B(){let i=e=>e.target?.closest?.("input,textarea");for(let e of["copy","cut"])document.addEventListener(e,a=>{i(a)||(a.preventDefault(),a.clipboardData?.setData("text/plain",`${A} İçerik izinsiz kopyalanamaz.`))});document.addEventListener("contextmenu",e=>{!i(e)&&!e.target.closest?.("a")&&e.preventDefault()}),document.addEventListener("dragstart",e=>e.preventDefault()),addEventListener("keydown",e=>{(e.ctrlKey||e.metaKey)&&/^[spu]$/i.test(e.key)&&e.preventDefault()})}function F(i){let e=`© ${f}${i?" · "+i:""}`.replace(/[&<>"']/g,""),a=`<svg xmlns='http://www.w3.org/2000/svg' width='420' height='260'><text x='10' y='150' transform='rotate(-24 210 130)' font-family='sans-serif' font-size='17' fill='#6f8fb0' fill-opacity='.15'>${e}</text></svg>`;document.documentElement.style.setProperty("--damga",`url("data:image/svg+xml,${encodeURIComponent(a)}")`)}var D=`SBAR|Durum, Arka plan, Değerlendirme, Öneri
I-PASS|ağırlık, özet, yapılacaklar, olası kötüleşme, geri özetleme
ABH|akut böbrek hasarı
KBH|kronik böbrek hastalığı
KBH-MBH|KBH’ye bağlı mineral ve kemik bozukluğu
KRM|kardiyovasküler-renal-metabolik
KVH|kardiyovasküler hastalık
KV|kardiyovasküler
KKY|konjestif kalp yetmezliği
KY|kalp yetmezliği
HT|hipertansiyon
KB|kan basıncı
OAB|ortalama arter basıncı
CVP|santral venöz basınç
SPB|serebral perfüzyon basıncı
KİB|kafa içi veya karın içi basınç
EKG|elektrokardiyografi
AF|atriyal fibrilasyon
EF|ejeksiyon fraksiyonu
HFpEF|korunmuş ejeksiyon fraksiyonlu kalp yetmezliği
TÖE|transözofageal ekokardiyografi
eGFR|tahmini glomerüler filtrasyon hızı
GFR|glomerüler filtrasyon hızı
eGFRkr|kreatininle hesaplanan eGFR
eGFRkr-sis|kreatinin ve sistatin C ile hesaplanan eGFR
UACR|idrar albümin/kreatinin oranı
UPCR|idrar protein/kreatinin oranı
KFRE|böbrek yetmezliği risk denklemi
FENa|fraksiyonel sodyum atılımı
FEüre|fraksiyonel üre atılımı
FEMg|fraksiyonel magnezyum atılımı
FEurat|fraksiyonel ürat atılımı
FEPO₄|fraksiyonel fosfat atılımı
CGA|neden, GFR ve albüminüri sınıflaması
BBA|büyük büyütme alanı
USG|ultrasonografi
BT|bilgisayarlı tomografi
MR|manyetik rezonans görüntüleme
PET|pozitron emisyon tomografisi
PET-BT|pozitron emisyon tomografisi ve BT
IF|immünfloresan
EM|elektron mikroskopisi
RI|rezistif indeks
PSV|tepe sistolik hız
SFT|solunum fonksiyon testi
EMG|elektromiyografi
RRT|renal replasman tedavisi
CRRT|sürekli renal replasman tedavisi
HD|hemodiyaliz
IHD|aralıklı hemodiyaliz
PD|periton diyalizi
APD|aletli periton diyalizi
PET testi|peritoneal eşitlenme testi
UF|ultrafiltrasyon
URR|üre azalma oranı
spKt/V|tek havuz diyaliz yeterliliği
Kt/V|diyaliz yeterlilik ölçütü
Qb|kan akım hızı
İDH|intradiyalitik hipotansiyon
FF|filtrasyon fraksiyonu
EPS|enkapsüle edici peritoneal skleroz
D/P|diyalizat/plazma oranı
DRIL|distal revaskülarizasyon ve ara segment bağlama
PAI|arter akımının proksimale taşınması
PICC|periferden takılan santral kateter
DDS|diyaliz disekilibrium sendromu
GN|glomerülonefrit
HİGN|hızla ilerleyen glomerülonefrit
IgAN|IgA nefropatisi
FSGS|fokal segmental glomerüloskleroz
MCD|minimal değişiklik hastalığı
MPGN|membranoproliferatif glomerülonefrit
C3G|C3 glomerülopatisi
MEST-C|Oxford IgA nefropatisi biyopsi skoru
TMA|trombotik mikroanjiyopati
TTP|trombotik trombositopenik purpura
aHÜS|atipik hemolitik üremik sendrom
HELLP|hemoliz, karaciğer enzim yüksekliği, trombositopeni
AİN|akut interstisyel nefrit
TİN|tübülointerstisyel nefrit
ATN|akut tübüler nekroz
RTA|renal tübüler asidoz
ADPKD|otozomal dominant polikistik böbrek hastalığı
ADTKD|otozomal dominant tübülointerstisyel böbrek hastalığı
MGUS|önemi belirsiz monoklonal gamopati
MGRS|böbrek açısından önemli monoklonal gamopati
PGNMID|monoklonal immünoglobulin birikimli proliferatif GN
APS|antifosfolipid sendromu
HRS|hepatorenal sendrom
HRS-ABH|akut böbrek hasarıyla giden hepatorenal sendrom
SBP|spontan bakteriyel peritonit
ACLF|kronik zeminde akut karaciğer yetmezliği
TLS|tümör lizis sendromu
SIADH|uygunsuz antidiürez sendromu
AVP|arjinin vazopressin
ODS|ozmotik demiyelinizasyon sendromu
TVS|total vücut suyu
AA|anyon açığı
BHB|β-hidroksibütirat
DKA|diyabetik ketoasidoz
ANCA|antinötrofil sitoplazmik antikor
PR3-ANCA|proteinaz 3’e karşı ANCA
MPO-ANCA|miyeloperoksidaza karşı ANCA
GBM|glomerüler bazal membran
PLA2R|fosfolipaz A2 reseptörü
ANA|antinükleer antikor
RF|romatoid faktör
ASO|antistreptolizin O
DSA|donöre özgü antikor
HLA|insan lökosit antijeni
PRA|panel reaktif antikor
ABO|kan grubu sistemi
TCMR|T hücre aracılı rejeksiyon
AMR|antikor aracılı rejeksiyon
DGF|gecikmiş greft işlevi
PTLD|nakil sonrası lenfoproliferatif hastalık
PTDM|nakil sonrası diyabet
rATG|tavşan antitimosit globulini
KNİ|kalsinörin inhibitörü
MMF|mikofenolat mofetil
C0|doz öncesi (çukur) ilaç düzeyi
CMV|sitomegalovirüs
EBV|Epstein-Barr virüsü
BK|BK poliomavirüsü
HBV|hepatit B virüsü
HCV|hepatit C virüsü
HIV|insan immün yetmezlik virüsü
RSV|respiratuvar sinsityal virüs
PJP|Pneumocystis jirovecii pnömonisi
PCR|polimeraz zincir reaksiyonu
TMP-SMX|trimetoprim-sülfametoksazol
TMP|trimetoprim
MRSA|metisiline dirençli S. aureus
MSSA|metisiline duyarlı S. aureus
ESBL|genişlemiş spektrumlu beta-laktamaz
AUC|eğri altında kalan alan
MİK|en düşük inhibitör konsantrasyon
AUC/MİK|ilaç maruziyetinin inhibitör konsantrasyona oranı
RAS|renin-anjiyotensin sistemi
RASi|renin-anjiyotensin sistemi inhibitörü
ACE|anjiyotensin dönüştürücü enzim
ACEi|ACE inhibitörü
ARB|anjiyotensin reseptör blokeri
ARNİ|anjiyotensin reseptör-neprilisin inhibitörü
MRA|mineralokortikoid reseptör antagonisti
SGLT2|sodyum-glukoz ortak taşıyıcısı 2
SGLT2i|sodyum-glukoz ortak taşıyıcısı 2 inhibitörü
GLP-1|glukagon benzeri peptit-1
ESA|eritropoez uyarıcı ajan
EPO|eritropoetin
HIF-PHİ|hipoksiyle uyarılan faktör prolil hidroksilaz inhibitörü
NSAİİ|nonsteroid antiinflamatuvar ilaç
PPİ|proton pompa inhibitörü
DOAK|doğrudan etkili oral antikoagülan
DMAH|düşük molekül ağırlıklı heparin
UFH|fraksiyone olmayan heparin
IVIG|damar içi immünoglobulin
PCC|protrombin kompleks konsantresi
TDP|taze donmuş plazma
NAC|N-asetilsistein
HIT|heparine bağlı trombositopeni
VEGF|vasküler endotel büyüme faktörü
Hb|hemoglobin
TSAT|transferrin satürasyonu
MCV|ortalama eritrosit hacmi
CRP|C-reaktif protein
LDH|laktat dehidrogenaz
CK|kreatin kinaz
ALP|alkalen fosfataz
PTH|paratiroid hormon
PTHrP|PTH ile ilişkili peptit
TSH|tiroid uyarıcı hormon
INR|uluslararası normalleştirilmiş oran
aPTT|aktive parsiyel tromboplastin zamanı
OGTT|oral glukoz tolerans testi
NT-proBNP|natriüretik peptit öncüsü
ABPM|24 saatlik ambulatuvar kan basıncı ölçümü
NIV|noninvaziv ventilasyon
PEEP|soluk sonu pozitif basınç
BAL|bronkoalveoler lavaj
CPR|kardiyopulmoner resüsitasyon
SAK|subaraknoid kanama
DİK|yaygın damar içi pıhtılaşma
KBB|kulak burun boğaz
GİS|gastrointestinal sistem
VATS|video yardımlı torakoskopik cerrahi
EXTRIP|zehirlenmede ekstrakorporeal tedavi çalışma grubu
KDIGO|uluslararası böbrek kılavuzu kuruluşu
ISPD|Uluslararası Periton Diyalizi Derneği
KDOQI|ABD Ulusal Böbrek Vakfı kılavuzları
ROSE|kurtarma, iyileştirme, dengeleme, geri alma
PLASMIC|TTP olasılık skoru
PMN|polimorfonükleer lökosit
ADA|adenozin deaminaz
IGRA|interferon gama salınım testi
FIH|fibröz intimal hiperplazi
CKD|kronik böbrek hastalığı
HR|tehlike oranı
RR|göreli risk
OR|olasılıklar oranı
GA|güven aralığı
SUT|Sağlık Uygulama Tebliği
KVKK|Kişisel Verilerin Korunması Kanunu`.split(`
`).map(i=>i.split("|")),c=new Map(D),R=i=>i.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&"),g=new RegExp(`(?<![\\p{L}\\p{N}₀-₉])(${[...c.keys()].sort((i,e)=>e.length-i.length).map(R).join("|")})((?:’|')\\p{L}+)?(?![\\p{L}\\p{N}])`,"gu"),x=i=>c.get(i);var m=new Set,N=()=>m=new Set,M=".kay,.kurallar small,abbr,.kis,a,textarea,input,select,svg,script,.kod,.avatar",E="button,h1,h2,h3,summary,.etiket,td,label,output,.adimlar,#vit,.gezin,nav,.cubuk,.duzeyler";function P(i){let e=new Set,a=document.createTreeWalker(i,4),k=[];for(;a.nextNode();){let t=a.currentNode;t.nodeValue.length>1&&!t.parentElement.closest(M)&&(g.lastIndex=0,g.test(t.nodeValue)&&k.push(t))}for(let t of k){let r=t.nodeValue,l=!!t.parentElement.closest(E),n=document.createDocumentFragment(),o=0;for(let u of r.matchAll(g)){let p=u[1],y=c.get(p),b=u.index,z=r[b-1]||"",h=r[b+u[0].length]||"";n.append(r.slice(o,b)),o=b+u[0].length;let d=document.createElement("abbr");if(d.title=y,d.dataset.k=p,d.textContent=p,h==":"&&!m.has(p)){m.add(p),n.append(d);continue}let v=!m.has(p),C=/[-/]/.test(z)||/[-/]/.test(h);if(!v||l||C){n.append(d,u[2]||""),v&&e.add(p);continue}if(m.add(p),r.slice(Math.max(0,b-y.length-3),b).toLocaleLowerCase("tr").includes(y.toLocaleLowerCase("tr"))){n.append(d,u[2]||"");continue}if(z=="(")n.append(d,u[2]||"",`: ${y}`);else if(u[2])n.append(d,u[2],` (${y})`);else{let T=!r.slice(0,b).trim()&&!(t.previousSibling?.textContent||"").trim()||/[.!?:]\s$/.test(r.slice(0,b));n.append((T?y[0].toLocaleUpperCase("tr")+y.slice(1):y)+" (",d,")")}}n.append(r.slice(o)),t.replaceWith(n)}return e}var V=i=>{let e=m;m=new Set;try{return[...P(i)].filter(a=>!m.has(a))}finally{m=e}},s=document.createElement("div");s.id="kisac";s.hidden=!0;document.body.append(s);var S;document.addEventListener("click",i=>{let e=i.target.closest?.("abbr[data-k]");if(!e){s.hidden=!0;return}if(e.closest("button"))return;s.innerHTML="";let a=document.createElement("b");a.textContent=e.dataset.k,s.append(a," "+c.get(e.dataset.k)),s.hidden=!1;let k=e.getBoundingClientRect();s.style.left=Math.max(8,Math.min(innerWidth-s.offsetWidth-8,k.left))+"px",s.style.top=(k.top>60?k.top-s.offsetHeight-6:k.bottom+6)+"px",clearTimeout(S),S=setTimeout(()=>s.hidden=!0,5e3)});function O(...i){for(let e of i){let a,k=new MutationObserver(()=>{a||(a=1,queueMicrotask(()=>{a=0,k.disconnect();try{let t=P(e),r=e.firstElementChild;if(r&&t.size){let l=e.querySelector(".kis");if(!l){l=document.createElement("p"),l.className="kis",l.innerHTML="<b>Kısaltmalar:</b> ";let o=r.querySelector(":scope>.sondug")||r.querySelector(":scope>.dug:last-child");o?o.before(l):(e.id=="pano",r).append(l)}let n=new Set((l.dataset.v||"").split(",").filter(Boolean));for(let o of t)n.has(o)||(n.add(o),m.add(o),l.append(`${l.dataset.v?"; ":""}${o}: ${c.get(o)}`),l.dataset.v=[...n].join(","))}}finally{k.observe(e,{childList:!0,subtree:!0})}}))});k.observe(e,{childList:!0,subtree:!0})}}export{f as a,A as b,H as c,I as d,L as e,B as f,F as g,x as h,N as i,V as j,O as k};
