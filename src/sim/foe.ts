import { Vector3 } from 'three'
import { ISLANDS } from '../level'
import { OBSTACLES } from '../world/obstacles'
import { GUARDIANS, type Spawn } from './data'
import { clamp, confine, distance, pushFrom, resolveWalls, setHeading, toward, turn } from './geometry'
import type { Game } from './index'
import type { AttackKind, Enemy, EnemyKind, EnemyState, Shape, Telegraph } from './types'

const PATTERNS: Record<EnemyKind, AttackKind[]> = {
  warden: ['swing','dash','swing','nova'],
  watcher: ['burst','burst','meteor'],
  herald: ['dash','swing','nova','meteor','swing'],
  boss: ['swing','wave','dash','meteor','nova','swing']
}
const AWAKENED:AttackKind[] = ['meteor','dash','swing','wave','nova','meteor','swing','dash']
/** Relative damage and warning durations in seconds. */
const POWER: Record<AttackKind,number> = {
  swing:1, dash:1.12, nova:1.32, burst:.91, meteor:1.16, wave:1.13
}
const WARNING: Record<AttackKind,number> = {
  swing:.94, dash:1.12, nova:1.45, burst:1.27, meteor:1.58, wave:1.5
}

export class Foe implements Enemy {
  id: number
  kind: EnemyKind
  level: number
  island: number
  wave: number
  name: string
  pos: Vector3
  vel = new Vector3()
  yaw: number
  hp: number
  maxHp: number
  radius: number
  height: number
  attack:AttackKind = 'swing'
  state:EnemyState = 'spawn'
  phase = 0
  duration: number
  stage = 1
  flash = 0
  barrier = 0

  private cooldown: number
  private count = 0
  private stagger = 0
  private marks:Telegraph[] = []
  private previous = new Vector3()
  private direction = new Vector3()
  private dash = new Vector3()
  private side: number

  constructor(spawn:Spawn, target:Vector3) {
    this.id = spawn.id
    this.kind = spawn.kind
    this.pos = spawn.pos.clone()
    this.level = spawn.level
    this.island = spawn.island
    this.wave = spawn.wave
    this.side = spawn.id%2 ? 1 : -1
    this.yaw = toward(this.pos,target)
    this.cooldown = .15 + (spawn.id%10-1)*.6
    const spec = GUARDIANS[this.kind]
    this.name = spec.name
    this.height = spec.height
    this.radius = spec.radius
    this.maxHp = this.hp = Math.round(spec.hp*(this.boss ? 1 : 1+.23*(spawn.level-1)))
    this.duration = this.boss ? 2.2 : .7 + .16*(spawn.id%10-1)
    this.attack = PATTERNS[this.kind][0]
    if (this.kind === 'herald') this.barrier = 1
    pushFrom(this.pos,target,this.radius+1.8)
    this.boundary()
  }
  get boss() {return this.kind==='boss'}

  private start(state:EnemyState,duration:number) {
    this.state = state
    this.phase = 0
    this.duration = duration
  }
  private cancel(game:Game) {
    this.marks.length = 0
    for (let i=game.telegraphs.length-1;i>=0;i--) {
      if (game.telegraphs[i].owner === this.id) game.telegraphs.splice(i,1)
    }
  }
  damage(game:Game,n:number,heavy:boolean,critical:boolean) {
    if (!this.hp || (this.state==='spawn' && this.phase < .32)) return false
    if (this.barrier>0) {
      if (this.boss) {
        game.notice('빛나는 별인에 서서 결계를 풀자')
        return false
      }
      // Heavy finishers and perfectly timed counters resonate against the ward.
      const pressure = n / game.player.attack * (critical ? .16 : heavy ? .079 : .025)
      this.barrier = Math.max(0, this.barrier - pressure)
      if (this.barrier>0) n = Math.max(1,Math.round(n*.25))
      else {
        game.emit('toast',{text:'익관의 결계 파괴'})
        game.player.perfect = 1.85
      }
    }
    this.hp = Math.max(0,this.hp-n)
    this.flash = .12
    const contact = this.pos.clone()
    contact.y += this.height
    game.emit('hit',{pos:contact,amount:n,variant:critical ? 1 : 0,enemy:this.id})
    if (!this.hp) {
      this.cancel(game)
      this.start('death',this.boss ? 3.2 : 1.16)
      game.emit('die',{pos:this.pos,enemy:this.id,yaw:this.yaw,amount:GUARDIANS[this.kind].xp})
      game.onKilled(this)
    } else if (this.boss && this.stage===1 && this.hp<=this.maxHp*.52) {
      this.cancel(game)
      this.stage = 2
      this.barrier = 1
      this.count = 0
      this.start('awaken',1.92)
      const center = ISLANDS[this.island]
      this.dash.set(center.x-this.pos.x,0,center.z-this.pos.z)
      this.cooldown = 0
      game.emit('awaken',{pos:this.pos,enemy:this.id,yaw:this.yaw})
      game.beginWard()
    } else if (!this.boss && this.stagger <= 0 && heavy &&
               (this.state==='chase' || this.state==='recover' || this.state==='idle')) {
      // A stagger should buy an opening, never skip a recovery and bring the
      // next attack forward. Preserve the remaining recovery across the pose.
      if (this.state==='recover') this.cooldown = (1-this.phase)*this.duration + this.rest()
      else this.cooldown = Math.max(this.cooldown,.27)
      this.start('hit',.31)
      this.stagger = 2.9
    }
    return true
  }

