import * as T from 'three'
import {Lucia,baseMotion,loadSkin,type Look,type Motion} from '../hero'
import type {Game} from '../sim'
import type {GameEvent} from '../sim/types'
import {face} from '../hero/facing'
import {wrap,floorAt,clamp} from '../sim/geometry'
import {Aerie} from '../world'
import {Effects} from '../fx'
import type {Quality} from '../level'
import {LightRig,type LightPreset} from './light'
import {Director} from './director'
import {Film} from './film'
import {Contact,Observatory} from './observatory'
import {Vista} from './vista'

export type Mode='title'|'viewer'|'inventory'|'game'|'photo'|'ending'
export type DrawPrefs={quality:Quality;dynamic:boolean;shake:boolean}
type Progress=(n:number,label:string)=>void
const soon=()=>new Promise<void>(resolve=>setTimeout(resolve,0))
export class Renderer {
  readonly gl:T.WebGLRenderer
  readonly scene=new T.Scene()
  readonly director=new Director()
  readonly lights:LightRig
  readonly world=new T.Group()
  private readonly magic=new T.Group()
  private readonly film:Film
  private readonly portrait=new Observatory()
  private readonly vista=new Vista()
  private readonly contact=new Contact()
  private lastMode:Mode='title'
  private animTime=0
  private elapsed=0
  private lastYaw=NaN
  private actor!:Lucia
  private aerie?:Aerie
  private effects?:Effects
  private preparing?:Promise<void>
  private readonly motion={...baseMotion}
  private w=0
  private h=0
  private pixelRatio=1
  private load=1
  private frameSample=0
  private averaging=0
  private headroom=0
  private allowance=0
  readonly software:boolean
  private identity=''
  private endClock=0
  private endStart=0
  private paused=false
  private quality:Quality='high'
  private rendered=false
  private readonly canvas:HTMLCanvasElement
  private progress:Progress
  constructor(canvas:HTMLCanvasElement,progress:Progress,private outputSize?:readonly [number,number]){
    this.canvas=canvas
    this.progress=progress
    this.gl=new T.WebGLRenderer({canvas,powerPreference:'high-performance',antialias:false,alpha:false,stencil:false,preserveDrawingBuffer:false})
    const raw=this.gl.getContext()
    const ext=raw.getExtension('WEBGL_debug_renderer_info')
    this.identity=ext?raw.getParameter(ext.UNMASKED_RENDERER_WEBGL):''
    this.software=/swiftshader|llvmpipe|software raster|softpipe/i.test(this.identity)
    this.film=new Film(this.gl)
    this.lights=new LightRig(this.scene,this.gl)
    this.scene.add(this.world,this.magic,this.portrait.root,this.vista.root,this.contact.mesh)
    this.world.name='운해의 성역'
    this.magic.name='수호자와 빛'
    this.gl.setClearColor(0x122342)
  }
  get hardware(){return this.identity}
  get resolution(){return [this.canvas.width,this.canvas.height]}
  get camera(){return this.director.camera}
  get hero(){return this.actor}
  get capable(){return this.gl.capabilities.isWebGL2}
  get lensAvailable(){return this.gl.extensions.has('EXT_color_buffer_float')}
  async loadCharacter(look:Look){
    this.progress(.15,'별빛을 모으고 있습니다')
    await Promise.all([loadSkin(),this.lights.ready])
    this.progress(.46,'성기사의 복장을 갖추고 있습니다')
    await soon()
    this.actor=new Lucia(look)
    this.scene.add(this.actor.root)
    this.progress(.58,'별옷의 방을 열고 있습니다')
    await soon()
  }
  async loadWorld(){
    if(this.preparing)return this.preparing
    this.preparing=(async()=>{
      this.progress(.64,'천공의 유적을 그리고 있습니다')
      await soon()
      this.aerie=new Aerie(this.world,true)
      this.progress(.78,'수호자를 깨우고 있습니다')
      await soon()
      this.effects=new Effects(this.magic)
      await Promise.all([this.aerie.ready,this.effects.ready])
      this.progress(.91,'운해로 향하고 있습니다')
      await soon()
    })()
    return this.preparing
  }
  setLook(look:Look){this.actor?.setLook(look)}
  resetEffect(){this.effects?.reset();this.endClock=0;this.lastYaw=NaN}
  configure(p:DrawPrefs){
    this.quality=p.quality
    this.load=1
    this.headroom=0
    this.averaging=0
    this.frameSample=0
    this.allowance=0
    this.resize(true)
  }
  resize(force=false,overrideScale=0){
    const w=this.outputSize?.[0]??innerWidth,h=this.outputSize?.[1]??innerHeight
    const cap=this.quality==='high'?1.75:this.quality==='medium'?1.33:1
    const scale=this.outputSize?1:overrideScale||Math.min(window.devicePixelRatio||1,cap,2560/w,1600/h)*(this.lastMode==='game'?this.load:1)
    if(!force&&this.w===w&&this.h===h&&Math.abs(scale-this.pixelRatio)<.025)return
    this.w=w;this.h=h;this.pixelRatio=scale
    this.gl.setSize(Math.max(1,Math.round(w*scale)),Math.max(1,Math.round(h*scale)),false)
    this.director.resize(w/h)
  }
  private performance(dt:number,prefs:DrawPrefs,mode:Mode){
    if(!prefs.dynamic||mode!=='game'||dt<=0||dt>.5||!this.rendered||this.paused)return
    this.frameSample+=1
    this.averaging+=dt
    if(this.frameSample<(this.software?6:16)||this.averaging<.82)return
    const fps=this.frameSample/this.averaging
    this.averaging=this.frameSample=0
    if(fps<43){
      this.headroom=0
      const limit=prefs.quality==='high'?2:prefs.quality==='medium'?1:0
      // Exhaust the environment and shadow presets before touching pixels.
      if(this.allowance<limit)this.allowance++
      else {
        const floor=this.quality==='low'?(this.software&&this.w>1300?.52:.64):.70
        this.load=Math.max(floor,this.load-(fps<20?.18:fps<29?.12:.065))
      }
    }else if(fps>56){
      // Require sustained headroom before reallocating expensive shadow
      // or multisample targets. Retain the last field budget across menus.
      if(++this.headroom<3)return
      this.headroom=0
      if(this.load<1)this.load=Math.min(this.load+.06,1)
      else this.allowance=Math.max(this.allowance-1,0)
    }else this.headroom=0
  }
  private grade(mode:Mode,p:DrawPrefs):Quality{
    if(mode!=='game'||!p.dynamic)return p.quality
    const grade=['high','medium','low'] as const
    return grade[Math.min(2,grade.indexOf(p.quality)+this.allowance)]
  }
  render(mode:Mode,g:Game,prefs:DrawPrefs,dt:number,time:number,events:readonly GameEvent[]=[],hideUI=false,forceCamera=false,freeze=false){
    const {director:d,actor,lights}=this
    const {camera}=d
    if(!actor)return
    const game=mode==='game',photo=mode==='photo',ending=mode==='ending'
    const field=game||photo||ending
    const title=mode==='title'
    const gallery=!field&&!title
    if(this.lastMode!==mode){
      this.averaging=this.frameSample=0
      this.lastMode=mode
      this.rendered=false
      if(ending){this.endClock=0;this.endStart=performance.now()}
    }
    d.open(mode)
    this.paused=freeze
    this.performance(dt,prefs,mode)
    this.resize()
    const quality=this.grade(mode,prefs)
    const antialias=this.film.usesSampleMask(quality)
    actor.hair.sampleMask(antialias)
    if(field)this.aerie?.sampleMask(antialias)
    this.world.visible=field
    this.portrait.root.visible=gallery
    this.magic.visible=game||photo
    this.vista.root.visible=title
    this.contact.mesh.visible=!title&&!ending
    const step=freeze?0:Math.min(.15,dt)
    d.frame(Math.max(.0001,step))
    let lighting:LightPreset='field'
    let rotation=0
    const p=g.player
    const m=this.motion
    if(field){
      const elapsed=g.time
      const tick=photo||freeze?0:Math.min(.25,Math.max(0,elapsed-this.elapsed))
      this.elapsed=elapsed
      for(const e of events){
        if(e.type==='respawn'){
          d.reset(p.pos,p.yaw)
          this.lastYaw=p.yaw
          this.effects?.reset()
        }
        d.event(e.type,e.variant)
      }
      if(ending)this.endClock=Math.max(this.endClock+step,(performance.now()-this.endStart)*.001)
      const reunion=ending&&this.endClock>=5
      if(reunion){
        rotation=d.reunion(this.endClock-5)
        lighting='reunion'
      }else if(ending){
        d.ending(this.endClock)
        rotation=p.yaw
      }else if(photo){
        d.shoot(step,p.pos)
        rotation=p.yaw
      }else rotation=d.play(step,g,prefs.shake,forceCamera)
      if(!ending)rotation=face(this.lastYaw,rotation,tick)
      actor.root.position.copy(reunion?d.subject:p.pos)
      actor.root.rotation.y=rotation
      const close=photo||ending||camera.position.distanceTo(p.pos)<2.62
      actor.setDetail(close)
      if(!ending)this.contact.move(p.pos,floorAt(p.pos,0))
      Object.assign(m,{
        action:p.action,phase:p.phase,speed:p.speed,vy:p.vel.y,
        viewer:false,pose:0,airborne:p.flying||p.gliding,combat:g.combat,lookX:0,lookY:0,
        blade:p.equipped.blade,
        tier:p.equipped.blade==='wake'?0:p.equipped.blade==='dawn'?1:p.equipped.blade==='bell'?3:2,
        moveAngle:p.speed>0.02?wrap(Math.atan2(p.vel.x,p.vel.z)-rotation):0,
        turn:tick>.0001&&Number.isFinite(this.lastYaw)?clamp(wrap(rotation-this.lastYaw)/tick,-6,6):0
      } satisfies Motion)
      if(reunion)Object.assign(m,baseMotion,{pose:3,lookX:-.36,lookY:-.28,tier:3})
      this.lastYaw=rotation
      this.animTime=elapsed+(ending?this.endClock:0)
      if(!photo&&!freeze)actor.update(ending?step:tick,this.animTime,m)
      if(!ending)this.effects?.update(g,events,tick,elapsed,camera,quality)
    }else{
      actor.setDetail(true)
      Object.assign(m,baseMotion)
      if(title){
        rotation=d.titlePose(time)
        lighting='title'
        m.lookX=.53+.15*Math.sin(time*.42)
        m.lookY=-.12
        this.vista.update(d.subject,time,this.canvas.height)
      }else{
        const v=d.gallery(step,time,hideUI?'solo':mode)
        rotation=v.rotation
        lighting=v.lighting
        m.pose=mode==='inventory'?1:d.viewer.pose
        m.tier=mode==='inventory'?g.stones:0
        m.blade=mode==='inventory'?p.equipped.blade:undefined
        this.contact.move(d.subject,0)
        this.portrait.update(time,camera,lighting,d.shot.focus,d.offset)
      }
      actor.root.position.copy(d.subject)
      actor.root.rotation.y=rotation
      actor.update(step,time,m)
    }
    if(field)this.aerie?.update(step,this.animTime,camera,lighting==='reunion'&&quality==='high'?'medium':quality,g.cleared,g.stones)
    lights.update(lighting,quality,d.subject,camera,time,field&&g.cleared)
    this.film.draw(this.scene,camera,photo&&quality==='low'&&d.shot.blur?'medium':quality,d.shot)
    this.rendered=true
  }
  photo(name:string){
    // Call synchronously in the frame that produced the desired pixels.
    this.canvas.toBlob(blob=>{
      if(!blob)return
      const link=document.createElement('a')
      link.download=name+'.png'
      const url=URL.createObjectURL(blob)
      link.href=url;link.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
    },'image/png')
  }
  dispose(){
    this.actor?.dispose()
    this.effects?.dispose()
    this.aerie?.dispose()
    this.lights.dispose()
    this.contact.dispose()
    this.portrait.dispose()
    this.vista.dispose()
    this.film.dispose()
    this.gl.dispose()
  }
}
