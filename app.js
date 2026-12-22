const $=id=>document.getElementById(id),panel=$('panel'),modal=$('modal'),field=$('field');
function show(title,body){$('heading').textContent=title;panel.innerHTML=body;if(!modal.open)modal.showModal();modal.scrollTop=0}
function link(url,name){let a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=name;panel.append(a)}
const spots=[['Stage 1','꽃언덕',17,30],['Stage 2','메인 무대',51,29],['Stage 3','야외 무대',85,35],['Booth','참여 부스',16,83],['Info','안내 부스',50,96],['Lounge','감상 공간',85,85]];
spots.forEach(([label,name,x,y],i)=>{
let b=document.createElement('button');b.className='spot';b.style.cssText='left:'+x+'%;top:'+y+'%';b.innerHTML='<b>'+label+'</b>';b.setAttribute('aria-label',label+' '+name);
b.onclick=()=>{show(name,'');if(i<3){if(programs[i])link(programs[i],'작품 보러 가기');else panel.textContent='작품 공개를 준비하고 있어요.'}
if(i===3)panel.innerHTML=document.querySelector('nav').innerHTML;
if(i===4)panel.innerHTML='<p>푸른 깃발이 있는 언덕부터 피크닉 자리까지, 여섯 곳을 자유롭게 둘러보세요.</p><p>참여 부스에서 보물을 찾거나 사진을 남기고 추천 링크를 교환할 수 있어요.</p>';
if(i===5){panel.innerHTML='<p>다시 보고 싶은 무대를 골라 보세요.</p>';spots.slice(0,3).forEach((s,j)=>{let a=document.createElement('button');a.textContent=s[1];a.onclick=()=>field.children[j].click();panel.append(a)})}};field.append(b)});
const view=document.querySelector('main');view.scrollLeft=(view.scrollWidth-view.clientWidth)/2;
let found=new Set();try{found=new Set(JSON.parse(localStorage.springFound||'[]'))}catch{}
function hunt(){modal.close();field.querySelectorAll('.gem').forEach(b=>b.remove());$('tip').textContent='꽃과 풀 사이에 숨은 별을 찾아보세요 · '+found.size+' / 5';
if(found.size===5){show('다섯 별을 모았어요','<canvas width="900" height="430" id="card"></canvas><button onclick="saveCard()">기념권 저장</button><button onclick="found.clear();remember();hunt()">다시 찾기</button>');paint('Five Stars','꽃밭의 보물 수집가','★★★★★');return}
[[11,22],[65,19],[91,57],[38,61],[57,87]].forEach(([x,y],i)=>{if(found.has(i))return;let b=document.createElement('button');b.className='gem';b.setAttribute('aria-label','숨은 별 '+(i+1));b.textContent='✧';b.style.cssText='left:'+x+'%;top:'+y+'%';b.onclick=()=>{found.add(i);remember();hunt()};field.append(b)})}
function remember(){try{localStorage.springFound=JSON.stringify([...found])}catch{}}
const colors=['#cbe8f8','#ffea9f','#fffef4'];
function paint(title,sub,no){let c=$('card'),g=c.getContext('2d');g.fillStyle=colors[Math.floor(Math.random()*3)];g.fillRect(0,0,900,430);g.strokeStyle='#4c7997';g.lineWidth=2;g.setLineDash([7,7]);g.strokeRect(20,20,860,390);g.fillStyle='#254d66';g.textAlign='center';['2027   ·   SPRING FESTIVAL',title,sub,no].forEach((s,i)=>{g.font=['25px Georgia','italic 82px Georgia','31px sans-serif','24px Georgia'][i];g.fillText(s,450,[88,202,288,362][i],800)})}
function saveCard(){let a=document.createElement('a');a.download='spring-2027.png';a.href=$('card').toDataURL();a.click()}
function photo(){show('포토부스','<p>사진 1~4장을 골라 주세요. 빈칸은 선택한 사진으로 반복해 채워요. 사진은 기기 안에서만 처리됩니다.</p><input type="file" aria-label="사진 선택" id="photos" multiple accept="image/*"><div id="frames"></div><canvas width="720" height="1020" id="card"></canvas><p id="status" role="status"></p><button id="save" class="gold" disabled onclick="saveCard()">네컷 사진 저장</button>');
let imgs=[],frame=0,c=$('card'),g=c.getContext('2d'),save=$('save'),status=$('status'),frames=$('frames'),seq=0;
function draw(){g.fillStyle=colors[frame];g.fillRect(0,0,720,1020);g.textAlign='center';g.fillStyle='#315878';g.font='italic 41px Georgia';g.fillText('Let’s love even more.',360,67);
for(let i=0;i<4;i++){let x=32+336*(i%2),y=104+397*Math.floor(i/2),w=320,h=381;g.fillStyle='#ffffffb0';g.fillRect(x,y,w,h);if(imgs.length){let img=imgs[i%imgs.length],s=Math.max(w/img.width,h/img.height);g.drawImage(img,(img.width-w/s)/2,(img.height-h/s)/2,w/s,h/s,x,y,w,h)}else{g.fillStyle='#8eb3c4';g.fillText('✿',x+160,y+205)}}
g.fillStyle='#315878';g.font='27px Georgia';g.fillText('✿    SPRING FESTIVAL    ·    2027    ✿',360,963);[...frames.children].forEach((b,i)=>b.classList.toggle('active',i===frame))}
;['하늘','레몬','크림'].forEach((text,i)=>{let b=document.createElement('button');b.textContent=text;b.style.background=colors[i];b.onclick=()=>{frame=i;draw()};frames.append(b)});draw();
$('photos').onchange=async e=>{let id=++seq;save.disabled=true;status.textContent='사진을 불러오는 중…';try{let batch=[];for(let f of [...e.target.files].slice(0,4)){let img=new Image();img.src=URL.createObjectURL(f);try{await img.decode();batch.push(img)}finally{URL.revokeObjectURL(img.src)}}if(seq!==id)return;imgs=batch;draw();status.textContent=e.target.files.length>4?'앞의 네 장을 사용했어요.':'';save.disabled=!imgs.length}catch{status.textContent='사진을 열 수 없어요. JPG나 PNG로 다시 골라 주세요.'}}}
function ticket(){show('티켓 매표소','<p>좋아하는 연성 하나를 건네고<br>누군가가 추천한 작품을 받아 가세요.</p><form id="pay"><input type="url" required maxlength="500" aria-label="추천 작품 링크" placeholder="https://…" id="url"><p>포스타입 · X 썰과 타래 · 유튜브 · 픽시브 · 블로그<br>제출·수령 링크와 발권 시각, 번호가 운영자에게 기록됩니다. 공개 원문만 보내 주세요. 검토 후 다른 방문자에게 공유됩니다.</p><button class="gold">링크로 발권하기</button></form><p id="result" role="status"></p>');
let form=$('pay'),out=$('result');if(!API)out.textContent='미리보기 모드 · 링크는 전송되지 않으며 기념 티켓만 발급됩니다.';
form.onsubmit=async e=>{e.preventDefault();let url=clean($('url').value);if(!url){out.textContent='지원하는 사이트의 https 공개 게시물 주소를 확인해 주세요.';return}
let btn=form.querySelector('button');btn.disabled=true;out.textContent='발권 중…';try{let data=API?await (await fetch(API,{method:'POST',body:url,credentials:'omit',signal:AbortSignal.timeout(20000)})).json():{};if(API&&!data.ok)throw Error();
const rec=clean(data.url||'');
const item={url:rec,id:API?data.id:'PREVIEW',time:new Date().toISOString(),theme:Math.floor(Math.random()*3)};
if(rec){tickets.unshift(item);persist()}
if(form.isConnected&&modal.open)renderTicket(item);
}catch{out.textContent='발권을 확인하지 못했어요. 다시 제출하면 별도 추천으로 기록될 수 있습니다.'}finally{btn.disabled=false}}}
const key='spring2027.tickets.v3';
let tickets=[],saved=true;
try{tickets=JSON.parse(localStorage.getItem(key)||'[]').filter(t=>clean(t.url)&&typeof t.id==='string')}catch{saved=false}
function persist(){try{localStorage.setItem(key,JSON.stringify(tickets));saved=true}catch{saved=false}}
function action(parent,label,fn){let b=document.createElement('button');b.textContent=label;b.onclick=fn;parent.append(b);return b}
function msg(t,parent=panel){let p=document.createElement('p');p.textContent=t;parent.append(p);return p}
function drawLove(item){
let c=$('card'),g=c.getContext('2d'),u=item.url?new URL(item.url).href:'';
g.fillStyle=colors[item.theme]||colors[0];g.fillRect(0,0,1260,540);g.strokeStyle='#668aa1';g.lineWidth=2;g.setLineDash([8,8]);g.strokeRect(22,22,1216,496);g.beginPath();g.moveTo(714,24);g.lineTo(714,516);g.stroke();
g.textAlign='center';g.fillStyle='#234e67';
function line(t,font,x,y,w=630){g.font=font;g.fillText(t,x,y,w)}
line('2027    ✿    SPRING FESTIVAL','26px Georgia',368,110);
line('Love Ticket','italic 99px Georgia',368,249);
line('우리 앞으로 더 사랑하자','34px sans-serif',368,332);
line(item.id,'25px monospace',368,436);
if(!u){line(item.id==='PREVIEW'?'PREVIEW':'접수 완료','36px Georgia',974,280,430);return}
const qr=new FestivalQR(0,0);qr.addData(u);qr.make();const n=qr.getModuleCount(),s=Math.floor(438/(n+8)),off=Math.floor(n*s/2);
g.fillStyle='#fff';g.fillRect(756,32,438,438);g.fillStyle='#112b3c';
for(let r=0;r<n;r++)for(let j=0;j<n;j++)if(qr.isDark(r,j))g.fillRect(975-off+j*s,251-off+r*s,s,s);
line(new URL(u).hostname,'21px Georgia',975,501,400)
}
function renderTicket(t){
show('내 티켓','<canvas id="card" width="1260" height="540"></canvas>');
drawLove(t);
action(panel,'티켓 이미지 저장',()=>{let a=document.createElement('a');a.href=$('card').toDataURL();a.download='spring-'+t.id+'.png';a.click()}).className='gold';
if(t.url){
link(t.url,'작품 열기');
let field=document.createElement('input');field.readOnly=true;field.value=t.url;field.setAttribute('aria-label','받은 추천 링크');panel.append(field);
action(panel,'링크 복사',async()=>{try{await navigator.clipboard.writeText(t.url);status.textContent='복사했습니다.'}catch{field.focus();field.select();status.textContent='주소를 길게 눌러 복사해 주세요.'}});
const status=msg(saved?'이 브라우저의 내 티켓에 저장했습니다.':'저장 공간을 사용할 수 없어요. 닫기 전에 이미지를 저장해 주세요.');
}else msg(t.id==='PREVIEW'?'미리보기입니다. 추천 링크와 QR은 실제 연결 후 발급됩니다.':'접수했습니다. 다른 승인 작품이 없어 이번 티켓에는 추천이 없습니다.');
action(panel,'내 티켓 목록',historyBox)
}
function historyBox(){
show('내 티켓','');msg('이 브라우저에 저장된 추천 '+tickets.length+'건 · 브라우저 데이터를 지우면 사라져요.');
tickets.forEach((t,i)=>{let row=document.createElement('div');row.className='entry';panel.append(row);msg(new Date(t.time).toLocaleDateString('ko-KR')+' · '+new URL(t.url).hostname+' · '+t.id,row);action(row,'QR 티켓 보기',()=>renderTicket(t));action(row,'기기에서 삭제',()=>{if(confirm('이 기기에서 해당 티켓을 지울까요? 운영자 기록은 유지됩니다.')){tickets.splice(i,1);persist();historyBox()}})});
if(tickets.length)action(panel,'전체 링크 저장 (.txt)',()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([tickets.map(t=>t.id+'  '+t.time+'\n'+t.url).join('\n\n')],{type:'text/plain;charset=utf-8'}));a.download='spring-links.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000)});
action(panel,'매표소로',ticket)
}
