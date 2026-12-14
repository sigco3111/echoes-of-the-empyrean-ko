import { Vector3 } from 'three'
import { WALK_SPEED, NOMINAL_SPEED, SPRINT_SPEED, GUARD_SPEED, gaitSpeed, sideWalk, strideLength } from '../stride'
import { ISLANDS } from '../level'
import { terrainAt } from '../world/obstacles'
import { CHECKPOINTS, ITEMS, POTION_CD, SKILLS } from './data'
import {
  approach, avoidCliffs, clamp, distance, floorAt, inFootprint,
  pushFrom, readAxes, resolveWalls, setHeading, toward, turn, wrap
} from './geometry'
import type { Game } from './index'
import type { Journey } from './journey'
import type { Foe } from './foe'
import type { Action, Controls, Player, Skill, Slot, Telegraph } from './types'

const CHAIN = [
  {action:'attack1', length:.47, impact:.42, arc:105, damage:1},
  {action:'attack2', length:.53, impact:.46, arc:140, damage:1.25},
  {action:'attack3', length:.72, impact:.56, arc:245, damage:1.95}
] as const
const CAST = {
  q:{length:.62, impact:.45, radius:3.6, damage:3.45, id:1},
  e:{length:.9, impact:.55, radius:5.2, damage:2.2, id:2},
  r:{length:1.25, impact:.64, radius:6.8, damage:7.9, id:3}
} as const
const BODY = .31
const SKILLS_LIST = ['q','e','r'] as const
const comboInput = (input:Controls) => input.held.has('Mouse0')
const approachZero = (x:number,dt:number) => Math.max(0,x-dt)

type Command = 'attack'|'dodge'|'guard'|Skill
export class Hero implements Player {
  pos = new Vector3()
  vel = new Vector3()
  yaw = Math.PI
  speed = 0
  action: Action = 'idle'
  phase = 0
  grounded = true
  flying = false
  gliding = false
  invulnerable = 0
  perfect = 0
  combo = 0
  hp = 0
  maxHp = 0
  mp = 100
  maxMp = 100
  stamina = 100
  maxStamina = 100
  level = 1
  xp = 0
  nextXp = 100
  attack = 0
  defense = 0
  cooldown = {q:0,e:0,r:0}
  potions = 3
  potionCooldown = 0
  inventory:string[] = []
  equipped:Record<Slot,string> = {blade:'wake',charm:'oath'}

  private axes = new Vector3()
  private previous = new Vector3()
  private motion = new Vector3()
  private origin = new Vector3()
  private target = new Vector3()
  private length = 0
  private impact = 0
  private dealt = false
  private gait = 0
  private coyote = .14
  private jumpBuffer = 0
  private dodgeRecovery = 0
  private guardTime = 0
  private guardRecovery = 0
  private parry = 0
  private outOfReach = 0
  private comboTime = 0
  private hurtTime = 0
  private staminaDelay = 0
  private exhausted = false
  private pending:Command | null = null
  private commandTTL = 0
  private burstLift = 0
  private flightRequest = 0
  private autoGlide = false

  constructor(journey:Journey) {
    this.pos.copy(CHECKPOINTS[journey.checkpoint])
    this.refresh(journey)
    this.hp = this.maxHp
    this.potions = journey.potions
  }

  refresh(journey:Journey) {
    const old = this.maxHp
    const growth = journey.growth()
    this.level = growth.level
    this.xp = growth.xp
    this.nextXp = growth.nextXp
    this.inventory = journey.inventory()
    this.equipped = {...journey.equipped}
    const blade = ITEMS[this.equipped.blade], charm = ITEMS[this.equipped.charm]
    this.attack = 16 + 4*(this.level-1) + blade.attack + charm.attack
    this.defense = 2*(this.level-1) + blade.defense + charm.defense
    this.maxHp = 208 + 23*(this.level-1) + blade.hp + charm.hp
    // Preserve health proportion so gear swaps cannot be used to heal.
    if (old && this.hp > 0) this.hp = Math.max(1, this.hp * this.maxHp / old)
  }

  restore(game:Game, amount:number) {
    const healed = Math.min(amount,this.maxHp-this.hp)
    if (healed <= 0 || !this.hp) return
    this.hp += healed
    game.emit('heal', {amount:Math.round(healed)})
  }