  private choose(game:Game,d:number): AttackKind {
    if (this.boss && this.barrier>0) return this.count%2 ? 'wave' : 'meteor'
    const pattern = this.stage===2 ? AWAKENED : PATTERNS[this.kind]
    const move = pattern[this.count%pattern.length]
    if (game.player.pos.y-this.pos.y > (this.boss ? 5 : 2.6)) return this.boss ? 'meteor' : 'burst'
    if (this.kind==='watcher') return d < 2.5 && this.count%2 ? 'nova' : move
    if (d > (this.boss ? 15 : 12)) return this.boss ? 'meteor' : 'dash'
    if (d > (this.boss ? 7.2 : 4.6) && (move==='swing' || move==='nova')) return 'dash'
    return move
  }

  private swingRange() {
    return this.boss ? 8.6 : this.kind==='herald' ? 4.6 : 3.9
  }
  private rest() {
    return this.boss ? .52 : this.kind==='watcher' ? 1.42 : 1.13
  }

  private prepare(game:Game,attack:AttackKind) {
    this.attack = attack
    this.count++
    const target = game.player.pos
    this.yaw = toward(this.pos,target)
    this.side = -this.side
    this.start('windup',WARNING[attack]*(this.boss ? (this.stage===1 ? 1.22 : 1.05) : 1))
    const mark = (shape:Shape,radius:number,pos=this.pos,width=0,angle=0) => {
      const warning:Telegraph = {
        id:game.nextId(),owner:this.id,attack,yaw:this.yaw,shape,
        pos:pos.clone(),radius,width,angle,progress:0,duration:this.duration
      }
      warning.pos.y = this.pos.y
      this.marks.push(warning)
      game.telegraphs.push(warning)
    }
    if (attack==='swing') mark('cone',this.swingRange(),this.pos,0,this.boss ? 2.75 : 2.36)
    else if (attack==='dash') {
      const len = clamp(distance(target,this.pos)+2.1,5.6,this.boss ? 18.5 : 12.5)
      mark('beam',len,this.pos,this.boss ? 4.8 : 2.75)
      setHeading(this.dash,this.yaw,len-this.radius)
      const court = ISLANDS[this.island]
      this.dash.add(this.pos)
      confine(this.dash,court,court.r-this.radius-1.2)
      this.dash.sub(this.pos)
    } else if (attack==='nova') mark('circle',this.boss ? (this.stage===2 ? 9.5 : 8.3) : 5.2)
    else if (attack==='wave') mark('ring',15,this.pos,10.6)
    else {
      const radius = this.boss ? 3.65 : attack==='meteor' ? 2.7 : 2.25
      mark('circle',radius,target)
      if (attack==='meteor') {
        // Always leave a clear retreat lane parallel to the caster's aim.
        for (const sign of [-1,1]) {
          const offset = setHeading(new Vector3(),this.yaw+Math.PI/2,sign*radius*1.92)
          const position = target.clone().add(offset)
          if (distance(position,ISLANDS[this.island]) < ISLANDS[this.island].r) mark('circle',radius,position)
        }
      }
    }
    game.lastWarning = game.time
    game.emit('warn',{enemy:this.id,yaw:this.yaw,pos:this.pos,target:target.clone()})
  }

  private fire(game:Game) {
    this.start('strike',this.boss ? .65 : .42)
    for (const t of this.marks) {
      t.progress = 1
      game.emit('enemyStrike',{enemy:this.id,pos:this.pos,target:t.pos.clone(),yaw:this.yaw,telegraph:t})
    }
    const power = this.boss ? (this.stage===1 ? 40 : 48) :
      19 + this.level*3.3 + (this.kind==='herald' ? 5 : 0)
    game.player.receive(game,this,this.marks,Math.round(power*POWER[this.attack]))
    this.cancel(game)
  }

