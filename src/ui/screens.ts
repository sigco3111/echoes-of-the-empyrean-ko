import {action,act,circle,glyph,icon,key,option,rule,scrub,time,top} from './art'
import {ITEMS,SKILLS,type Game,type SaveSummary} from '../sim'
import type {Director} from '../render/director'
import type {Look} from '../hero'
import type {Prefs} from '../profile'
import emblem from '../art/emblem.svg'

const labels={
  hair:['월백의 물결','창공의 꼬리','별직조'], poses:['고요한 맹세','검의 자세','날개 펴기','승리의 기도'],
  palette:['월백','땅거미','아지랑이'],lighting:['별빛','노을빛','달밤']
}
const palettes={
  hair:['#f5e5d6','#cddeff','#d6a170','#9b4971','#693c30','#212039'],
  skin:['#ffe6dc','#ffdcc8','#f1b694','#c58765','#97593b','#683b29'],
  eyes:['#3898ac','#4354a1','#35806e','#a7702a','#7a4278','#67382a'],
  cloth:['#172856','#0d5555','#6a1537','#382662','#242328','#d2c7b7']
}
const colorNames={
  hair:['월백','빙은','꿀빛','등홍','밤색','밤곤'],
  skin:['백도','상아','살구','밀빛','호박','갈색'],
  eyes:['벽운','유리','비취','금차','자연','솔개'],
  cloth:['군청','공작','심홍','창포','흑요','백금']
}
const titleMark=`<h1 class="wordmark"><img src="${emblem}" alt="천궁의 잔향"><span>Echoes of the Empyrean</span></h1>`
const duration=(t:number)=>Math.floor(t/60)+'분 '+Math.floor(t%60)+'초'
const titleCmd=(id:string,l:string,em=false)=>act(id,l,icon('star')+'<b>'+l+'</b>'+icon('star'),'titleCmd'+(em?' active':''))
export function title(save:SaveSummary|null,p:Prefs){
  return `<div class="opening scene">
   <section class="titles">
    ${titleMark}
    <nav aria-label="타이틀">
      ${save?titleCmd('continue','이어하기',true):''}
      ${titleCmd('new','여행 시작',!save)}
      ${titleCmd('atelier','별옷의 방')}
      ${titleCmd('settings','환경 설정')}
    </nav>
    ${save?`<p class="lastSave">Lv. ${save.level}　${scrub(save.checkpoint)}　${time(save.elapsed)}${save.cleared?'　클리어 완료':''}</p>`:''}
   </section>
   <div class="minor">${circle('sound',p.muted?'음소거 해제':'음소거',p.muted?'mute':'sound')}${circle('controls','조작 방법','keys')}${circle('full','전체 화면 전환','full')}</div>
  </div>`
}
const range=(cmd:string,name:string,value:number,min=0,max=100,step=1,suffix='')=>
 `<label class="slider"><span>${name}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-range="${cmd}" aria-label="${name}"><output>${value}${suffix}</output></label>`