  drink(game:Game) {
    if (!this.hp || this.hp >= this.maxHp || this.potions <= 0 || this.potionCooldown > 0) {
      game.notice(!this.potions ? '별이슬을 다 썼습니다' : this.potionCooldown > 0 ? '별이슬은 아직 사용할 수 없다' : 'HP가 가득 찼습니다')
      return false
    }
    this.potions--
    this.potionCooldown = POTION_CD
    this.restore(game, Math.ceil(this.maxHp*.48))
    game.emit('potion')
    return true
  }

  private spend(n:number) {
    this.stamina = Math.max(0,this.stamina-n)
    if (!this.stamina) this.exhausted = true
    this.staminaDelay = .52
  }

  private updateTimers(game:Game,dt:number) {
    this.invulnerable = approachZero(this.invulnerable,dt)
    this.perfect = approachZero(this.perfect,dt)
    this.comboTime = approachZero(this.comboTime,dt)
    this.hurtTime = approachZero(this.hurtTime,dt)
    this.guardRecovery = approachZero(this.guardRecovery,dt)
    this.parry = approachZero(this.parry,dt)
    this.dodgeRecovery = approachZero(this.dodgeRecovery,dt)
    this.flightRequest = approachZero(this.flightRequest,dt)
    this.jumpBuffer = approachZero(this.jumpBuffer,dt)
    this.staminaDelay = approachZero(this.staminaDelay,dt)
    this.potionCooldown = approachZero(this.potionCooldown,dt)
    this.commandTTL = approachZero(this.commandTTL,dt)
    this.burstLift = approachZero(this.burstLift,dt)
    if (!this.commandTTL) this.pending = null
    if (!this.comboTime) this.combo = 0
    for (const key of SKILLS_LIST) this.cooldown[key] = approachZero(this.cooldown[key],dt)
    this.coyote = this.grounded ? .14 : approachZero(this.coyote,dt)
    this.mp = Math.min(this.maxMp,this.mp + dt*(game.combat ? 1.8 : 8))
    if (!game.combat && this.hurtTime === 0) this.hp = Math.min(this.maxHp,this.hp + dt*this.maxHp*.035)
    if (!this.staminaDelay && this.grounded && this.action !== 'guard') {
      this.stamina = Math.min(this.maxStamina,this.stamina + dt*22)
      if (this.stamina >= 10) this.exhausted = false
    }
  }

  private readCommands(game:Game,input:Controls) {
    const down = input.pressed
    if (down.has('Tab')) {
      game.lock = game.lock ? null : game.nearest(28,input.yaw)
      if (!game.lock && !game.combat) game.notice('근처에 록온할 수 있는 적이 없다')
    }
    if (down.has('KeyG')) game.usePotion()
    if (down.has('KeyF')) this.flightRequest = .92
    if (this.flightRequest > 0) {
      if (!game.wings) {
        this.flightRequest = 0
        game.notice('백환의 참배길에서 별의 날개를 되찾자')
      }
      else if (this.flying) {
        this.flying = false
        this.vel.y = Math.min(this.vel.y,0)
        this.burstLift = this.flightRequest = 0
      } else if (this.stamina < 5) {
        this.flightRequest = 0
        game.notice('지상에서 스태미나를 회복하자')
      }
      else if (!this.length || this.action === 'land' || (this.dealt && this.phase>.5)) {
        this.flying = true
        this.gliding = this.autoGlide = false
        this.grounded = false
        this.jumpBuffer = this.coyote = this.flightRequest = 0
        if (this.pending==='attack') this.pending = null
        this.vel.y = Math.max(4,this.vel.y)
        this.burstLift = .28
        this.length = 0
        this.action = 'flight'
        game.lock = null
        game.emit('flight')
      }
    }
    if (down.has('Space') && !this.flying) this.jumpBuffer = .18
    const command:Command|null =
      down.has('ShiftLeft') || down.has('ShiftRight') ? 'dodge' :
      down.has('KeyQ') ? 'q' : down.has('KeyE') ? 'e' : down.has('KeyR') ? 'r' :
      down.has('Mouse2') ? 'guard' : down.has('Mouse0') ? 'attack' : null
    if (command && !(command==='attack' && this.pending)) {
      this.pending = command
      this.commandTTL = command === 'attack' ? .36 : command==='dodge' || command==='guard' ? .29 : .57
    }
  }

  private setOneShot(action:Action,length:number,impact=0) {
    this.action = action
    this.length = length
    this.phase = 0
    this.impact = impact
    this.dealt = impact === 0
    this.motion.set(0,0,0)
    this.origin.copy(this.pos)
    this.target.copy(this.pos)
    this.guardTime = 0
    this.parry = 0
  }

