// 테스트 놀이터 공용 엔진: 각 테스트 페이지는 window.TEST 데이터만 정의하면 된다.
{
const ALL=[
['cat','나는 어떤 고양이일까?','질문 8개로 찾는 닮은 고양이'],
['color','퍼스널컬러 고양이 테스트','봄웜·여름쿨·가을웜·겨울쿨'],
['breed','나와 닮은 고양이 품종','러시안블루부터 노르웨이숲까지'],
['dog','나와 닮은 강아지 테스트','골든리트리버부터 바셋하운드까지'],
['interior','인테리어 취향 테스트','내 마음이 머무는 공간 스타일'],
['perfume','향수 취향 테스트','나에게 어울리는 향 계열'],
['gem','보석 성향 테스트','내 영혼을 닮은 보석'],
['travel','여행지 취향 테스트','지금 나에게 어울리는 여행지'],
['mbti','16가지 성격유형 테스트','질문 12개로 알아보는 4글자 유형'],
['blood','혈액형 성격 테스트','내 성격은 무슨 혈액형 같을까?'],
['age','정신연령 테스트','내 마음은 몇 살일까?'],
['love','연애 스타일 테스트','나는 어떤 연인일까?'],
['flower','나를 닮은 꽃 테스트','내 마음에 피어난 꽃 찾기'],
['planet','어울리는 행성 테스트','수성부터 해왕성까지'],
['dessert','나를 디저트로 표현하면?','달콤한 나의 성격 찾기'],
['past','나의 전생 테스트','전생에 나는 누구였을까?'],
['lip','립 컬러 테스트','나에게 딱 맞는 립 컬러'],
['nail','네일 테스트','내 손끝에 어울리는 네일'],
['fashion','패션 스타일 테스트','12가지 스타일 중 나는?'],
['body','골격 진단 테스트','웨이브·스트레이트·내추럴'],
['cafe','카페 메뉴 테스트','나를 닮은 커피 한 잔'],
['skin','피부 타입 테스트','건성·지성·복합성·수부지·민감성'],
['animal','동물상 테스트','강아지상? 고양이상? 여우상?'],
['ideal','이상형 테스트','내가 끌리는 사람은?'],
['friend','우정 스타일 테스트','친구들 사이에서 나는?'],
['hair','헤어 스타일 테스트','나에게 어울리는 머리'],
['bag','가방 테스트','내 라이프스타일에 맞는 가방'],
['healing','힐링 방법 테스트','지친 나에게 필요한 힐링'],
['fortune','오늘의 행운 카드','카드 한 장으로 보는 오늘의 운세'],
['charm','숨겨진 매력 테스트','나도 몰랐던 내 매력'],
['work','직장인 유형 테스트','회사에서 나는 어떤 동료?'],
['pet','반려동물 궁합 테스트','나와 찰떡인 반려동물'],
['money','소비 성향 테스트','내 통장을 지배하는 성향'],
['season','계절 테스트','나는 어떤 계절을 닮았을까?'],
['zodiac','별자리 성격 테스트','생일로 보는 나의 성격'],
['makeup','메이크업 스타일 테스트','나에게 딱 맞는 메이크업'],
['idol','아이돌 포지션 테스트','내가 아이돌이라면?'],
['drama','드라마 캐릭터 테스트','로맨스 드라마 속 나는?'],
['lovecell','연애 세포 지수 테스트','내 연애 세포는 살아 있을까?'],
['music','음악 취향 테스트','나를 닮은 음악 장르'],
['wedding','웨딩 스타일 테스트','내가 꿈꾸는 결혼식']
];
const T=window.TEST, R=T.results, RK=Object.fromEntries(R.map(r=>[r.k,r]));
const $=id=>document.getElementById(id);
const esc=v=>String(v).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const lum=hex=>{const n=parseInt(hex.slice(1),16);return ((n>>16)*299+(n>>8&255)*587+(n&255)*114)/1000};
const dark=hex=>lum(hex)<90;

function chr(r){
 const b=r.b||'#ffc98a',d=r.d||b,out='#3b2a22',dk=dark(b),mc=dk?'#fff':out,eye=r.eye||(dk?'#ffd23f':out),dog=T.kind==='dog';
 const ears=dog
  ?`<path d="M40 70c-18 10-22 50-8 62 10 8 22-4 24-20l6-36z" fill="${d}" stroke="${out}" stroke-width="4" stroke-linejoin="round"/><path d="M160 70c18 10 22 50 8 62-10 8-22-4-24-20l-6-36z" fill="${d}" stroke="${out}" stroke-width="4" stroke-linejoin="round"/>`
  :`<path d="M44 74L48 22l40 26zM156 74l-4-52-40 26z" fill="${b}" stroke="${out}" stroke-width="4" stroke-linejoin="round"/><path d="M55 60l3-26 20 14zM145 60l-3-26-20 14z" fill="#ffadb5"/>`;
 const pat=r.p==='stripe'?`<path d="M90 48v12M100 46v14M110 48v12" stroke="${d}" stroke-width="5" stroke-linecap="round"/>`
  :r.p==='patch'?`<path d="M46 76c6-22 30-30 44-22-2 22-24 32-44 22z" fill="${d}"/>`
  :r.p==='mask'?`<path d="M64 60c10-10 62-10 72 0l-6 34c-10-8-50-8-60 0z" fill="${d}" opacity=".9"/>`
  :r.p==='muzzle'?`<ellipse cx="100" cy="114" rx="30" ry="20" fill="${r.m||'#fffaf2'}"/>`:'';
 const em=r.c?`<g transform="translate(164 34)"><circle r="20" fill="${r.c}" stroke="${out}" stroke-width="3"/><path d="M-6-8l4 6 8 2-8 2-4 6-2-6-8-2 8-2z" fill="#fff" opacity=".85" transform="translate(4 4)"/></g>`:'';
 return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(r.n)}">
${dog?`<path d="M150 166c22 4 34-10 34-26" stroke="${out}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M150 166c22 4 34-10 34-26" stroke="${b}" stroke-width="9" fill="none" stroke-linecap="round"/>`:`<path d="M146 168c34 0 40-30 30-50" stroke="${out}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M146 168c34 0 40-30 30-50" stroke="${b}" stroke-width="15" fill="none" stroke-linecap="round"/>`}
<ellipse cx="100" cy="152" rx="54" ry="40" fill="${b}" stroke="${out}" stroke-width="4"/>
${dog?'':ears}
<ellipse cx="100" cy="94" rx="64" ry="54" fill="${b}" stroke="${out}" stroke-width="4"/>
${pat}${dog?ears:''}
<ellipse cx="76" cy="94" rx="8" ry="10" fill="${eye}"/><ellipse cx="124" cy="94" rx="8" ry="10" fill="${eye}"/>${dk?'<ellipse cx="76" cy="95" rx="3.5" ry="7" fill="#151012"/><ellipse cx="124" cy="95" rx="3.5" ry="7" fill="#151012"/>':''}<circle cx="79" cy="90" r="3" fill="#fff"/><circle cx="127" cy="90" r="3" fill="#fff"/>
<ellipse cx="60" cy="114" rx="11" ry="7" fill="#ff8fa0" opacity=".55"/><ellipse cx="140" cy="114" rx="11" ry="7" fill="#ff8fa0" opacity=".55"/>
${dog?`<ellipse cx="100" cy="108" rx="9" ry="6" fill="${out}"/><path d="M92 118q8 8 16 0" stroke="${mc==='#fff'?'#fff':out}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M96 121q4 10 8 0z" fill="#ff7f91"/>`
:`<path d="M96 106h8l-4 5z" fill="#ff7f91"/><path d="M92 113q4 6 8 0q4 6 8 0" stroke="${mc}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M50 104l-22-4M50 112l-22 4M150 104l22-4M150 112l22 4" stroke="${mc}" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>`}
<ellipse cx="78" cy="188" rx="15" ry="9" fill="${b}" stroke="${out}" stroke-width="4"/><ellipse cx="122" cy="188" rx="15" ry="9" fill="${b}" stroke="${out}" stroke-width="4"/>
${em}</svg>`;
}

const root=document.documentElement.style;
root.setProperty('--acc',T.acc);root.setProperty('--tint',T.tint);
document.body.innerHTML=`
<section class="screen on" id="home"><div class="top"><a href="../">테스트 놀이터</a><span>${esc(T.tag)}</span></div>
<div class="hero"><div class="stage">${T.cover.map(k=>`<div>${chr(RK[k])}</div>`).join('')}</div>
<h1>${T.h1}</h1><p>${esc(T.intro)}</p><button class="btn" id="start">테스트 시작하기</button>
<div class="meta"><span>질문 ${T.qs.length}개</span><span>결과 ${R.length}가지</span><span>약 1분</span></div></div>
<div class="res"><div class="sec"><h3>나올 수 있는 결과 ${R.length}가지</h3><div class="preview">${R.map(r=>`<div><b class="j">${esc(r.n)}</b><span>${esc(r.sub||r.kw.join(' · '))}</span></div>`).join('')}</div><p class="fine">${esc(T.desc||'')}</p></div></div></section>
<section class="screen" id="quiz"><div class="quiz"><div class="bar" id="bar">${T.qs.map(()=>'<i></i>').join('')}</div>
<div class="qhead"><button id="back">← 이전</button><span id="qnum"></span></div><div class="peek" id="peek"></div>
<div class="qcard" id="qcard"><h2 id="qtext"></h2><div class="opts" id="opts"></div></div></div></section>
<section class="screen" id="wait"><div class="wait"><div>${chr(RK[T.cover[0]])}<h2>${esc(T.wait||'결과를 찾는 중…')}</h2></div></div></section>
<section class="screen" id="result"><div class="top"><a href="../">테스트 놀이터</a><span>${esc(T.tag)}</span></div>
<div class="res"><div class="rhero" id="rhero"></div><div class="info" id="info"></div><div class="sec" id="picksec" hidden><h3 id="pktitle">찰떡 추천템</h3><div class="pick" id="pick"></div><p class="disc">이 페이지의 상품 링크는 쿠팡 파트너스 등 제휴 마케팅 활동의 일환으로, 링크를 통해 구매하면 운영자가 일정 수수료를 받을 수 있어요. 구매하는 분이 내는 가격은 같아요.</p></div>
<div class="acts"><button class="btn" id="mkcard">결과 카드 만들기</button><button class="btn ghost" id="copy">결과 복사하기</button><button class="btn ghost" id="again">다시 하기</button></div>
<div class="shot" id="shot" hidden><p>이미지를 꾹 눌러 저장하고 친구에게 공유해 보세요</p><img id="shotimg" alt="결과 카드"></div>
<div class="sec"><h3>다른 결과 구경하기</h3><div class="all" id="all"></div></div>
<div class="sec"><h3>다른 테스트도 해보기</h3><div class="more">${ALL.filter(a=>a[0]!==T.id).map(a=>`<a href="../${a[0]}/">${esc(a[1])}<span>${esc(a[2])}</span></a>`).join('')}</div></div>
<p class="fine">재미로 즐기는 테스트예요. 결과는 이 기기 안에서만 계산되고 어디에도 저장되지 않아요.</p></div></section>
<div class="toast" id="toast"></div>`;

const show=id=>{document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id));scrollTo(0,0)};
let i=0,picks=[];
function renderQ(){
 const [q,os]=T.qs[i];
 [...$('bar').children].forEach((b,j)=>b.classList.toggle('on',j<i));
 $('qnum').textContent=`${i+1} / ${T.qs.length}`;
 $('back').style.visibility=i?'visible':'hidden';
 $('peek').innerHTML=chr(R[(i*5)%R.length]);
 $('qtext').textContent=q;
 $('opts').innerHTML=os.map((o,j)=>`<button class="opt" data-j="${j}"><b>${os.length>5?j+1:'ABCDE'[j]}</b>${esc(o[0])}</button>`).join('');
 const c=$('qcard');c.classList.remove('fade');void c.offsetWidth;c.classList.add('fade');
}
$('opts').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;picks[i]=T.qs[i][1][+b.dataset.j][1];if(++i<T.qs.length)renderQ();else finish()});
$('back').onclick=()=>{if(i>0){i--;renderQ()}};
const restart=()=>{i=0;picks=[];renderQ();show('quiz')};
$('start').onclick=restart;$('again').onclick=restart;
let axisCnt=null;
function finish(){
 const s={};let best=null;
 picks.forEach(ks=>[].concat(ks).forEach(k=>{if(k==='*')k=R[Math.floor(Math.random()*R.length)].k;s[k]=(s[k]||0)+1;if(!best||s[k]>=s[best])best=k}));
 if(T.axes){axisCnt=s;axisCnt._mine=best=T.axes.map(([a,b])=>(s[a]||0)>=(s[b]||0)?a:b).join('')}
 show('wait');setTimeout(()=>{renderR(best);show('result')},1400);
}
let cur=null;
function renderR(k){
 cur=RK[k];const r=cur,res=$('result').style;
 res.setProperty('--rt',r.t||T.tint);res.setProperty('--rc',r.c&&lum(r.c)<160&&lum(r.c)>60?r.c:T.acc);
 $('rhero').innerHTML=`<div class="rpic">${chr(r)}</div><div class="rtxt"><small>${esc(T.lead)}</small><h2>${esc(r.n)}</h2><div class="sub">${esc(r.sub||'')}</div><q>${esc(r.line)}</q><p>${esc(r.desc)}</p><div class="kw">${r.kw.map(w=>`<span>#${esc(w)}</span>`).join('')}</div></div>`;
 const ax=T.axes&&axisCnt&&axisCnt._mine===r.k?T.axes.map(([a,b])=>{const x=axisCnt[a]||0,y=axisCnt[b]||0,p=Math.round(x/(x+y||1)*100);return [`${a} / ${b}`,`${T.axisName[a]} ${p}% · ${T.axisName[b]} ${100-p}%`]}):[];
 $('info').innerHTML=[...(r.info||[]),...ax].map(([a,b])=>`<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('');
 renderPicks(r);
 $('all').innerHTML=R.map(o=>`<button data-k="${o.k}" ${o===r?'aria-current="true"':''}>${chr(o)}${esc(o.n)}</button>`).join('');
 $('shot').hidden=true;
}
$('all').addEventListener('click',e=>{const b=e.target.closest('button');if(b){renderR(b.dataset.k);$('rhero').scrollIntoView({behavior:'smooth'})}});
function renderPicks(r){
 const ps=r.picks||[],L=window.LINKS||{};
 $('picksec').hidden=!ps.length;if(!ps.length)return;
 $('pktitle').textContent=`${r.n}에게 ${T.pickTitle||'찰떡 추천템'}`;
 $('pick').innerHTML=ps.map((p,i)=>{const u=L[`${T.id}.${r.k}.${i}`]||p.url||'';return `<article><div class="thumb" style="background:${p.c||r.t||T.tint}"><span>${esc(p.t)}</span></div><b class="j">${esc(p.n)}</b><p>${esc(p.w)}</p>${u?`<a href="${esc(u)}" target="_blank" rel="noopener sponsored">최저가 보러 가기</a>`:'<span class="soon">링크 준비 중</span>'}</article>`}).join('');
}
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),1800)}
$('copy').onclick=async()=>{
 const r=cur,txt=`${T.title} 결과\n${T.lead} 「${r.n}」${r.sub?' · '+r.sub:''}\n"${r.line}"\n#${r.kw.join(' #')}\n— 테스트 놀이터`;
 try{await navigator.clipboard.writeText(txt+'\n'+location.href.split('#')[0]);toast('결과를 복사했어요!')}catch(e){toast('복사할 수 없어요. 다시 시도해 주세요')}
};
$('mkcard').onclick=async()=>{
 const r=cur,W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 try{await document.fonts.load('60px Jua');await document.fonts.load('30px "Gowun Dodum"')}catch(e){}
 x.fillStyle='#fffdf9';x.fillRect(0,0,W,H);
 x.fillStyle=r.t||T.tint;x.beginPath();x.roundRect(50,50,W-100,H-100,64);x.fill();x.lineWidth=8;x.strokeStyle='#3b2a22';x.stroke();
 x.textAlign='center';x.fillStyle='#7d665a';x.font='42px Jua';x.fillText(T.title,W/2,160);
 const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(chr(r));await img.decode().catch(()=>{});
 x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.arc(W/2,440,240,0,7);x.fill();x.drawImage(img,W/2-250,190,500,500);
 x.fillStyle='#3b2a22';x.font='110px Jua';x.fillText(r.n,W/2,830);
 if(r.sub){x.font='40px Jua';x.fillStyle='#7d665a';x.fillText(r.sub,W/2,895)}
 x.font='36px "Gowun Dodum"';x.fillStyle='#3b2a22';
 let line='',y=980;for(const ch of `"${r.line}"`){if(x.measureText(line+ch).width>860&&line){x.fillText(line,W/2,y);y+=52;line=ch}else line+=ch}x.fillText(line,W/2,y);
 x.font='34px Jua';x.fillStyle=T.acc;x.fillText(r.kw.map(w=>'#'+w).join('  '),W/2,y+90);
 x.font='32px Jua';x.fillStyle='#7d665a';x.fillText('테스트 놀이터',W/2,1245);
 $('shotimg').src=cv.toDataURL('image/png');$('shot').hidden=false;$('shot').scrollIntoView({behavior:'smooth'});
};
const h=location.hash.slice(1);if(RK[h]){renderR(h);show('result')}
}