function chooser(label:string,id:string,items:string[],selected:number){
  return `<div class="row"><span>${label}</span><div class="variants">
    ${act(id+'-','이전'+label,icon('left'))}<b>${items[selected]}</b>${act(id+'+','다음'+label,icon('right'))}
    </div></div>`
}
function colour(label:string,id:keyof typeof palettes,l:Look){
  const slots=palettes[id].map((c,i)=>`<button type="button" class="sample" aria-pressed="${l[id]===c}" aria-label="${label}・${colorNames[id][i]}" title="${colorNames[id][i]}" data-cmd="tint:${id}:${c}" style="--tint:${c}"></button>`).join('')
  return `<div class="row"><span>${label}</span><div class="pigments">${slots}</div></div>`
}
const wardrobeTabs=['외관','얼굴','감상']
export function viewer(l:Look,tab:number,cam:Director['viewer'],starting:boolean,preset:number){
  const panel=tab===0?`
      <div class="row"><span>차림</span><div class="opts">${labels.palette.map((n,i)=>option('preset:'+i,n,i===preset)).join('')}</div></div>
      ${chooser('헤어스타일','hair',labels.hair,l.hairStyle)}
      ${colour('머리색','hair',l)}${colour('눈동자','eyes',l)}${colour('피부','skin',l)}${colour('의상','cloth',l)}`:
    tab===1?`
      ${range('face:jaw','윤곽',Math.round(l.jaw*100),-100)}
      ${range('face:eyeSize','눈 크기',Math.round(l.eyeSize*100),-100)}
      ${range('face:nose','콧대',Math.round(l.nose*100),-100)}
      ${colour('눈동자','eyes',l)}${colour('피부','skin',l)}`:`
      ${chooser('조명','light',labels.lighting,cam.light)}
      ${chooser('포즈','pose',labels.poses,cam.pose)}
      ${range('portraitZoom','확대',Math.round(cam.zoom*100),0,110)}
      <div class="row"><span>시점</span><div class="opts">${['정면','옆모습','뒷모습'].map((n,i)=>option('angle:'+i,n,Math.cos(cam.yaw+i*Math.PI/2)>.999)).join('')}</div></div>
      <div class="row"><span>촬영</span>${key('capture','이미지 저장','J')}</div>`
  return `<div class="viewer scene">
     <div class="chapter">${icon('sigil')}${top('Celestial Atelier',starting?'성기사 선택':'별옷의 방')}</div>
     <aside class="editor sidePanel">
       <header>${top('Lucia','성기사 리시아')}${circle('restoreLook','초기 모습으로','reset')}</header>
       <nav class="tabs">${wardrobeTabs.map((n,i)=>option('page:'+i,n,i===tab)).join('')}</nav>
       <div class="wardrobe">${panel}</div>
       ${action('commit',starting?'이 모습으로 출발':'이 모습 저장')}
     </aside>
     <nav class="poseNav">
       ${act('portrait','얼굴 확대',icon('face')+'얼굴')}
       ${act('body','전신 보기',icon('body')+'전신')}
       <i></i>
       ${act('angle:0','정면 보기',icon('rotate')+'정면')}
       ${act('pose+','다음 포즈',icon('wing')+'포즈')}
       ${act('light+','조명 변경',icon('star')+'조명')}
     </nav>
     <footer class="tips">${key('back','돌아가기','Esc')}<span>드래그로 회전, 휠로 확대</span>${key('hide','표시 숨기기','H')}</footer>
  </div>`
}
const split=(code:string,name:string,options:string[],index:number)=>`<div class="row"><span>${name}</span><div class="opts">${options.map((n,i)=>option('setting:'+code+':'+i,n,i===index)).join('')}</div></div>`
export function settings(p:Prefs,software:boolean){
  return overlay('Options','환경 설정',`
   <div class="preferences">
    ${split('quality','화질',['높음','중간','낮음'],['high','medium','low'].indexOf(p.quality))}
    ${split('dynamic','동적 해상도',['끄기','켜기'],+p.dynamic)}
    ${split('shake','화면 흔들림',['끄기','켜기'],+p.shake)}
    ${split('autoLock','마우스 시점 고정',['끄기','켜기'],+p.autoLock)}
    ${range('sensitivity','시점 감도',Math.round(p.sensitivity*100),25,250,5)}
    ${rule()}
    ${range('master','전체 음량',Math.round(p.master*100))}
    ${range('sound','효과음',Math.round(p.sound*100))}
    ${split('muted','음소거',['끄기','켜기'],+p.muted)}
    ${software?'<p class="slowNotice">동작이 무거우면 브라우저의 그래픽 가속을 켜 주세요.</p>':''}
    <div class="panelFoot">${key('full','전체 화면','F10')}${act('archive','세이브 옮기기',icon('star')+'세이브 옮기기','transfer')}${key('back','닫기','Esc')}</div>
   </div>`,'options')
}
export function overlay(subtitle:string,title:string,body:string,css=''){
  return `<section class="shade"><article class="dialog ${css}" role="dialog" aria-modal="true" aria-label="${title}">${circle('back','돌아가기','close')}${top(subtitle,title)}${body}</article></section>`
}
export function controls(){
  const group=(lbl:string,rows:string[][])=>`<section><h3>${lbl}</h3>${rows.map(([k,n])=>`<div><span>${n}</span>${glyph(k)}</div>`).join('')}</section>`
  return overlay('Controls','조작 방법',`
   <div class="manual">
    ${group('이동과 비행',[
      ['W A S D','이동'],['Z 길게 누르기','걷기'],['마우스 / ← ↑ ↓ →','시점 이동'],['휠','카메라 거리'],['Shift','회피 / 길게 눌러 질주'],
      ['Space','점프 / 길게 눌러 활공'],['F','비행 전환'],['Space / X','비행 중 상승 / 하강']
    ])}
    ${group('전투',[
      ['왼쪽 클릭','일반 공격 / 길게 눌러 연격'],['오른쪽 클릭','방어 / 직전 방어로 반격'],['Tab','록온 / 해제'],['Shift','직전 회피로 반격 기회'],
      ['Q',SKILLS.q.name+' 돌진'],['E',SKILLS.e.name+' 범위 공격·회복'],['R',SKILLS.r.name+' 별의 비'],['G','별이슬로 체력 회복']
    ])}
    ${group('메뉴',[
      ['I','장비와 소지품'],['C','별옷의 방'],['N','별지도와 기억'],['P','포토 모드'],['H','화면 표시 전환'],['J','이미지 저장'],['M','음소거'],['F10','전체 화면'],['Esc','메뉴 / 돌아가기']
    ])}
   </div><p class="footnote">비행은 백환의 참배길에서 해금됩니다. 시점을 고정하지 않으면 가운데 버튼 드래그로도 회전할 수 있습니다.</p>
   ${key('back','돌아가기','Esc')}`,'help')
}
export function pause(game:Game){
 const actions=[['back','모험으로 돌아가기'],['items','장비와 소지품'],['chart','별지도와 기억'],['atelier','별옷의 방'],['photo','포토 모드']]
 if(game.cleared)actions.push(['rematch','종지기에게 재도전'])
 actions.push(['controls','조작 방법'],['settings','환경 설정'],['save','진행 저장'],['home','타이틀로'])
 return overlay('Respite','여행 기록',`
   <p class="summary">${game.checkpoint}　／　Lv. ${game.player.level}　／　${time(game.elapsed)}</p>
   ${rule('sigil')}
   <nav class="rest">${actions.map(([k,v])=>titleCmd(k,v)).join('')}</nav>`,game.cleared?'pauseMenu afterBell':'pauseMenu')
}
export function inventory(game:Game,slot:'blade'|'charm',selected:string){
  const p=game.player,item=ITEMS[selected],equipped=p.equipped[slot],old=ITEMS[equipped]
  const stat=(n:string,v:number,b:number,suffix='')=>{
    const d=v-b
    return `<span>${n}<b>${v}${suffix}</b>${d?`<em class="${d<0?'minus':''}">${d<0?'':'+'}${d}</em>`:''}</span>`
  }
  return `<div class="inventory scene">
    <div class="chapter">${icon('charm')}${top('Relics','장비와 소지품')}</div>
    <aside class="ledger sidePanel">
     <header>${top('Lv. '+p.level+'　Lucia','성기사 리시아')}<span>경험치 ${p.xp} / ${p.nextXp}</span></header>
     <div class="stats">${stat('공격',p.attack+item.attack-old.attack,p.attack)}${stat('방어',p.defense+item.defense-old.defense,p.defense,'%')}${stat('최대 HP',p.maxHp+item.hp-old.hp,p.maxHp)}</div>
     <nav class="tabs">${option('slot:blade','성검',slot==='blade')}${option('slot:charm','호부',slot==='charm')}</nav>
     <div class="bag">${p.inventory.filter(id=>ITEMS[id].slot===slot).map(id=>`<button class="relic" data-cmd="choose:${id}" aria-pressed="${id===selected}">${icon(slot)}${ITEMS[id].name}<small>${id===equipped?'장착 중':''}</small></button>`).join('')}</div>
     <div class="inscription"><strong>${item.name}</strong><p>${item.description}</p></div>
     ${selected===equipped?`<p class="worn">${icon('star')} 장착 중</p>`:action('equip','장착하기')}
     <div class="row potions">${icon('potion')}별이슬 ×${p.potions}<small>HP 48% 회복</small>${key('drink','사용','G')}</div>
    </aside>
    <footer class="tips">${key('back','돌아가기','Esc')}<span>드래그로 회전</span></footer>
  </div>`
}
export function photo(cam:Director['photo']){
 return `<div class="photo scene">
   <div class="chapter">${icon('camera')}${top('Photograph','포토 모드')}</div>
   <aside class="lens sidePanel">
    ${range('fov','화각',Math.round(cam.fov),16,78)}
    ${range('height','주시점 높이',Math.round(cam.height*100),8,240,1)}
    <div class="row"><span>배경 흐림</span><div class="opts">${['끔','약','강'].map((l,i)=>option('aperture:'+i,l,cam.aperture===i)).join('')}</div></div>
    ${action('capture','이미지 저장')}
   </aside>
   <footer class="tips">${key('back','돌아가기','Esc')}<span>드래그로 회전, 휠로 확대</span>${key('hide','표시 숨기기','H')}</footer>
 </div>`
}
export function death(g:Game){
  return `<section class="loss scene"><div>${icon('wing')}${top('Fallen Star','별은 다시 떠오른다')}<p>${scrub(g.checkpoint)}부터 다시 시작</p>${action('retry','재도전')}${act('home','타이틀로','타이틀로','quiet')}</div></section>`
}
export function ending(g:Game){
  return `<div class="ending scene">
   <section><div class="lastLine"><span>"돌아오셨어요, 리시아."</span></div>
   <div class="closing">${icon('sigil')}${top('Journey Complete','천궁의 잔향')}${rule()}
    <p>이별을 알리던 종이 오늘은 귀환을 알리고 있다.</p>
    <div class="results"><b>향석 ${g.stones} / 3</b><b>Lv. ${g.player.level}</b><b>${duration(g.elapsed)}</b></div>
    <nav>${action('roam','깨어난 하늘을 누비기')}${act('retry','종지기에게 재도전','종지기에게 재도전','quiet')}${act('home','타이틀로','타이틀로','quiet')}</nav></div></section>
   </div>`
}
export function confirmRematch(){
  return overlay('The Last Guardian','종지기에게 다시 도전할까요',`
    <p class="confirm">기록을 갱신하고 종루에서 다시 시작합니다.<br>모은 향석과 편지는 남습니다.<br>종지기에게서 얻은 경험치와 성검은<br>다시 승리하면 돌아옵니다.</p>
    ${action('toBell','종루로 향하기')}${act('back','그만두기','그만두기','quiet')}`,'confirmNew')
}
export function confirmNew(){
  return overlay('New Journey','새 여행을 시작할까요',`
    <p class="confirm">현재 모험 기록은 새 기록으로 대체됩니다.<br>성기사 외관은 이어집니다.</p>
    ${action('start','새 여행 시작')}${act('back','그만두기','그만두기','quiet')}`,'confirmNew')
}