  private beginDodge(game:Game) {
    if (this.dodgeRecovery > 0 || this.stamina < 17) return false
    this.setOneShot('dodge',.43)
    this.spend(17)
    this.dodgeRecovery = .49
    this.invulnerable = .30
    if (this.axes.lengthSq() > 0) this.motion.copy(this.axes)
    else setHeading(this.motion, this.yaw + (game.combat ? Math.PI : 0))
    this.motion.multiplyScalar(this.flying ? 5.2 : 3.78)
    this.yaw = toward({x:0,z:0},this.motion)
    game.emit('dodge')
    return true
  }

  private aim(game:Game,range:number) {
    const heading = this.axes.lengthSq() ? Math.atan2(this.axes.x,this.axes.z) : this.yaw
    const foe = game.lock && distance(this.pos,game.lock.pos) <= range + game.lock.radius
      ? game.lock : game.nearest(range,heading)
    if (foe) this.yaw = toward(this.pos,foe.pos)
    else this.yaw = heading
    return foe
  }

  private beginAttack(game:Game) {
    this.combo = this.combo%3 + 1
    const action = CHAIN[this.combo-1]
    this.setOneShot(action.action,action.length,action.impact)
    this.comboTime = action.length + .68
    const foe = this.aim(game,4.45)
    const lunge = foe
      ? clamp(distance(this.pos,foe.pos)-foe.radius-1.25,0,2.38)
      : this.axes.lengthSq() ? .92 : .43
    setHeading(this.motion,this.yaw,lunge)
    game.emit('attack',{variant:this.combo})
  }

  private beginSkill(game:Game,key:Skill) {
    if (this.cooldown[key] > 0) {
      game.notice(SKILLS[key].name + '은(는) 아직 사용할 수 없다')
      return
    }
    if (this.mp < SKILLS[key].cost) {
      game.notice('일반 공격을 적중해 MP를 회복하자')
      return
    }
    this.mp -= SKILLS[key].cost
    this.cooldown[key] = SKILLS[key].cooldown * (this.equipped.charm === 'sundial' ? .85 : 1)
    this.comboTime = 0
    this.setOneShot(key,CAST[key].length,CAST[key].impact)
    if (key === 'q') {
      const foe = this.aim(game,11)
      const length = foe ? clamp(distance(this.pos,foe.pos)-foe.radius-1.16,0,11) : 6.25
      setHeading(this.motion,this.yaw,length)
      this.target.add(this.motion)
      this.invulnerable = .36
    } else if (key === 'r') {
      const foe = this.aim(game,17)
      if (foe) this.target.copy(foe.pos)
      else this.target.add(setHeading(this.motion,this.yaw,6))
      this.motion.set(0,0,0)
    }
    game.emit(key,{target:this.target.clone()})
  }

  private handleAction(game:Game,input:Controls,dt:number) {
    if (this.action === 'guard') this.guardTime += dt
    const interruptible = this.action === 'land' || this.action.startsWith('attack') ||
      (this.dealt && this.action !== 'dodge' && this.action !== 'hit')
    if (this.pending === 'dodge' && (!this.length || interruptible)) {
      if (this.beginDodge(game)) this.pending = null
      else if (this.stamina < 17) {
        this.pending = null
        game.notice('스태미나가 부족하다')
      }
    }
    if (this.pending==='guard' && this.action.startsWith('attack') && this.dealt && this.stamina>=8) {
      this.pending = null
      this.beginGuard(game)
    }
    // A skill tap early in a swing is buffered through contact. Do not force
    // the player to release a held combo before the skill can start.
    if (this.pending && (this.pending==='q' || this.pending==='e' || this.pending==='r') &&
        this.action.startsWith('attack') && this.dealt && this.phase>.64) {
      this.length = 0
    }
    if (this.length && this.action !== 'land') return
    if (this.jumpBuffer && this.coyote && !this.flying) {
      this.jumpBuffer = this.coyote = this.length = 0
      this.vel.y = 7.8
      this.grounded = false
      game.emit('jump')
    }
    if (this.pending && this.pending !== 'dodge') {
      const action = this.pending
      this.pending = null
      if (action === 'attack') this.beginAttack(game)
      else if (action !== 'guard') this.beginSkill(game,action)
      else if (this.stamina >= 8) this.beginGuard(game)
    }
    if (!this.length && this.action !== 'guard' && input.held.has('Mouse2') && this.stamina >= 8) this.beginGuard(game)
    if (this.action === 'guard' && (this.stamina < 2 || (!input.held.has('Mouse2') && this.guardTime >= .16))) {
      this.action = 'idle'
      this.parry = this.guardTime = 0
    }
    if (!this.length && this.action !== 'guard' && comboInput(input)) this.beginAttack(game)
  }

