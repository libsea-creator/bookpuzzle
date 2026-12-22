'use strict';
const main=document.querySelector('#main'); const book=JSON.parse(document.getElementById('book-data').textContent); const n=book.id; const asset=i=>'assets/'+i+'.webp';
let board=[],selected=-1,ended=false,deadline=0,start=0,clock=null;
const LIMIT=50000;
function shuffle(){
 let a=Array.from({length:9},(_,i)=>i);
 do {for(let i=8;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}} while(a.filter((x,i)=>x===i).length>2);
 return a;
}
function begin(){
 clearInterval(clock);ended=false;selected=-1;board=shuffle();
 main.innerHTML='<section class="game"><div class="gameHead"><div><p class="eyebrow">찢어진 편지</p><h1>'+book.name+'</h1><p>두 조각을 차례로 터치하면 위치가 바뀌어요.</p></div><div class="timer"><small>남은 시간</small><strong id="seconds">50</strong><small>초</small></div></div><div class="progress"><div id="bar"></div></div><div class="hintbar"><p>조각 2개를 터치해 위치를 바꾸세요.</p><span>3 × 3</span></div><div class="playarea"><div class="board" role="group" aria-label="책 표지 퍼즐"></div></div><div class="status" id="status" aria-live="polite"></div></section>';
 const grid=main.querySelector('.board');grid.style.aspectRatio=book.ratio;grid.style.setProperty('--ratio',book.ratio);
 for(let i=0;i<9;i++){let button=document.createElement('button');button.className='tile';button.type='button';button.setAttribute('aria-label','퍼즐 '+(i+1)+'번 위치');button.addEventListener('click',()=>pick(i));grid.appendChild(button);}
 draw();start=Date.now();deadline=start+LIMIT;clock=setInterval(tick,80);tick();
}
function draw(){
 let tiles=main.querySelectorAll('.tile');
 board.forEach((piece,i)=>{const t=tiles[i]; t.style.backgroundImage='url("'+asset(n)+'")';t.style.backgroundPosition=(piece%3)*50+'% '+Math.floor(piece/3)*50+'%';t.classList.toggle('selected',i===selected);t.classList.toggle('correct',i===piece);t.setAttribute('aria-pressed',String(i===selected));});
 document.querySelector('#status').textContent='알맞게 놓인 조각 '+board.filter((x,i)=>x===i).length+' / 9';
}
function pick(i){
 if(ended)return;if(Date.now()>=deadline){finish(false);return;}
 if(selected===i){selected=-1;draw();return;}
 if(selected===-1){selected=i;draw();return;}
 [board[selected],board[i]]=[board[i],board[selected]];selected=-1;
 if(board.every((x,j)=>x===j)){finish(Date.now()<deadline);return;}draw();
}
function tick(){
 if(ended)return;const remain=Math.max(0,deadline-Date.now());
 document.querySelector('#seconds').textContent=Math.ceil(remain/1000);document.querySelector('#bar').style.width=remain/LIMIT*100+'%';document.querySelector('.timer').classList.toggle('danger',remain<=10000);
 if(remain===0)finish(false);
}
function finish(success){
 if(ended)return;ended=true;clearInterval(clock);
 const elapsed=Math.min(50,(Date.now()-start)/1000).toFixed(1);
 main.innerHTML='<section class="result '+(success?'':'fail')+'"><div class="symbol">'+(success?'✓':'!')+'</div><h1>'+(success?'미션 성공!':'시간 종료!')+'</h1><p>'+(success?'찢어진 책 표지를 복원했어요!':'50초가 지났어요. 다시 도전해 보세요.')+'</p><img src="'+asset(n)+'" alt="'+book.name+'"><p class="bookname">'+book.name+'</p>'+(success?'<p class="elapsed">완성 시간 '+elapsed+'초</p><div class="confirmation">🎁 행사 운영 선생님에게<br>이 화면을 보여 주세요!</div>':'<button class="primary" id="retry">다시 도전하기</button>')+'</section>';
 if(!success)document.querySelector('#retry').onclick=ready;
}

function ready(){
  clearInterval(clock);ended=true;
  main.innerHTML='<section class="ready"><p class="eyebrow">✦ 찢어진 편지 ✦</p><h1>'+book.name+'</h1><img src="'+asset(n)+'" alt="원래 책 표지"><p class="rules">표지를 잘 기억해 주세요.<br>시작 버튼을 누르면 50초가 흐릅니다.<br>조각 두 개를 터치해 위치를 바꾸세요.</p><button class="primary" id="start">퍼즐 시작 · 50초</button></section>';
  const btn=document.querySelector('#start');
  const preload=new Image();
  btn.disabled=true;btn.textContent='표지 준비 중…';
  preload.onload=()=>{btn.disabled=false;btn.textContent='퍼즐 시작 · 50초';btn.onclick=begin;};
  preload.onerror=()=>{btn.textContent='표지 불러오기 실패';};
  preload.src=asset(n);
}
ready();
