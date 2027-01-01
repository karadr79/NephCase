// NephCase üre kinetiği modülü. © 2026 Prof. Dr. Ekrem Kara. Tüm hakları saklıdır.
// İki kompartmanlı, değişken hacimli üre kinetiği. Birimler: L, dk, mg/dL (üre), mL/dk.
const KC = 800, UN2UREA = 60.06 / 28.02;
const STARTS = {2: [0, 72], 3: [0, 48, 96], 4: [0, 48, 96, 120]};   // saat
function clearance(p) {                       // Michaels + konvektif düzeltme
  const Qb = 0.86 * p.qb, r = Qb / p.qd;      // üre için etkin kan suyu akımı
  const Z = p.koa / Qb * (1 - r);
  return Math.abs(1 - r) < 1e-6 ? Qb * p.koa / (p.koa + Qb) : Qb * (Math.exp(Z) - 1) / (Math.exp(Z) - r);
}
function generation(p) {                      // mg/dk üre azotu; nPCR V/0,58'e normalize
  const V = p.w * p.tbw / 100;
  return Math.max(0, (p.npcr * V / 0.58 - 0.294 * V) / 9.35);
}
function simulate(p, record) {
  const V = p.w * p.tbw / 100, Vi = V * 2 / 3, Ve0 = V / 3, Kd = clearance(p);
  const G = generation(p) * UN2UREA, st = STARTS[p.freq].map(h => h * 60), WEEK = 10080;
  const gain = p.gain / 1440, n = st.length;
  const ses = st.map((s, i) => {
    const prevEnd = i ? st[i - 1] + p.td : st[n - 1] + p.td - WEEK;
    const uf = gain * (s - prevEnd);          // L; diyaliz içi alım ihmal edilir
    return {s, uf, qf: uf / p.td};
  });
  let e = 100, i = 100, out = null;           // hücre dışı / hücre içi üre, mg/dL
  for (let wk = 0; wk < 60; wk++) {
    const e0 = e, i0 = i, last = out !== null; const pts = [], m = [];
    let sumPre = 0;
    ses.forEach((S, k) => {
      const next = k < n - 1 ? st[k + 1] : WEEK;
      const pre = e, pi = i;
      if (record && last) pts.push([S.s, e, i]);
      // k: toplam klirens L/dk, dV: hacim değişimi L/dk
      const run = (T, h, hd, V0, dV, t0, every) => {
        const N = Math.round(T / h); h = T / N;
        const K = (hd ? Kd * (1 - S.qf * 1000 / (0.86 * p.qb)) + S.qf * 1000 : 0) / 1000 + p.kru / 1000;
        const f = (t, me, mi) => {
          const ce = me / (V0 + dV * t), J = KC / 1000 * (mi / Vi - ce);
          return [G / 10 + J - K * ce, -J];   // kütle: mg/dL·L
        };
        let me = e * V0, mi = i * Vi;
        for (let q = 0; q < N; q++) {
          const t = q * h, a = f(t, me, mi), b = f(t + h / 2, me + h / 2 * a[0], mi + h / 2 * a[1]),
            c = f(t + h / 2, me + h / 2 * b[0], mi + h / 2 * b[1]), d = f(t + h, me + h * c[0], mi + h * c[1]);
          me += h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); mi += h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]);
          e = me / (V0 + dV * (t + h)); i = mi / Vi;
          if (record && last && ((q + 1) % every === 0 || q === N - 1)) pts.push([t0 + t + h, e, i]);
        }
      };
      run(p.td, 1, true, Ve0 + S.uf, -S.qf, S.s, 3);
      const post = e, eq = (e * Ve0 + i * Vi) / V;
      run(60, 1, false, Ve0, gain, S.s + p.td, 3);
      const rest = next - S.s - p.td - 60;
      run(rest, 5, false, Ve0 + gain * 60, gain, S.s + p.td + 60, 6);
      sumPre += pre; m.push({pre, post, eq, uf: S.uf, start: S.s});
    });
    if (last) { out = {pts, m, avgPre: sumPre / n}; break; }
    if (Math.abs(e - e0) + Math.abs(i - i0) < 1e-4) out = {};
    if (wk === 58 && !out) out = {};
  }
  const mid = out.m[1], h = p.td / 60, W = p.w;
  const daug = R => -Math.log(R - 0.008 * h) + (4 - 3.5 * R) * mid.uf / W;
  const maxUf = Math.max(...out.m.map(x => x.uf));
  return {...out, Kd, G: generation(p), V, pre: mid.pre, post: mid.post, uf: mid.uf, maxUf,
    urr: 100 * (1 - mid.post / mid.pre), sp: daug(mid.post / mid.pre), eq: daug(mid.eq / mid.pre),
    std: G / 10 * WEEK / (V * out.avgPre), ufr: maxUf * 1000 / W / h, prescribed: Kd * p.td / 1000 / V};
}