function archiveLabel(save:SaveSummary){
  return '<b>'+scrub(save.checkpoint)+'</b>　Lv. '+save.level+'　'+time(save.elapsed)+
    '<br>향석 '+save.stones+' / 3　'+(save.cleared?'클리어 완료':save.wings?'비행 가능':'출발')
}
export function archive(save:SaveSummary|null,title:boolean){
  const summary=save?archiveLabel(save):'아직 모험 기록이 없습니다'
  const buttons=(save?titleCmd('exportRecord','기록 내보내기'):'')+
    (title?titleCmd('readRecord','파일 선택')+'<input id="recordFile" type="file" accept=".json,application/json" aria-label="여행 기록" hidden>':'')
  return overlay('Journey archive','세이브 옮기기',
    '<p class="summary">'+summary+'</p>'+rule('sigil')+
    '<nav class="rest">'+buttons+'</nav>'+
    '<p class="footnote">여행 진행과 성기사 외관을 함께 저장합니다.<br>'+
    (title?'읽어 들이기 전에 파일 내용을 확인할 수 있습니다.':'읽기는 타이틀의 환경 설정에서 할 수 있습니다.')+
    '</p>'+key('back','돌아가기','Esc'),'records')
}
export function confirmRecord(save:SaveSummary,current:SaveSummary|null){
  return overlay('Journey archive','기록 확인',
    '<p class="summary">'+archiveLabel(save)+'</p>'+rule('sigil')+
    (current?'<p class="confirm">현재 기록('+scrub(current.checkpoint)+'　Lv. '+current.level+')와<br>성기사 외관이 덮어씌워집니다.</p>':
    '<p class="confirm">이 기기의 성기사 외관을 갱신하고,<br>여행 기록을 저장합니다.</p>')+
    action('installRecord','이 기록 불러오기')+
    '<div class="footnote">'+key('back','그만두기','Esc')+'</div>','confirmNew records')
}