  private boundary() {
    const court = ISLANDS[this.island]
    confine(this.pos,court,court.r-this.radius-.8)
    resolveWalls(this.pos,this.radius,this.height+1)
    confine(this.pos,court,court.r-this.radius-.3)
  }

  private steer(game:Game,dt:number,d:number) {
    const watcher = this.kind==='watcher'
    const player = game.player.pos
    const bearing = toward(this.pos,player)
    this.yaw = turn(this.yaw,bearing,8.5,dt)
    const approach = watcher ? clamp((d-7.5)*.5,-.65,1) : clamp((d-this.radius-1.53)*.6,0,1)
    const strafe = (watcher ? .47 : .18) * clamp(1-approach,0,1)*this.side
    const dir = setHeading(this.direction,bearing,approach)
    dir.x += Math.cos(bearing)*strafe
    dir.z -= Math.sin(bearing)*strafe
    // Tangent steering around a pillar prevents running in place into a wall.
    for (const o of OBSTACLES) {
      const dx = o.x-this.pos.x, dz = o.z-this.pos.z
      if (Math.abs(dx)>6 || Math.abs(dz)>6 || dx*dir.x+dz*dir.z <= 0) continue
      const len = Math.hypot(dx,dz)
      if (len > this.radius+o.r+1.4 || len<.001) continue
      const sign = dx*dir.z-dz*dir.x > 0 ? 1 : -1
      const amount = clamp((this.radius+o.r+1.4-len)*.82,0,.95)
      dir.x -= sign*dz/len*amount
      dir.z += sign*dx/len*amount
    }
    dir.clampLength(0,1)
    const speed = GUARDIANS[this.kind].speed * (this.stage===2 ? 1.24 : 1)
    this.pos.addScaledVector(dir,dt*speed)
    for (const other of game.enemies) {
      if (other===this || other.hp<=0) continue
      pushFrom(this.pos,other.pos,this.radius+other.radius+.35)
    }
    pushFrom(this.pos,player,this.radius+.65)
    this.boundary()
  }

  private chase(game:Game,dt:number) {
    const d = distance(this.pos,game.player.pos)
    const intent = this.choose(game,d)
    const range = this.boss && this.barrier>0 ? 45 :
                  intent==='swing' ? this.swingRange()-.36 : intent==='nova' ? (this.boss ? 8 : 4.8) :
                  intent==='wave' ? 14 : intent==='dash' ? (this.boss ? 18 : 12) : 30
    const canAttack = this.cooldown <= 0 && d <= range &&
      (this.boss || game.time-game.lastWarning > .88)
    if (canAttack) this.prepare(game,intent)
    else if (this.boss && this.barrier>0) this.yaw = turn(this.yaw,toward(this.pos,game.player.pos),6,dt)
    else this.steer(game,dt,d)
  }

  tick(game:Game,dt:number) {
    this.flash = Math.max(0,this.flash-dt)
    this.stagger = Math.max(0,this.stagger-dt)
    this.previous.copy(this.pos)
    if (this.state==='chase' || this.state==='idle') {
      this.cooldown -= dt
      this.phase = (this.phase+dt*.7)%1
      this.chase(game,dt)
    } else {
      const old = this.phase
      this.phase = Math.min(1,this.phase+dt/this.duration)
      const ended = this.phase >= 1
      if (this.state==='awaken') {
        const ease = (t:number) => t*t*(3-2*t)
        this.pos.addScaledVector(this.dash,ease(this.phase)-ease(old))
        if (ended) this.start('chase',1)
      } else if (this.state==='windup') {
        this.marks.forEach(t => t.progress=this.phase)
        if (ended) this.fire(game)
      } else if (this.state==='strike') {
        if (this.attack==='dash') {
          this.pos.addScaledVector(this.dash,(1-old)**2 - (1-this.phase)**2)
          pushFrom(this.pos,game.player.pos,this.radius+.53)
          this.boundary()
        }
        if (ended) this.start('recover',this.boss ? (this.stage===2 ? .72 : 1.05) : 1.02)
      } else if (ended && this.state!=='death') {
        if (this.state==='recover') this.cooldown = this.rest()
        this.start('chase',1)
      }
    }
    this.vel.subVectors(this.pos,this.previous).multiplyScalar(1/dt)
  }
}