  private beginGuard(game:Game) {
    this.action = 'guard'
    this.length = 0
    this.guardTime = this.phase = 0
    if (this.guardRecovery <= 0) {
      this.parry = .25
      this.guardRecovery = .62
    }
    this.aim(game,8)
    game.emit('guard')
  }

  private deal(game:Game) {
    this.dealt = true
    const key = this.action
    let center = this.pos, radius = 2.5, arc = Math.PI, damage = 1, heavy = false
    const skill = key==='q' || key==='e' || key==='r'
    if (skill) {
      const move = CAST[key]
      radius = move.radius
      damage = move.damage
      heavy = true
      if (key==='q' && this.equipped.blade==='polaris') damage *= 1.2
      if (key==='r') center = this.target
      if (key==='e') this.restore(game, Math.ceil(this.maxHp*(this.equipped.charm==='petal' ? .42 : .28)))
      game.emit('release',{variant:move.id,pos:center,target:this.origin.clone()})
      game.impact(0,key==='r' ? .07 : .025)
    } else {
      const move = CHAIN[Math.max(0,this.combo-1)]
      arc = move.arc*Math.PI/360
      damage = move.damage
      heavy = this.combo===3
    }
    let connected = false
    for (const foe of game.enemies) {
      if (!foe.hp || distance(foe.pos,center) > radius + foe.radius) continue
      if (Math.abs(foe.pos.y-center.y) > Math.max(2.6,foe.height+.8) && key !== 'r') continue
      if (Math.abs(wrap(toward(center,foe.pos)-this.yaw)) > arc) continue
      const crit = !!this.perfect || (this.combo === 3 && !skill && foe.state === 'recover')
      const bonus = crit ? 1.5 : 1
      connected = foe.damage(game,Math.round(this.attack*damage*bonus),heavy,crit) || connected
    }
    if (connected && !skill) {
      this.mp = Math.min(this.maxMp,this.mp + (this.combo===3 ? 8 : 4)*(this.equipped.charm==='tide' ? 2 : 1))
    }
    if (connected) game.impact(heavy ? .057 : .028,heavy ? .052 : .019)
  }

  receive(game:Game,foe:Foe,marks:Telegraph[],damage:number) {
    if (this.hp <= 0 || game.state !== 'playing') return
    const aerial = this.pos.y-foe.pos.y
    const above = foe.attack==='meteor' || foe.attack==='burst'
      ? 40 : foe.attack==='wave' ? .88 : foe.kind==='boss' ? 5.5 : 2.8
    if (aerial > above || aerial < -1) return
    const within = marks.some(m => inFootprint(this.pos,m))
    if (this.invulnerable > 0) {
      if (this.action==='dodge' && this.phase <= .5 && (within || marks.some(m => inFootprint(this.origin,m,.32)))) {
        this.perfect = 2.5
        this.stamina = Math.min(this.maxStamina,this.stamina+17)
        this.mp = Math.min(this.maxMp,this.mp+14)
        game.emit('perfect')
        game.impact(.095,.036)
      }
      return
    }
    if (!within) return
    const guarding = this.action==='guard' && this.stamina >= 8
    if (guarding && this.parry > 0) {
      this.setOneShot('attack3',.54)
      this.yaw = toward(this.pos,foe.pos)
      this.invulnerable = .48
      this.perfect = 2
      this.mp = Math.min(this.maxMp,this.mp+16)
      game.emit('counter',{enemy:foe.id,target:foe.pos.clone()})
      foe.damage(game,Math.round(this.attack*(this.equipped.blade==='mirror' ? 5.4 : 3.6)),true,true)
      game.impact(.085,.065)
      return
    }
    const amount = Math.max(1,Math.round(damage*(1-this.defense/100)*(guarding ? .22 : 1)))
    if (guarding) this.spend(12)
    this.hp = Math.max(0,this.hp-amount)
    this.hurtTime = 4
    this.invulnerable = .46
    game.emit('hurt',{enemy:foe.id,amount,variant:guarding ? 1 : 0})
    game.impact(guarding ? .018 : .053,guarding ? .02 : .061)
    if (!this.hp) game.defeat()
    else if (!guarding && this.action !== 'q' && this.action !== 'e' && this.action !== 'r') {
      this.setOneShot('hit',.31)
      setHeading(this.motion, toward(foe.pos,this.pos),.52)
    }
  }

