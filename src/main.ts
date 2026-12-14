import './ui/screens.css'
import './ui/hud.css'
import {Renderer,type Mode} from './render'
import {Game,ITEMS,type GameEvent,type Controls,type Slot} from './sim'
import {Soundtrack,type AudioScene} from './audio'
import {initialLook,type Look} from './hero'
import {type Prefs,loadPrefs,storePrefs,loadLook,storeLook,templates} from './profile'
import * as screen from './ui/screens'
import {Hud} from './ui/hud'
import {chart} from './ui/chart'
import {ISLANDS} from './level'
import {Journey} from './sim/journey'
import {parseRecord,writeRecord,downloadRecord,byteLimit,type RecordFile} from './archive'
import {icon} from './ui/art'
import type {Quality} from './level'

const $=<T extends HTMLElement=HTMLElement>(selector:string)=>document.querySelector<T>(selector)!
const canvas=$<HTMLCanvasElement>('#game')
const ui=$('#ui'),boot=$('#boot'),veil=$('#veil'),status=$('#status')
let notifyTimer=0
function info(text:string){
  status.textContent=text
  status.classList.add('show')
  clearTimeout(notifyTimer)
  notifyTimer=window.setTimeout(()=>status.classList.remove('show'),2400)
}
function progress(n:number,text:string){
  if(boot.classList.contains('done'))return
  $<HTMLProgressElement>('#boot progress').value=n
  $('#boot p').textContent=text
}
function fatal(error:unknown){
  console.error(error)
  boot.hidden=false
  boot.classList.remove('done')
  $('#boot section').innerHTML=`<h1>천궁의 잔향</h1><p>렌더링을 시작할 수 없습니다.<br>Chrome 또는 Edge의 그래픽 가속과 WebGL 2를 확인해 주세요.</p><button class="primary">다시 시작</button>`
  $('#boot button').onclick=()=>location.reload()
}
const show=(type:string)=>document.body.setAttribute('data-mode',type)
const params=new URLSearchParams(location.search)
const manual=import.meta.env.DEV&&params.has('manual')
type Overlay='settings'|'controls'|'pause'|'dead'|'confirm'|'rematch'|'chart'|'archive'|'checkRecord'
type Origin='title'|'game'
const keyActions:Record<string,string>={KeyC:'atelier',KeyN:'chart',KeyI:'items',KeyP:'photo',KeyH:'hide',KeyM:'sound',KeyJ:'capture',F10:'full',Escape:'back'}
const controllable=['KeyW','KeyS','KeyA','KeyD','KeyQ','KeyE','KeyR','KeyF','KeyG','KeyX','KeyZ','ShiftLeft','ShiftRight','Space','Tab','ArrowLeft','ArrowUp','ArrowRight','ArrowDown']
const pick=(i:number,n:number)=>(i+n)%n
const waitFrame=()=>new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()))

class Adventure {
  readonly game=new Game()
  readonly sound=new Soundtrack()
  readonly graphics=new Renderer(canvas,progress)
  readonly camera=this.graphics.director
  prefs:Prefs=loadPrefs(this.graphics.software)
  look:Look=loadLook()
  private saved:Look={...this.look}
  private importCandidate?:RecordFile
  private hud:Hud|null=null
  private overlay:Overlay[]=[]
  private island=0
  private pin=-1
  private table:Slot='blade'
  private current=''
  private tab=0
  private get preset(){
    return templates.findIndex(t=>(Object.keys(t) as (keyof Look)[]).every(k=>t[k]===this.look[k]))
  }
  private from:Origin='title'
  private starting=false
  private worldReady=false
  private preparing=false
  private ready=false
  private dirty=true
  private photoRequested=false
  private last=performance.now()
  private clock=0
  private clearPause=0
  private dragId=-1
  private lastX=0
  private lastY=0
  private expectedUnlock=false
  private pointerBusy=false
  private readonly held=new Set<string>()
  private readonly pressed=new Set<string>()
  private readonly controls:Controls={held:this.held,pressed:this.pressed,yaw:Math.PI,pitch:-.16}
  private readonly events:GameEvent[]=[]
  private lastQuickSave=0
  private readonly abort=new AbortController()
  private frameRequest=0
  hidden=false
  mode:Mode='title'