{
const $=i=>document.getElementById(i),tr=(x,d=0)=>x.toLocaleString('tr-TR',{minimumFractionDigits:d,maximumFractionDigits:d}),ok=Number.isFinite;
const F=[['td','Seans süresi',120,480,15,'dk',0,'rx'],['qb','Kan akımı (Qb)',150,450,10,'mL/dk',0,'rx'],['qd','Diyalizat akımı (Qd)',300,800,50,'mL/dk',0,'rx'],['koa','Diyalizör KoA (üre)',400,1600,50,'mL/dk',0,'rx'],
['w','Kuru ağırlık',40,120,1,'kg',0,'pt'],['tbw','Vücut suyu oranı',45,65,1,'%',0,'pt'],['gain','Günlük sıvı artışı',0,2,.1,'kg',1,'pt'],['kru','Rezidüel üre klirensi',0,8,.5,'mL/dk',1,'pt'],['npcr','Protein katabolizma hızı (nPCR)',.6,1.8,.1,'g/kg/gün',1,'pt']];
const base={td:240,qb:300,qd:500,koa:1000,w:70,tbw:55,gain:1,kru:0,npcr:1,freq:3};
const P=[['Standart hemodiyaliz',{},'Haftada 3 gün, 4 saat. Karşılaştırmalar için başlangıç noktası.'],
['Kateterle düşük kan akımı',{qb:200},'Kan akımı 200 mL/dk ile sınırlı. Süreyi uzatarak kaybı telafi etmeyi deneyin.'],
['Kısaltılmış seans',{td:180},'Seans 3 saate indirilmiş. Doz ve ultrafiltrasyon hızındaki değişime bakın.'],
['İri yapılı hasta',{w:110,npcr:1.1},'110 kg hastada standart reçete. Dağılım hacminin etkisini gösterir.'],
['Haftada 2 seans, rezidüel fonksiyon var',{freq:2,kru:4},'Artımlı diyaliz. Rezidüel klirensi sıfıra indirip haftalık dozu izleyin.'],
['Uzun gece diyalizi',{td:480,qb:200,qd:300},'Sekiz saat, düşük akım. Düşük hızda yüksek doz verilir.']];
let s={...base},view='ses',pin=null,pi=0;
const K='ure-kinetigi-1';
const load=d=>{if(d&&d.s){for(const k in base)if(ok(d.s[k]))s[k]=d.s[k];view=d.view==='wk'?'wk':'ses';pin=d.pin||null;pi=d.pi??0}};
$('preset').innerHTML=P.map((p,i)=>`<option value="${i}">${p[0]}</option>`).join('')+'<option value="-1">Özel ayar</option>';
$('freq').innerHTML=[2,3,4].map(n=>`<button data-n="${n}">${n}</button>`).join('');
F.forEach(f=>$(f[7]).insertAdjacentHTML('beforeend',`<div class="f"><label for="${f[0]}">${f[1]}<output id="o-${f[0]}"></output></label><input type="range" id="${f[0]}" min="${f[2]}" max="${f[3]}" step="${f[4]}"></div>`));
const slice=r=>{const a=r.m[1].start;return view==='wk'?r.pts.map(q=>[q[0]/1440,q[1],q[2]]):r.pts.filter(q=>q[0]>=a&&q[0]<=a+s.td+120).map(q=>[(q[0]-a)/60,q[1],q[2]])};
let R,Rp;
function draw(){
 const el=$('chart'),W=el.clientWidth,H=el.clientHeight;if(!W)return;
 const A=slice(R);let B=null;if(Rp){const a=Rp.m[1].start;B=view==='wk'?Rp.pts.map(q=>[q[0]/1440,q[1]]):Rp.pts.filter(q=>q[0]>=a&&q[0]<=a+pin.td+120).map(q=>[(q[0]-a)/60,q[1]])}
 const xm=Math.max(A.at(-1)[0],B?B.at(-1)[0]:0),ym=Math.max(...A.map(q=>q[1]),...(B||[]).map(q=>q[1]))*1.12;
 const l=40,b=28,t=24,x=v=>l+v/xm*(W-l-12),y=v=>H-b-v/ym*(H-b-t),ln=(a,j)=>a.map((q,i)=>(i?'L':'M')+x(q[0]).toFixed(1)+' '+y(q[j]).toFixed(1)).join('');
 const st=ym>250?100:ym>110?50:25;let g='';
 for(let v=0;v<ym;v+=st)g+=`<path d="M${l} ${y(v)}H${W-12}" stroke="var(--line)" stroke-width=".7"/><text x="${l-6}" y="${y(v)+4}" text-anchor="end">${v}</text>`;
 const D=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];
 if(view==='wk')D.forEach((d,i)=>g+=`<text x="${x(i+.5)}" y="${H-9}" text-anchor="middle">${d}</text>`);
 else{const q=xm>6?2:1;for(let v=0;v<=xm-.4;v+=q)g+=`<text x="${x(v)}" y="${H-9}" text-anchor="middle">${v}</text>`;g+=`<text x="${W-12}" y="${H-9}" text-anchor="end">saat</text>`;}
 let z='';if(view==='ses')z=`<rect x="${x(0)}" y="${t}" width="${x(s.td/60)-x(0)}" height="${H-b-t}" fill="var(--sky)" opacity=".55"/>`;
 let c=z+g+`<text x="${l}" y="16">Serum üre, mg/dL</text>`;
 if(B)c+=`<path d="${ln(B,1)}" fill="none" stroke="var(--mut)" stroke-width="2" stroke-dasharray="5 5"/><text x="${W-12}" y="16" text-anchor="end">kesikli: sabitlenen</text>`;
 if(view==='ses'){c+=`<path d="${ln(A,2)}" fill="none" stroke="var(--teal)" stroke-width="1.8"/>`;const m=A[Math.floor(A.length*.22)];c+=`<text x="${x(m[0])+8}" y="${y(m[2])-8}" style="fill:var(--teal)">hücre içi</text><text x="${x(m[0])-8}" y="${y(m[1])+20}" text-anchor="end" style="fill:var(--blue)">serum</text>`}
 el.innerHTML=c+`<path d="${ln(A,1)}" fill="none" stroke="var(--blue)" stroke-width="3" stroke-linejoin="round"/>`;
}
function render(){
 R=simulate(s,true);Rp=pin?simulate(pin,true):null;
 F.forEach(f=>{$(f[0]).value=s[f[0]];$('o-'+f[0]).textContent=(f[5]==='%'?'%'+tr(s[f[0]]):tr(s[f[0]],f[6])+' '+f[5])});
 document.querySelectorAll('#freq button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===s.freq));
 $('v-ses').setAttribute('aria-pressed',view==='ses');$('v-wk').setAttribute('aria-pressed',view==='wk');
 $('pin').setAttribute('aria-pressed',!!pin);$('pin').textContent=pin?'Sabitlemeyi kaldır':'Eğriyi sabitle';
 $('preset').value=pi;$('ptext').textContent=pi>=0?P[pi][2]:'Kendi ayarlarınız.';
 const sp=s.freq===3&&s.kru<2,n=(v,d)=>ok(v)?tr(v,d):'–';
 const cell=(l,v,d,low,o)=>`<div class="${low?'low':''}"><b>${n(v,d)}</b><span>${l}${Rp?'<br>önce '+n(o,d):''}</span></div>`;
 $('nums').innerHTML=cell('URR, %',R.urr,0,0,Rp?.urr)+cell('spKt/V',R.sp,2,sp&&R.sp<1.2,Rp?.sp)+cell('eKt/V',R.eq,2,0,Rp?.eq)+cell('Standart Kt/V',R.std,2,!sp&&R.std<2.1,Rp?.std);
 const v=[];
 if(!ok(R.sp))v.push('Bu ayarda Daugirdas formülü geçerlilik aralığının dışında; spKt/V hesaplanamaz. Standart Kt/V değerini esas alın.');
 if(sp&&ok(R.sp))v.push(R.sp<1.2?`<b>Doz yetersiz.</b> spKt/V ${tr(R.sp,2)}; KDOQI 2015 alt sınırı 1,2, hedefi 1,4.`:R.sp<1.4?`<b>Alt sınırın üzerinde, hedefin altında.</b> KDOQI 2015 hedefi spKt/V 1,4.`:`<b>Doz hedefe ulaşıyor.</b> KDOQI 2015 hedefi spKt/V 1,4.`);
 if(!sp)v.push((R.std<2.1?`<b>Haftalık doz yetersiz.</b>`:R.std<2.3?`<b>Alt sınırın üzerinde, hedefin altında.</b>`:`<b>Haftalık doz hedefe ulaşıyor.</b>`)+` Standart Kt/V ${tr(R.std,2)}; alt sınır 2,1, hedef 2,3.`+(s.freq===3?' Rezidüel klirens belirgin olduğundan haftalık toplam doz esas alındı.':' KDOQI bu ölçütü haftada 3 dışındaki programlar için önerir.'));
 if(s.kru<2&&s.td<180)v.push('Rezidüel klirensi 2 mL/dk altında olanlarda seans en az 3 saat olmalıdır.');
 if(s.freq===2&&s.kru<2)v.push('Rezidüel fonksiyon düşükken haftada 2 seans önerilmez.');
 if(R.ufr>13)v.push(`Uzun aradan sonra ultrafiltrasyon hızı ${tr(R.ufr,1)} mL/kg/saat. 13 üzeri değerler gözlemsel çalışmalarda mortalite artışıyla ilişkilidir.`);
 $('verdict').innerHTML=v.map(t=>`<p>${t}</p>`).join('');
 const key=s.freq===3?'sp':'std',T=[['Süre +30 dk','td',30,480],['Kan akımı +50 mL/dk','qb',50,450],['Diyalizat +100 mL/dk','qd',100,800],['KoA +200 mL/dk','koa',200,1600]];
 const d=T.map(q=>{const nv=s[q[1]]+q[2];return[q[0],nv>q[3]?null:simulate({...s,[q[1]]:nv})[key]-R[key]]}).sort((a,b)=>(b[1]??-1)-(a[1]??-1)),mx=Math.max(.01,...d.map(q=>ok(q[1])?q[1]:0));
 $('bars').innerHTML=`<p>${key==='sp'?'spKt/V':'Standart Kt/V'} artışı, diğer ayarlar sabitken.</p>`+d.map(q=>`<div class="bar"><span>${q[0]}</span><span><i style="width:${ok(q[1])?Math.max(1,q[1]/mx*100):0}%"></i></span><b>${q[1]===null?'sınırda':ok(q[1])?'+'+tr(q[1],2):'–'}</b></div>`).join('');
 $('more').innerHTML=[['Seans öncesi üre',tr(R.pre)+' mg/dL'],['Seans sonu üre',tr(R.post)+' mg/dL'],['Diyalizör üre klirensi',tr(R.Kd)+' mL/dk'],['Üre dağılım hacmi',tr(R.V,1)+' L'],['Ultrafiltrasyon (gösterilen seans)',tr(R.uf,1)+' L'],['En yüksek ultrafiltrasyon hızı',tr(R.ufr,1)+' mL/kg/saat']].map(q=>`<dt>${q[0]}</dt><dd>${q[1]}</dd>`).join('');
 draw();try{localStorage.setItem(K,JSON.stringify({s,view,pin,pi}))}catch{}
}
F.forEach(f=>$(f[0]).addEventListener('input',e=>{s[f[0]]=+e.target.value;pi=-1;render()}));
$('freq').addEventListener('click',e=>{const n=+e.target.dataset.n;if(n){s.freq=n;pi=-1;render()}});
$('preset').addEventListener('change',e=>{pi=+e.target.value;if(pi>=0)s={...base,...P[pi][1]};render()});
$('v-ses').onclick=()=>{view='ses';render()};$('v-wk').onclick=()=>{view='wk';render()};
$('pin').onclick=()=>{pin=pin?null:{...s};render()};
const start=d=>{let o=null;try{o=JSON.parse(localStorage.getItem(K))}catch{}load(d&&d.s?d:o);render();new ResizeObserver(draw).observe($('chart'))};
start();
}
