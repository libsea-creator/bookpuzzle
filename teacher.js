
const books=[["명탐정 코난 100", "conan"], ["오렌지와 빵칼", "orange"], ["AI 2027 트렌드 & 활용백과", "ai"], ["인비인", "inbiin"], ["슬램덩크 20", "slamdunk"]];
const main=document.querySelector('#main');
const valid=location.protocol==='https:'||location.protocol==='http:';
const origin=valid?new URL('./',location.href).href:'';
main.innerHTML='<section class="intro"><p class="eyebrow">✦ 산타의 비밀 서고 ✦</p><h1>찢어진 편지 · QR 안내판</h1><p>원하는 책 하나의 QR을 스캔해 주세요.<br>표지를 확인하고 50초 내에 퍼즐을 완성하세요!</p></section><p class="teacher-note">교사용: QR별로 개별 인쇄하거나 전체 인쇄할 수 있습니다.</p><form class="baseform"><input id="base" type="url" aria-label="GitHub Pages 주소" placeholder="https://계정.github.io/저장소/" required><button>QR 만들기</button></form><section class="cards">'+books.map((b,i)=>'<article class="bookcard"><img class="cover" src="assets/'+(i+1)+'.webp" alt="'+b[0]+'"><h2>'+b[0]+'</h2><div class="qr"><canvas aria-label="'+b[0]+' QR 코드"></canvas></div><p class="qrlink">배포 주소를 입력하세요.</p><a class="primary" href="'+b[1]+'.html">학생 화면 확인</a><button class="individual" disabled>이 QR만 인쇄</button></article>').join('')+'</section><div class="actions"><button class="print" disabled>QR 5개 전체 인쇄</button></div>';
const base=document.querySelector('#base');base.value=origin;
function generate(){
 let url;try{url=new URL(base.value.trim());if(!['http:','https:'].includes(url.protocol))throw Error();url.search='';url.hash='';if(url.pathname.endsWith('/index.html'))url.pathname=url.pathname.slice(0,-10);if(!url.pathname.endsWith('/'))url.pathname+='/';}catch(e){alert('올바른 GitHub Pages 주소를 입력하세요.');return;}
 const cards=document.querySelectorAll('.bookcard');
 cards.forEach((card,i)=>{
   const link=new URL(books[i][1]+'.html',url).href;
   const qr=new LocalQRCode(-1,QRLevel.M);qr.addData(link);qr.make();
   const size=qr.getModuleCount(),padding=4,scale=8,canvas=card.querySelector('canvas');canvas.width=canvas.height=(size+2*padding)*scale;
   const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#000';
   for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(qr.isDark(y,x))ctx.fillRect((x+padding)*scale,(y+padding)*scale,scale,scale);
   card.querySelector('.qrlink').textContent=link;card.querySelector('.individual').disabled=false;
   card.querySelector('.individual').onclick=()=>{document.body.classList.add('print-one');card.classList.add('active');window.print();card.classList.remove('active');document.body.classList.remove('print-one');};
 });
 document.querySelector('.print').disabled=false;
}
document.querySelector('form').onsubmit=e=>{e.preventDefault();generate();};
document.querySelector('.print').onclick=()=>window.print();if(origin)generate();