  /** Smoothstep in normalized action time keeps the lunge in sync with contact. */
  private displacement(t:number) {
    const key = this.action
    if (key==='dodge' || key==='hit') return 1-(1-t)**2.1
    const x = clamp(t/Math.max(.01,this.impact),0,1)
    return x*x*(3-2*x)
  }

  /** Auto-lift prevents a head-on flight into a cliff. Vertical controls always
   *  override the assistance, except while touching a sheer rock face. */
  private flightLift(game:Game,input:Controls) {
    let lift = input.held.has('Space') ? 8.5 : input.held.has('KeyX') ? -8.5 : this.burstLift ? 6.7 : 0
    const steering = this.axes.lengthSq() > .01
    if (steering) {
      for (const island of ISLANDS) {
        const h = island.y + 2.5 - this.pos.y
        if (h <= 0) continue
        const dx = island.x-this.pos.x, dz = island.z-this.pos.z
        const radius = Math.hypot(dx,dz)
        const d = radius-island.r
        if (d < -1 || d > 5 + Math.max(24,h*2)) continue
        if ((dx*this.axes.x + dz*this.axes.z) / Math.max(radius,.01) < .42) continue
        if (lift === 0 || (d < 1 && h > 2.5)) lift = clamp(h*3,0,9.8)
      }
    }
    // Assist fine vertical alignment on the wind course, without steering yaw.
    const ring = game.activeRing
    if (ring && !input.held.has('Space') && !input.held.has('KeyX') && distance(this.pos,ring) < 24) {
      lift = clamp((ring.y-this.pos.y-1)*3.8,-9.8,9.8)
    }
    if (lift > 0) lift *= clamp((40-this.pos.y)/2,0,1)
    return lift
  }

  private advanceStride(game:Game,dt:number) {
    // Footfall events and leg IK use one clock, including the guarded walk.
    const angle = Math.atan2(this.vel.x,this.vel.z)-this.yaw
    const lateral = Math.abs(Math.sin(angle))
    const pattern = gaitSpeed(this.speed,this.action==='guard')
    const stride = strideLength(pattern,sideWalk(pattern,lateral))
    const next = this.gait + this.speed*dt/stride
    if (Math.floor(next*2) !== Math.floor(this.gait*2)) {
      game.emit('step',{variant:terrainAt(this.pos.x,this.pos.z)})
    }
    this.phase = this.gait = next%1
  }

