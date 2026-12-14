import * as T from 'three'
import {SKILLS,type Game,type GameEvent} from '../sim'
import {wrap,clamp} from '../sim/geometry'
import {icon,glyph,scrub} from './art'
import {ISLANDS} from '../level'
const skills=['q','e','r'] as const
const short=(n:number)=>Math.round(n)
const label=(el:Element,s:string|number)=>{const value=''+s;if(el.textContent!==value)el.textContent=value}
const ratio=(n:number,m:number)=>100*clamp(n/m,0,1)
const fill=(el:HTMLElement,n:number,m:number)=>{el.style.width=ratio(n,m).toFixed(2)+'%'}
type Floater={node:HTMLElement,pos:T.Vector3,born:number,seed:number}

export class Hud{
  root:HTMLElement
  private els:Record<string,HTMLElement>={}
  private v=new T.Vector3()
  private bars=new Map<number,HTMLElement>()
  private drops:Floater[]=[]
  private messages:{until:number;type:string;node:HTMLElement}[]=[]
  private step=0
  private storyUntil=0
  private lastHint=''
  private warning=0
  private lastStep=-1
  constructor(parent:HTMLElement){
    const host=document.createElement('div')
    this.root=host
    host.className='hud'
    host.innerHTML=`
    <div id="pain"></div>
    <section class="vitals">
     <div class="crest">${icon('sigil')}<i id="xp"></i></div>
     <div class="condition">
       <div class="name"><b>리시아</b><span id="level"></span></div>
       <div class="bar hp"><i id="hp"></i><span id="health"></span></div>
       <div class="bar mp"><i id="mp"></i><span id="mana"></span></div>
       <div class="bar energy"><i id="st"></i></div>
     </div>
    </section>
    <div id="compass">
      <div id="zone"></div><div class="track"><b id="needle">${icon('jewel')}</b>
      ${['북','동','남','서'].map((s,i)=>`<span id="north${i}">${s}</span>`).join('')}</div>
      <div id="bearing" hidden><i id="azimuth"></i><small id="towards"></small></div>
    </div>
    <div class="boss" id="boss" hidden><strong id="bossName"></strong><div class="bossTrack"><i id="bossLife"></i><span></span></div><small id="phase"></small></div>
    <section class="objective">
      <h3>${icon('star')}<span id="chapter"></span></h3>
      <p id="questText"></p>
      <div id="crystals">${[0,1,2].map(i=>icon('jewel','stone'+i)).join('')}</div>
    </section>
    <section id="worldUI">
     <div id="mark" hidden><div class="markPin">${icon('star')}</div><small id="distance"></small></div>
     <div id="focus" hidden>${icon('lock')}</div>
     <div id="numbers"></div>
    </section>
    <div id="loot"></div>
    <div id="skillName"></div>
    <div id="story"></div>
    <div id="hint"></div>
    <div class="skillset">
      <div class="sidePot" id="potion"><div>${icon('potion')}<b id="nPot"></b></div>${glyph('G')}</div>
      ${skills.map(k=>`<div class="skill ${k}" id="s${k}"><div class="medal">${icon(k)}<i></i><b></b></div>${glyph(k.toUpperCase())}<span>${SKILLS[k].name}</span></div>`).join('')}
      <div class="sidePot" id="flight"><div>${icon('wing')}</div>${glyph('F')}</div>
    </div>
    <div id="trail"><span>${glyph('N')}별지도</span><span>${glyph('I')}장비</span><span>${glyph('C')}별옷</span><span>${glyph('Esc')}메뉴</span></div>
    <div id="viewHint"></div>`
    for(const el of host.querySelectorAll<HTMLElement>('[id]'))this.els[el.id]=el
    parent.append(host)
  }
  private note(type:string,text:string,time:number){
    const node=document.createElement('div')
    node.innerHTML=icon(type==='checkpoint'?'save':type==='pickup'?'bag':type==='level'?'wing':'star')+`<span>${scrub(text)}</span>`
    if(type==='checkpoint')node.querySelector('span')!.prepend('기록 지점 ')
    this.els.loot.prepend(node)
    this.messages.push({node,type,until:time+3.6})
    if(this.messages.length>3)this.messages.shift()?.node.remove()
  }
  private announce(txt:string,now:number){
    this.storyUntil=now+4.37
    this.els.story.textContent=txt
  }
  private transient(ev:GameEvent,game:Game){
    const time=game.time
    if(ev.type==='story'&&ev.text)this.announce(ev.text,time)
    else if(ev.text&&!(ev.type==='toast'&&ev.text.includes('Space')&&game.objective.hint.includes('Space')))this.note(ev.type,ev.text,time)
    if((ev.type==='hit'||ev.type==='hurt'||ev.type==='heal')&&ev.amount){
      const node=document.createElement('strong')
      node.className='value '+ev.type+(ev.type==='hit'&&ev.variant?' critical':'')
      node.textContent=(ev.type==='heal'?'+':'')+Math.round(ev.amount)
      const pos=ev.pos.clone()
      if(ev.type==='hit'){
        const target=game.enemies.find(v=>v.id===ev.enemy)
        if(target)pos.copy(target.pos).y+=target.height
        pos.y+=.19
      }else pos.y+=1.73
      this.els.numbers.append(node)
      this.drops.push({node,pos,born:time,seed:this.step++})
      if(ev.type==='hurt')this.warning=time+.32
    }
    const skill=ev.type==='q'||ev.type==='e'||ev.type==='r'?SKILLS[ev.type].name:
      ev.type==='perfect'?'간파':ev.type==='counter'?'흘려보내기':ev.type==='guard'?'방어':''
    if(skill){
      const node=this.els.skillName
      node.textContent=skill
      this.lastStep=time
    }
  }
  private project(pos:T.Vector3,cam:T.PerspectiveCamera,h=0){
    const v=this.v.copy(pos)
    v.y+=h
    v.applyMatrix4(cam.matrixWorldInverse)
    const behind=v.z>=-.015
    v.z=Math.min(-.01,v.z)
    v.applyMatrix4(cam.projectionMatrix)
    if(behind){v.y=0;v.x=v.x<0?-2:2;v.z=2}
    return v
  }
  private pin(el:HTMLElement,pos:T.Vector3,cam:T.PerspectiveCamera,h=0){
    const v=this.project(pos,cam,h)
    const show=v.z<1&&Math.abs(v.x)<1.05&&Math.abs(v.y)<1.06
    el.hidden=!show
    if(show){
      el.style.left=(v.x+1)*50+'%'
      el.style.top=(1-v.y)*50+'%'
    }
  }
  private damage(cam:T.PerspectiveCamera,now:number){
    for(let i=this.drops.length-1;i>=0;i--){
      const f=this.drops[i],t=now-f.born
      if(t>.97||t<0){f.node.remove();this.drops.splice(i,1);continue}
      this.pin(f.node,f.pos,cam)
      const x=Math.cos(f.seed*8.19)*(1.74+t*3)
      f.node.style.transform='translate('+x+'rem,'+(-t*6.1-1.28)+'rem) scale('+(.94+.31*Math.exp(-t*5))+')'
      f.node.style.opacity=String(Math.min(1,4.23*(.97-t)))
    }
    for(let i=this.messages.length-1;i>=0;i--){
      const a=this.messages[i]
      if(now>a.until||a.until>now+4){a.node.remove();this.messages.splice(i,1)}
      else a.node.style.opacity=String(Math.min(1,3*(a.until-now)))
    }
  }
  private aim(g:Game,camera:T.PerspectiveCamera,yaw:number){
    const e=this.els,actor=g.player
    for(const [id,el] of this.bars)if(!g.enemies.some(o=>o.id===id&&o.hp)){
      el.remove();this.bars.delete(id)
    }
    for(const enemy of g.enemies){
      if(!enemy.hp||enemy.kind==='boss')continue
      let bar=this.bars.get(enemy.id)
      if(!bar){
        bar=document.createElement('div')
        bar.className='foe'
        bar.innerHTML='<span></span><div><i></i></div>'
        e.worldUI.append(bar);this.bars.set(enemy.id,bar)
      }
      label(bar.firstElementChild!,enemy.name)
      this.pin(bar,enemy.pos,camera,enemy.height+1.23)
      bar.classList.toggle('ward',enemy.barrier>0)
      fill(bar.querySelector('i')!,enemy.hp,enemy.maxHp)
    }
    if(g.lock)this.pin(e.focus,g.lock.pos,camera,g.lock.height)
    else e.focus.hidden=true
    const o=g.objective
    const dest=o.target
    const mainTarget=dest&&(!g.combat||o.marker==='별인')
    const b=g.boss
    e.boss.hidden=!b
    e.compass.hidden=!!b
    if(b){
      label(e.bossName,b.name)
      label(e.phase,b.barrier?'별의 결계':b.stage===2?'제2악장':'제1악장')
      fill(e.bossLife,b.hp,b.maxHp)
    }else{
      const theta=dest?Math.atan2(dest.x-actor.pos.x,dest.z-actor.pos.z):yaw
      const centre=clamp(wrap(yaw-theta)/1.16,-1,1)
      e.needle.style.left=50+46*centre+'%'
      e.needle.hidden=!dest
      for(let i=0;i<4;i++){
        const el=e['north'+i],v=wrap(yaw-Math.PI+i*Math.PI/2)/1.16
        el.hidden=Math.abs(v)>1
        if(!el.hidden)el.style.left=50+46*v+'%'
      }
    }
    if(!mainTarget){e.mark.hidden=true;return}
    const ring=o.marker.includes('고리')
    const dist=actor.pos.distanceTo(dest)
    if(dist<(o.marker==='별인'?1.8:3.35)){e.mark.hidden=true;return}
    const v=this.project(dest,camera,ring?0:1.67)
    const x=clamp(v.x,-.907,.91),y=clamp(v.y,-.52,.57)
    e.mark.hidden=false
    const inside=v.z<1&&Math.abs(v.x)<.92&&v.y>-.53&&v.y<.58
    const arrow=inside?'':v.x<-.9?'◂ ':v.x>.9?'▸ ':v.y>0?'▴ ':'▾ '
    // Avoid projecting a distant objective onto the player's hair or cape.
    let left=(x+1)*50,top=(1-y)*50
    const head=this.project(actor.pos,camera,1.86)
    const headX=(1+head.x)*50,headY=(1-head.y)*50
    if(Math.abs(left-headX)<(actor.flying?10:6)&&top>headY-9&&top<85){
      if(headY>27)top=headY-9
      else left=clamp(headX+14,6,94)
    }
    e.mark.style.left=left+'%'
    e.mark.style.top=top+'%'
    const height=dest.y-actor.pos.y
    label(e.distance,arrow+(dist>32?o.marker+'　':'')+short(dist)+' m'+(height>4?' ↑':height< -4?' ↓':''))
    e.mark.classList.toggle('rail',!inside)
    e.mark.classList.toggle('hoop',!!ring&&!!inside)
  }
  update(g:Game,events:readonly GameEvent[],cam:T.PerspectiveCamera,yaw:number,pointerHint:boolean,pin=-1){
    const p=g.player,e=this.els,now=g.time
    for(const event of events)this.transient(event,g)
    label(e.level,'Lv. '+p.level)
    fill(e.hp,p.hp,p.maxHp);fill(e.mp,p.mp,p.maxMp);fill(e.st,p.stamina,p.maxStamina)
    e.xp.style.setProperty('--xp',ratio(p.xp,p.nextXp)+'%')
    label(e.health,Math.ceil(p.hp)+' / '+p.maxHp)
    label(e.mana,Math.ceil(p.mp)+' / '+p.maxMp)
    label(e.chapter,g.objective.title);label(e.questText,g.objective.text.replace(/ (\/) /g,'\u00a0$1\u00a0'))
    label(e.zone,ISLANDS[g.arena]?.name||'운해의 하늘길')
    e.crystals.hidden=!g.wings
    if(g.wings)for(let i=0;i<3;i++)e.crystals.children[i].classList.toggle('held',!!(g.journey.stones&(1<<(i+2))))
    const nextHint=g.objective.hint
    if(this.lastHint!==nextHint){
      this.lastHint=nextHint
      e.hint.innerHTML=nextHint.split('　').map(s=>'<span>'+scrub(s)+'</span>').join(' ')
    }
    e.pain.style.opacity=String(Math.max(0,(.28-p.hp/p.maxHp)*1.23,2.23*(this.warning-now)))
    e.story.classList.toggle('present',this.storyUntil>now)
    e.skillName.style.opacity=String(this.lastStep>=0?clamp((this.lastStep+1.12-now)*3,0,1):0)
    for(const k of skills){
      const el=e['s'+k],s=SKILLS[k],cd=p.cooldown[k]
      const seconds=cd>1?Math.ceil(cd):(Math.ceil(cd*10)*.1).toFixed(1)
      el.style.setProperty('--left',ratio(cd,s.cooldown)+'%')
      el.classList.toggle('low',p.mp<s.cost)
      el.classList.toggle('cooling',!!cd)
      el.classList.toggle('casting',p.action===k)
      label(el.querySelector('b')!,cd?seconds:'')
    }
    e.potion.classList.toggle('cooling',!!p.potionCooldown||!p.potions)
    label(e.nPot,p.potionCooldown?Math.ceil(p.potionCooldown)+'s':p.potions)
    e.flight.classList.toggle('active',p.flying||p.gliding)
    e.flight.classList.toggle('locked',!g.wings)
    e.viewHint.hidden=!pointerHint
    if(pointerHint)label(e.viewHint,'클릭으로 시점 고정')
    this.aim(g,cam,yaw)
    e.bearing.hidden=pin<0||g.combat
    if(pin>=0&&!g.combat){
      const target=ISLANDS[pin],x=target.x-p.pos.x,z=target.z-p.pos.z
      const dir=wrap(yaw-Math.atan2(x,z))
      e.azimuth.style.transform='rotate('+dir+'rad)'
      label(e.towards,target.name+'　'+short(Math.hypot(x,z))+' m')
    }
    e.story.classList.toggle('overture',!!g.boss)
    if(this.storyUntil>now)e.compass.hidden=true
    this.damage(cam,now)
    this.root.classList.toggle('victory',g.state==='victory')
    this.root.classList.toggle('fallen',!p.hp)
  }
}