  get dialog(){return this.overlay[this.overlay.length-1]}
  get playing(){return this.mode==='game'&&!this.dialog}
  private get mouseLook(){return this.playing&&this.prefs.autoLock&&!manual}
  get inJourney(){return this.mode==='game'||this.mode==='ending'||this.from==='game'&&this.mode!=='title'}
  get scene():AudioScene{
    if(this.dialog==='dead')return 'death'
    if(this.dialog&&this.mode!=='title')return 'pause'
    if(this.mode==='inventory'||this.mode==='photo')return 'pause'
    return this.mode
  }
  private applyPrefs(){
    const {master,sound,muted}=this.prefs
    this.sound.volume(master,sound,muted)
  }
  async start(){
    this.applyPrefs()
    this.graphics.configure(this.prefs)
    await this.graphics.loadCharacter(this.look)
    this.ready=true
    this.wire()
    if(params.get('view')==='character'){
      this.mode='viewer';this.from='title';this.starting=false
    }
    this.present()
    progress(.75,'빛과 바람을 엮고 있습니다')
    await waitFrame()
    this.update(1/60)
    progress(1,'준비가 끝났습니다')
    await document.fonts.ready
    await waitFrame()
    boot.classList.add('done')
    setTimeout(()=>{if(boot.classList.contains('done'))boot.hidden=true},900)
    this.last=performance.now()
    if(!manual)this.frameRequest=requestAnimationFrame(this.frame)
    // Defer the adventure until the first visible frame. The independent
    // atelier opens without constructing any of the six islands.
    if(this.mode==='title'||manual){
      const load=this.prepareWorld()
      if(manual)await load
    }
    if(import.meta.env.DEV&&(manual||params.has('audit')))Object.assign(window,{adventure:this})
  }
  private async prepareWorld(){
    try{
      await this.graphics.loadWorld()
      this.worldReady=true
    }catch(e){this.ready=false;fatal(e)}
  }
  private frame=(now:number)=>{
    if(!this.ready)return
    const dt=Math.min(.25,Math.max(.00001,(now-this.last)*.001))
    this.last=now
    if(!document.hidden){
      try{this.update(dt)}
      catch(e){this.ready=false;this.safeSave();fatal(e);return}
    }
    this.frameRequest=requestAnimationFrame(this.frame)
  }
  update(dt:number){
    if(!this.ready)return
    const g=this.game,d=this.camera,ev=this.events
    ev.length=0
    if(this.playing){
      const dx=+this.held.has('ArrowRight')-+this.held.has('ArrowLeft')
      const dy=+this.held.has('ArrowDown')-+this.held.has('ArrowUp')
      if(dx||dy)d.drag(dx*dt*669,dy*dt*565,'field',this.prefs.sensitivity)
      // While locked, forward advances along the line to the enemy, even
      // though the camera composes both actors from just off that axis.
      const locked=g.lock&&g.objective.marker!=='별인'?g.lock:null
      this.controls.yaw=locked?Math.atan2(locked.pos.x-g.player.pos.x,locked.pos.z-g.player.pos.z):d.yaw
      this.controls.pitch=d.pitch
      g.tick(dt,this.controls)
      this.pressed.clear()
      ev.push(...g.events)
      if(g.state==='ending')this.toEnding()
      else if(g.state==='dead')this.showDialog('dead')
      if(g.elapsed-this.lastQuickSave>=24&&g.state==='playing'){g.save();this.lastQuickSave=g.elapsed}
    }
    this.draw(dt,ev)
  }
  draw(dt:number,ev:readonly GameEvent[]=[],force=false){
    const stopped=!!this.dialog||this.mode==='photo'
    if(!stopped)this.clock+=dt
    const g=this.game
    if(stopped&&this.mode!=='photo'&&!this.dirty&&!this.photoRequested){
      this.sound.update(g,[],this.camera.yaw,this.scene)
      return
    }
    this.graphics.render(this.mode,g,this.prefs,dt,this.clock,ev,this.hidden,force,!!this.dialog&&!this.dirty)
    if(this.playing&&this.hud){
      const hint=this.mouseLook&&!!canvas.requestPointerLock&&document.pointerLockElement!==canvas
      if(this.pin>=0){
        const point=ISLANDS[this.pin]
        if(Math.hypot(g.player.pos.x-point.x,g.player.pos.z-point.z)<4.5)this.pin=-1
      }
      this.hud.update(g,ev,this.camera.camera,this.camera.yaw,hint,this.pin)
    }
    this.sound.update(this.mode==='title'||!this.inJourney?null:g,ev,this.camera.yaw,this.scene)
    if(this.photoRequested){
      this.graphics.photo('천궁의 잔향_'+new Date().toISOString().replace(/[:.]/g,'-').slice(0,19))
      this.photoRequested=false
      info('이미지를 저장합니다')
    }
    this.dirty=false
  }
  private safeSave(){
    if(this.ready&&this.inJourney)this.game.save()
  }
  private screen(){
    const g=this.game
    switch(this.mode){
      case 'title':return screen.title(g.summary(),this.prefs)
      case 'viewer':return screen.viewer(this.look,this.tab,this.camera.viewer,this.starting,this.preset)
      case 'inventory':return screen.inventory(g,this.table,this.current)
      case 'photo':return screen.photo(this.camera.photo)
      case 'ending':return screen.ending(g)
      case 'game':return ''
    }
  }
  private present(skipAnimation=false){
    show(this.dialog||this.mode)
    this.hud=null
    this.dirty=true
    if(this.dialog){
      const name=this.dialog,g=this.game
      ui.innerHTML=name==='chart'?chart(g,this.island,this.camera.yaw,this.pin):
        name==='settings'?screen.settings(this.prefs,this.graphics.software):
        name==='controls'?screen.controls():
        name==='archive'?screen.archive(this.mode==='title'?g.summary():g.journey.summary(),this.mode==='title'):
        name==='checkRecord'&&this.importCandidate?screen.confirmRecord(this.importCandidate.journey.summary(),g.summary()):
        name==='rematch'?screen.confirmRematch():
        name==='dead'?screen.death(g):name==='confirm'?screen.confirmNew():screen.pause(g)
    }else{
      ui.innerHTML=this.screen()
      if(this.mode==='game')this.hud=new Hud(ui)
    }
    ui.hidden=this.hidden
    if(skipAnimation)for(const n of ui.querySelectorAll<HTMLElement>('.shade,.scene,.titles,.wordmark'))n.style.animation='none'
    for(const slider of ui.querySelectorAll<HTMLInputElement>('input[type=range]'))this.sliderStyle(slider)
    this.updateCursor()
  }
  private updateCursor(){
    const draggable=this.playing||this.mode==='viewer'||this.mode==='inventory'||this.mode==='photo'
    canvas.style.cursor=this.mouseLook?'none':this.dragId>=0?'grabbing':draggable&&!this.dialog?'grab':'default'
  }
  private transition(mode:Mode){
    this.overlay=[]
    this.mode=mode
    this.hidden=false
    this.clear()
    if(mode!=='game')this.unlock()
    veil.classList.remove('transition')
    void veil.offsetWidth
    veil.classList.add('transition')
    this.present()
  }
  private showDialog(name:Overlay){
    this.clear()
    this.hidden=false
    this.overlay.push(name)
    this.unlock()
    this.present()
  }
  private clear(){
    this.held.clear()
    this.pressed.clear()
    this.dragId=-1
  }
  private quitStage(){
    if(this.mode==='viewer'){
      this.look={...this.saved}
      this.graphics.setLook(this.look)
    }
    this.transition(this.from)
    this.requestLock()
  }
  private unlock(){
    if(document.pointerLockElement===canvas){
      this.expectedUnlock=true
      document.exitPointerLock()
    }
  }
  private requestLock(){
    if(!this.mouseLook||this.pointerBusy||!canvas.requestPointerLock||document.pointerLockElement===canvas)return
    // Esc may temporarily block a new lock. Retry only on a fresh user action.
    try{
      this.pointerBusy=true
      Promise.resolve(canvas.requestPointerLock()).catch(()=>{this.pointerBusy=false})
    }catch{this.pointerBusy=false}
  }
  private pause(){
    if(!this.playing||this.game.state!=='playing')return
    this.safeSave()
    this.showDialog('pause')
    this.sound.ui('open')
  }
  private back(){
    if(this.hidden){this.hidden=false;ui.hidden=false;this.dirty=true;return}
    if(this.dialog){
      if(this.dialog==='dead'){this.command('retry');return}
      if(this.dialog==='checkRecord')this.importCandidate=undefined
      this.overlay.pop()
      this.present()
      this.requestLock()
    }else if(this.mode==='game')this.pause()
    else if(this.mode==='ending')this.command('home')
    else if(this.mode!=='title')this.quitStage()
    else this.showDialog('controls')
  }
  private atelier(starting:boolean){
    this.starting=starting
    this.from=this.mode==='title'?'title':'game'
    this.tab=0
    this.saved={...this.look}
    Object.assign(this.camera.viewer,{zoom:.69,yaw:-.24,pitch:.026,light:0,pose:0})
    this.transition('viewer')
  }
  private begin(source:'new'|'resume'|'retry'|'roam'){
    if(!this.worldReady){
      this.preparing=true
      boot.hidden=false
      boot.classList.remove('done')
      progress(.69,'운해를 건너는 바람을 기다리고 있습니다')
      void this.prepareWorld().then(()=>{
        if(!this.worldReady)return
        this.preparing=false
        this.begin(source)
        progress(1,'준비가 끝났습니다')
        boot.classList.add('done')
        window.setTimeout(()=>{if(boot.classList.contains('done'))boot.hidden=true},900)
      })
      return
    }
    const g=this.game
    if(source==='new')g.restart()
    if(source==='retry')g.retry()
    if(source==='roam'&&!g.roam())return
    if(source==='resume'&&!g.load()){info('기록을 불러오지 못했습니다');return}
    this.from='game'
    this.pin=-1
    this.camera.reset(g.player.pos,g.player.yaw,source==='new')
    this.graphics.resetEffect()
    this.lastQuickSave=g.elapsed
    this.transition('game')
    this.requestLock()
    this.sound.ui('start')
    this.last=performance.now()
  }
  private toEnding(){this.safeSave();this.transition('ending')}
  private applyLook(){
    this.saved={...this.look}
    const success=storeLook(this.look)
    this.sound.ui('save')
    if(this.starting)this.begin('new')
    else this.quitStage()
    if(!success)info('이 기기에는 저장할 수 없습니다. 현재 플레이에 반영했습니다')
    else if(!this.starting)info('성기사 모습을 저장했습니다')
  }