  private move(game:Game,input:Controls,dt:number) {
    const shift = input.held.has('ShiftLeft') || input.held.has('ShiftRight')
    const walking = input.held.has('KeyZ')
    const wantsMove = this.axes.lengthSq() > .01
    if (this.flying) {
      this.spend(dt*(shift ? 5.8 : 2.8)*(this.equipped.charm==='plume' ? .5 : 1))
      if (this.stamina <= 0) {
        this.flying = false
        this.autoGlide = true
        game.notice('날개를 쉬게 하자 X로 하강')
      }
    }
    if (!this.flying && !this.grounded) {
      if (input.held.has('KeyX')) this.autoGlide = false
      const gliding = this.vel.y <= .15 && (input.held.has('Space') || this.autoGlide)
      if (gliding && !this.gliding) game.emit('glide')
      this.gliding = gliding
    }
    const free = !this.length || this.action === 'land'
    const guarding = this.action === 'guard'
    const sprint = wantsMove && shift && !walking && !guarding && !this.exhausted
    if (free) {
      if (this.grounded && sprint) this.spend(dt*5.6)
      const speed = this.flying ? (shift ? 15.8 : 11.5) : this.gliding ? 8.5 :
        guarding ? GUARD_SPEED : walking ? WALK_SPEED : sprint ? SPRINT_SPEED : NOMINAL_SPEED
      if (!wantsMove && this.gliding) setHeading(this.axes,this.yaw,.71)
      const response = this.flying ? (wantsMove ? 8.7 : 11) : this.gliding ? 7.2 : this.grounded ? 23 : 10
      this.vel.x = approach(this.vel.x,this.axes.x*speed,response,dt)
      this.vel.z = approach(this.vel.z,this.axes.z*speed,response,dt)
      if (game.lock) this.yaw = turn(this.yaw,toward(this.pos,game.lock.pos),22,dt)
      else if (wantsMove) this.yaw = turn(this.yaw,Math.atan2(this.axes.x,this.axes.z),this.flying ? 9 : 20,dt)
      this.pos.x += this.vel.x*dt
      this.pos.z += this.vel.z*dt
    }
    if (this.length) {
      const prev = this.phase
      this.phase = Math.min(1,prev+dt/this.length)
      if (!free) {
        const v = this.displacement(this.phase)-this.displacement(prev)
        this.pos.addScaledVector(this.motion,v)
        this.vel.x = this.motion.x*v/dt
        this.vel.z = this.motion.z*v/dt
      }
    }
    if (this.flying) {
      this.vel.y = approach(this.vel.y,this.flightLift(game,input),10,dt)
    } else if (this.gliding) {
      this.vel.y = approach(this.vel.y,-1.72,13,dt)
    } else if (!this.grounded) {
      this.vel.y = Math.max(-27,this.vel.y-20.6*dt)
    }
    this.pos.y = Math.min(40,this.pos.y+this.vel.y*dt)
    if (this.pos.y >= 40) this.vel.y = Math.min(0,this.vel.y)
    avoidCliffs(this.pos,this.previous.y)
    resolveWalls(this.pos,BODY,1.72)
    for (const foe of game.enemies) {
      if (foe.hp && this.pos.y < foe.pos.y+foe.height+1) {
        pushFrom(this.pos,foe.pos,foe.radius+BODY)
      }
    }
    let floor = floorAt(this.pos)
    if (this.grounded && !free && (game.combat || this.action !== 'dodge') && !isFinite(floor)) {
      // No automatic attack lunge, combat dodge or enemy knockback over a ledge.
      this.pos.x = this.previous.x
      this.pos.z = this.previous.z
      floor = floorAt(this.pos)
    }
    if (this.previous.y >= floor - .14 && this.pos.y <= floor + .018 && this.vel.y <= .01) {
      const landed = !this.grounded
      this.pos.y = floor
      this.grounded = true
      this.flying = this.gliding = this.autoGlide = false
      this.vel.y = this.burstLift = 0
      if (landed) {
        if (!this.length) this.setOneShot('land',.20)
        game.emit('land',{variant:terrainAt(this.pos.x,this.pos.z)})
      }
    } else {
      this.grounded = false
    }
    this.speed = distance(this.pos,this.previous)/dt
    // At the bridge, a missed, held jump can become a very long glide
    // underneath the landing. No lower island is reachable before flight.
    if (this.pos.y < -25 || (!game.wings && this.gliding && this.pos.y < -6)) {
      game.rescue()
      return
    }
    if (this.length) {
      if (!this.dealt && this.phase >= this.impact) this.deal(game)
      if (this.phase >= 1) this.length = 0
    } else if (guarding) {
      if (this.grounded && this.speed > .16) this.advanceStride(game,dt)
      else this.phase = (this.phase + dt*.5)%1
    } else if (this.flying || this.gliding) {
      this.action = this.flying ? 'flight' : 'glide'
      this.phase = (this.phase + dt*.5)%1
    } else if (!this.grounded) {
      this.action = 'jump'
      this.phase = clamp((7.8-this.vel.y)/15.6,0,1)
    } else if (this.speed > .16) {
      this.action = this.speed > 6.7 ? 'sprint' : this.speed > 2.6 ? 'run' : 'walk'
      this.advanceStride(game,dt)
    } else {
      this.action = 'idle'
      this.phase = (this.phase + dt*.25)%1
    }
  }

  tick(game:Game,input:Controls,dt:number) {
    this.updateTimers(game,dt)
    readAxes(this.axes,input)
    if (game.lock) {
      this.outOfReach = distance(this.pos,game.lock.pos) > 30 ? this.outOfReach + dt : 0
      if (this.outOfReach > .4) game.lock = null
    }
    this.readCommands(game,input)
    this.handleAction(game,input,dt)
    this.previous.copy(this.pos)
    this.move(game,input,dt)
  }

  endPose(won:boolean) {
    this.setOneShot(won ? 'victory' : 'death',won ? 3 : 1.75)
    this.speed = 0
    this.vel.set(0,0,0)
    this.flying = this.gliding = false
  }

  settle(dt:number) {
    this.phase = Math.min(1,this.phase + dt/this.length)
    const floor = floorAt(this.pos)
    if (this.pos.y > floor && Number.isFinite(floor)) {
      this.pos.y = Math.max(floor,this.pos.y-9*dt)
      this.grounded = this.pos.y === floor
    }
  }
}