  private async inspectRecord(el:HTMLInputElement){
    const file=el.files?.[0]
    if(!file||this.mode!=='title'||this.dialog!=='archive')return
    el.value=''
    let record:RecordFile|null=null
    if(file.size<=byteLimit){
      try{record=parseRecord(await file.text())}catch{}
    }
    if(!el.isConnected||this.dialog!=='archive')return
    if(!record){info('이 파일은 여행 기록으로 읽을 수 없습니다');return}
    this.importCandidate=record
    this.showDialog('checkRecord')
  }
  command(value:string){
    if(!this.ready||!value||this.preparing)return
    const [cmd,a,b]=value.split(':')
    const v=this.camera.viewer,g=this.game,p=this.prefs
    const d=cmd.endsWith('-')?-1:1
    this.sound.unlock()
    if(cmd!=='sound'&&cmd!=='commit')this.sound.ui(cmd==='back'?'close':cmd==='equip'?'equip':'select')
    switch(cmd){
      case 'new':this.atelier(true);return
      case 'continue':this.begin('resume');return
      case 'settings':this.showDialog('settings');return
      case 'archive':
        if(this.dialog==='settings')this.showDialog('archive')
        return
      case 'exportRecord':{
        if(this.dialog!=='archive')return
        const live=this.mode==='game'
        const journey=live?g.journey:Journey.load()
        if(!journey){info('모험 기록을 찾을 수 없습니다');return}
        downloadRecord({journey,look:this.look},live?g.player.potions:undefined)
        this.sound.ui('save')
        return
      }
      case 'readRecord':
        if(this.dialog==='archive'&&this.mode==='title')$<HTMLInputElement>('#recordFile').click()
        return
      case 'installRecord':
        if(this.dialog!=='checkRecord'||this.mode!=='title'||!this.importCandidate)return
        if(!writeRecord(this.importCandidate)){info('기록을 저장하지 못했습니다. 저장 용량과 설정을 확인해 주세요');return}
        this.look=this.importCandidate.look
        this.saved={...this.look}
        this.graphics.setLook(this.look)
        this.importCandidate=undefined
        this.transition('title')
        this.sound.ui('save')
        info('여행 기록과 외관을 불러왔습니다')
        return
      case 'chart':
        if(this.mode!=='game')return
        if(this.dialog==='chart'){this.back();return}
        this.island=this.pin>=0?this.pin:g.arena>=0?g.arena:g.journey.checkpoint
        this.showDialog('chart');return
      case 'isle':
        if(this.dialog!=='chart')return
        this.island=pick(+a,ISLANDS.length);break
      case 'bearing':
        if(this.dialog!=='chart'||this.island>=2&&!g.wings)return
        this.pin=this.pin===this.island?-1:this.island
        this.overlay=[]
        this.present()
        this.requestLock();return
      case 'controls':this.showDialog('controls');return
      case 'full':
        if(!document.fullscreenElement){
          if(!document.fullscreenEnabled){info('이 화면에서는 전체 화면을 사용할 수 없습니다');return}
          document.documentElement.requestFullscreen().catch(()=>info('전체 화면을 사용할 수 없습니다'))
        }else void document.exitFullscreen().catch(()=>{})
        return
      case 'sound':p.muted=!p.muted;storePrefs(p);this.applyPrefs()
        if(!p.muted)this.sound.ui('select')
        if(this.dialog==='settings')this.present(true)
        else {
          const el=ui.querySelector<HTMLElement>('[data-cmd=sound]')
          if(el){
            el.innerHTML=icon(p.muted?'mute':'sound')
            el.title=p.muted?'음소거 해제':'음소거'
            el.setAttribute('aria-label',el.title)
          }
        }
        info(p.muted?'음소거했습니다':'음소거를 해제했습니다');return
      case 'back':this.back();return
      case 'home':
        this.safeSave();this.overlay=[]
        this.from='title';this.transition('title');return
      case 'save':
        if(g.save()){this.sound.ui('save');info('진행을 저장했습니다 '+g.checkpoint)}
        else info('이 기기에서는 저장할 수 없습니다');return
      case 'rematch':
        if(this.dialog==='pause'&&g.cleared)this.showDialog('rematch')
        return
      case 'toBell':
        if(this.dialog==='rematch'&&g.cleared)this.begin('retry')
        return
      case 'retry':this.begin('retry');return
      case 'roam':this.begin('roam');return
      case 'hide':this.hidden=!this.hidden;ui.hidden=this.hidden;this.dirty=true;return
      case 'capture':this.photoRequested=true;this.dirty=true;return
      case 'photo':
        if(this.mode==='photo'){this.quitStage();return}
        if(this.mode!=='game')return
        this.from='game'
        this.camera.freezePhoto()
        this.transition('photo');return
      case 'aperture':
        this.camera.photo.aperture=+a
        if(!this.graphics.lensAvailable&&+a>0)info('이 기기에서는 배경 흐림을 사용할 수 없습니다')
        break
      case 'atelier':
        if(this.mode==='viewer'){this.back();return}
        if(this.mode==='title'||this.mode==='game')this.atelier(false)
        return
      case 'items':
        if(this.mode==='inventory'){this.quitStage();return}
        if(this.mode!=='game')return
        this.from='game'
        this.table='blade';this.current=g.player.equipped.blade
        Object.assign(v,{yaw:-.3,pitch:0,pose:0,light:0,zoom:0})
        this.transition('inventory');return
      case 'choose':if(ITEMS[a])this.current=a;break
      case 'slot':this.table=a as Slot;this.current=g.player.equipped[this.table];break
      case 'equip':
        if(g.equip(this.current))info(ITEMS[this.current].name+'장착했습니다')
        break
      case 'drink':
        if(g.player.hp<g.player.maxHp&&g.player.potions&&g.player.potionCooldown<=0&&g.usePotion())info('별이슬로 체력을 회복했습니다')
        else info(!g.player.potions?'별이슬이 없습니다':g.player.potionCooldown>0?'별이슬은 아직 사용할 수 없습니다':'HP가 가득 찼습니다')
        break
      case 'page':this.tab=+a
        if(this.tab===1){v.zoom=.938;v.yaw=0;v.pitch=0}
        break
      case 'tint':
        this.look[a as 'eyes'|'hair'|'skin'|'cloth']=b
        this.graphics.setLook(this.look);break
      case 'hair-':case 'hair+':
        this.look.hairStyle=pick(this.look.hairStyle+d,3);this.graphics.setLook(this.look);break
      case 'preset':
        this.look={...templates[+a]};this.graphics.setLook(this.look);break
      case 'pose-':case 'pose+':
        v.pose=pick(v.pose+d,4);v.zoom=0;v.pitch=0;break
      case 'light-':case 'light+':v.light=pick(v.light+d,3);break
      case 'angle':v.yaw=-Math.PI*.5*Number(a);v.pitch=0;break
      case 'portrait':v.zoom=.962;v.pitch=0;v.pose=0;break
      case 'body':v.zoom=0;v.pitch=0;break
      case 'restoreLook':this.look={...initialLook};this.graphics.setLook(this.look);break
      case 'commit':
        if(this.starting&&g.summary()){this.showDialog('confirm');return}
        this.applyLook();return
      case 'start':this.applyLook();return
      case 'setting':
        if(a==='quality'){
          p.quality=(['high','medium','low'] as Quality[])[+b]
          this.graphics.configure(p)
        }else p[a as 'shake'|'dynamic'|'autoLock'|'muted']=!!Number(b)
        if(a==='dynamic')this.graphics.configure(p)
        this.applyPrefs();storePrefs(p);break
      default:return
    }
    this.present(true)
  }

  private sliderStyle(el:HTMLInputElement){
    el.style.setProperty('--amount',(Number(el.value)-Number(el.min))*100/(Number(el.max)-Number(el.min))+'%')
    const output=el.nextElementSibling
    if(output)output.textContent=el.value
  }
  private slider(el:HTMLInputElement){
    const value=Number(el.value),[key,name]=(el.dataset.range||'').split(':')
    this.sliderStyle(el)
    if(key==='face'){
      this.look[name as 'jaw'|'eyeSize'|'nose']=value*.01
      this.graphics.setLook(this.look)
    }
    if(key==='portraitZoom')this.camera.viewer.zoom=value*.01
    if(key==='height')this.camera.photo.height=value*.01
    if(key==='fov')this.camera.photo.fov=value
    if(['master','sound','sensitivity'].includes(key)){
      this.prefs[key as 'master'|'sound'|'sensitivity']=value*.01
      this.applyPrefs();storePrefs(this.prefs)
    }
    this.dirty=true
  }
  private hotkey=(e:KeyboardEvent)=>{
    if(this.preparing||e.ctrlKey||e.metaKey||e.altKey)return
    const k=e.code
    if(e.repeat){if(this.playing&&controllable.includes(k))e.preventDefault();return}
    this.sound.unlock()
    if(k==='Escape'&&performance.now()-this.clearPause<90)return
    if(k==='Escape'&&document.pointerLockElement===canvas){
      e.preventDefault();this.pause();return
    }
    if(k==='Tab'&&!this.playing)return
    if((e.target instanceof HTMLButtonElement||e.target instanceof HTMLInputElement)&&['Enter','Space'].includes(k))return
    if(e.target instanceof HTMLInputElement&&k.startsWith('Arrow'))return
    if(k==='F10'||k==='KeyM'||k==='Escape'){
      e.preventDefault();this.command(keyActions[k]);return
    }
    if(this.dialog){
      if(this.dialog==='chart'){
        if(k==='KeyN')this.back()
        else if(k==='ArrowLeft'||k==='ArrowRight'){
          e.preventDefault()
          this.command('isle:'+pick(this.island+(k==='ArrowRight'?1:-1),ISLANDS.length))
        }else if(k==='Enter')this.command('bearing')
        return
      }
      if(k==='Enter'){
        if(this.dialog==='pause')this.command('back')
        if(this.dialog==='dead')this.command('retry')
      }
      return
    }
    if(this.mode==='title'&&['ArrowUp','ArrowDown'].includes(k)){
      e.preventDefault()
      const els=Array.from(ui.querySelectorAll<HTMLButtonElement>('.titleCmd'))
      const current=els.findIndex(el=>el===document.activeElement)
      const next=pick((current<0?0:current)+(k==='ArrowUp'?-1:1),els.length)
      els[next]?.focus()
      return
    }
    if(k==='Enter'||k==='NumpadEnter'){
      e.preventDefault()
      if(this.mode==='title')this.command(this.game.summary()?'continue':'new')
      else if(this.mode==='viewer')this.command('commit')
      else if(this.mode==='inventory'&&this.current!==this.game.player.equipped[this.table])this.command('equip')
      else if(this.mode==='photo')this.command('capture')
      return
    }
    if(k==='KeyG'&&this.mode==='inventory'){this.command('drink');return}
    if(this.mode==='game'&&(this.game.state!=='playing'||this.game.player.hp<=0))return
    if(keyActions[k]&&this.mode!=='ending'){
      if(k==='KeyH'&&this.mode==='title')return
      e.preventDefault();this.command(keyActions[k]);return
    }
    if(this.playing&&controllable.includes(k)){
      e.preventDefault()
      this.requestLock()
      this.pressed.add(k);this.held.add(k)
    }
  }
  private wire(){
    const signal=this.abort.signal
    const options={signal}
    ui.addEventListener('click',e=>{
      const el=(e.target as HTMLElement)?.closest<HTMLElement>('[data-cmd]')
      if(el)this.command(el.dataset.cmd||'')
    },options)
    ui.addEventListener('input',e=>{if(e.target instanceof HTMLInputElement&&e.target.type==='range')this.slider(e.target)},options)
    ui.addEventListener('change',e=>{
      if(e.target instanceof HTMLInputElement&&e.target.id==='recordFile')void this.inspectRecord(e.target)
    },options)
    ui.addEventListener('pointerover',e=>{
      const el=(e.target as HTMLElement).closest('button')
      if(el&&!el.contains(e.relatedTarget as Node|null))this.sound.ui('hover')
    },options)
    window.addEventListener('pointerdown',()=>this.sound.unlock(),{...options,capture:true})
    window.addEventListener('keydown',this.hotkey,options)
    window.addEventListener('keyup',e=>{this.held.delete(e.code)},options)
    canvas.addEventListener('contextmenu',e=>e.preventDefault(),options)
    const button=(e:PointerEvent,down:boolean)=>{
      const key='Mouse'+e.button
      if(!down){
        this.held.delete(key)
        if(e.pointerId===this.dragId&&(!e.buttons||this.playing&&e.button===1)){
          this.dragId=-1
          this.updateCursor()
        }
        return
      }
      if(this.dialog||e.target!==canvas)return
      e.preventDefault()
      if(this.playing&&e.button!==1){
        this.requestLock()
        if(!this.held.has(key))this.pressed.add(key)
        this.held.add(key)
      }else if(this.mode==='viewer'||this.mode==='inventory'||this.mode==='photo'||this.playing){
        this.dragId=e.pointerId
        this.lastX=e.clientX;this.lastY=e.clientY
        if(document.pointerLockElement!==canvas)canvas.setPointerCapture(e.pointerId)
        this.updateCursor()
      }
    }
    canvas.addEventListener('pointerdown',e=>button(e,true),options)
    window.addEventListener('pointerup',e=>button(e,false),options)
    // Pointer Events emit down/up only for the first and last button.
    // A second button (or an intermediate release) arrives as a move.
    // The DOM orders button IDs left/middle/right, but bits left/right/middle.
    window.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse'||e.button<0||e.button>2||!this.playing)return
      const mask=e.button===0?1:e.button===2?2:4
      button(e,!!(e.buttons&mask))
    },options)
    window.addEventListener('pointercancel',()=>{this.clear();this.updateCursor()},options)
    window.addEventListener('mousemove',e=>{
      if(!this.playing)return
      // Keep the camera responsive until the browser grants pointer lock.
      // An unlocked middle-button drag is handled by pointermove below.
      if(document.pointerLockElement!==canvas&&(!this.mouseLook||e.target!==canvas||this.dragId>=0))return
      if(Math.abs(e.movementX)<340&&Math.abs(e.movementY)<340)this.camera.drag(e.movementX,e.movementY,'field',this.prefs.sensitivity)
    },options)
    canvas.addEventListener('pointermove',e=>{
      if(this.dialog||e.pointerId!==this.dragId||document.pointerLockElement===canvas)return
      const dx=e.clientX-this.lastX,dy=e.clientY-this.lastY
      this.lastX=e.clientX;this.lastY=e.clientY
      this.camera.drag(dx,dy,this.mode==='photo'?'photo':this.playing?'field':'viewer',this.prefs.sensitivity)
    },options)
    canvas.addEventListener('wheel',e=>{
      e.preventDefault()
      if(this.dialog||this.mode==='inventory'||this.mode==='title')return
      this.camera.wheel(Math.max(-170,Math.min(170,e.deltaY*(e.deltaMode===1?17:1))),this.mode==='photo'?'photo':this.playing?'field':'viewer')
      const zoom=ui.querySelector<HTMLInputElement>('[data-range="portraitZoom"]')
      if(zoom){zoom.value=''+Math.round(this.camera.viewer.zoom*100);this.sliderStyle(zoom)}
    },{signal,passive:false})
    document.addEventListener('pointerlockchange',()=>{
      this.pointerBusy=false
      if(document.pointerLockElement===canvas){
        this.expectedUnlock=false
        if(!this.playing||!this.prefs.autoLock)this.unlock()
        return
      }
      if(this.expectedUnlock){this.expectedUnlock=false;return}
      this.clearPause=performance.now()
      if(!document.hidden)this.pause()
    },options)
    document.addEventListener('pointerlockerror',()=>{
      this.pointerBusy=false
    },options)
    window.addEventListener('blur',()=>{this.clear();if(!manual)this.pause()},options)
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden){this.clear();this.pause();this.safeSave()}
      this.last=performance.now()
    },options)
    window.addEventListener('resize',()=>{this.graphics.resize();this.dirty=true},options)
    window.addEventListener('pagehide',()=>this.safeSave(),options)
    canvas.addEventListener('webglcontextlost',e=>{
      e.preventDefault()
      this.safeSave()
      this.ready=false
      boot.hidden=false
      boot.classList.remove('done')
      progress(.5,'렌더링을 복구하고 있습니다')
    },options)
    canvas.addEventListener('webglcontextrestored',()=>location.reload(),options)
    window.addEventListener('pagehide',e=>{if(!e.persisted)this.dispose()},options)
  }
  private dispose(){
    cancelAnimationFrame(this.frameRequest)
    this.abort.abort()
    this.sound.dispose()
    this.graphics.dispose()
  }
}

async function launch(){
  const app=new Adventure()
  await app.start()
}
launch().catch(fatal)
