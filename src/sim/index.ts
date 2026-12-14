import { Vector3 } from 'three'
import { ISLANDS } from '../level'
import {
  BATTLES, HOOPS, ITEMS, LESSON, LETTERS, MEMORY, PETALS, ROAD, SHRINES,
  STARS, STAR_ITEMS, STAR_NAMES, TREASURES, WARDS
} from './data'
import { Foe } from './foe'
import { clamp, distance, islandAt, toward, wrap } from './geometry'
import { Hero } from './hero'
import { count, has, Journey } from './journey'
import { guide } from './objectives'
import type { Controls, EventType, GameEvent, GameState, Objective, Pickup, Simulation, Telegraph } from './types'

export type * from './types'
export { SKILLS, ITEMS, POTION_CD } from './data'
export { SAVE_KEY } from './journey'
export { floorAt } from './geometry'

const EMPTY:ReadonlySet<string> = new Set()
const CHEST = 1000, HOOP = 1100, PETAL = 1200, STAR = 1300, DROP = 1400
const SEAL = 2000, WARD = 2100, PATH = 2200, START = 2300

export class Game implements Simulation {
  journey = new Journey()
  player = new Hero(this.journey)
  enemies:Foe[] = []
  telegraphs:Telegraph[] = []
  pickups:Pickup[] = []
  events:GameEvent[] = []
  objective:Objective = {title:'',text:'',hint:'',target:null,marker:''}
  lock:Foe|null = null
  state:GameState = 'playing'
  time = 0
  hitstop = 0
  shake = 0
  arena = 0
  destination = 2
  waveStart = 0
  lastWarning = -10

  private transition = 0
  private nextWave = 0
  private id = 10000
  private queued:GameEvent[] = []
  private keys = new Set<string>()
  private ticking = false
  private noticeAt = -10
  private drops:Pickup[] = []
  private lesson = true
  private wardSteps = 0
  private charge = 0
  private firstFlight = false
  private intro = false
  private skyHint = false

  constructor() {
    this.syncPickups()
    this.updateGuide()
  }

  get elapsed() {return this.journey.elapsed}
  get checkpoint() {return ISLANDS[this.journey.checkpoint].name}
  get wings() {return this.journey.wings}
  get stones() {return count(this.journey.stones)}
  get cleared() {return this.journey.cleared}
  get boss() {return this.enemies.find(e => e.boss && e.hp > 0) || null}
  get combat() {return this.enemies.some(e => e.hp > 0)}
  get activeRing() {
    const j = this.journey
    if (this.stones===3) return ROAD[j.road] ?? null
    return this.wings ? HOOPS[j.rings] ?? null : null
  }
  get seal() {return this.pickups.find(v => v.kind==='seal' && v.active)}

  nextId() {return this.id++}

  emit(type:EventType, details:Partial<Omit<GameEvent,'type'>> = {}) {
    const args = {
      variant:0, yaw:this.player.yaw, ...details,
      pos:(details.pos ?? this.player.pos).clone(), type
    }
    ;(this.ticking ? this.events : this.queued).push(args)
  }
  notice(text:string) {
    if (this.time-this.noticeAt < 1.2) return
    this.noticeAt = this.time
    this.emit('toast',{text})
  }
  impact(freeze:number,shake:number) {
    this.hitstop = Math.max(this.hitstop,freeze)
    this.shake = Math.max(this.shake,shake)
  }

  save() {
    this.journey.potions = this.player.potions
    return this.journey.save()
  }
  summary() {return Journey.load()?.summary() ?? null}
  load() {
    const saved = Journey.load()
    if (!saved) return false
    this.begin(saved)
    this.emit('respawn')
    return true
  }
  restart() {
    this.begin(new Journey())
    this.save()
  }
  /** The ending can lead back into the transformed world even in a browser
   *  that does not permit persistent storage. */
  roam() {
    if (!this.cleared) return false
    this.journey.potions = this.player.potions
    this.begin(this.journey)
    this.emit('respawn')
    return true
  }
  retry() {
    const j = this.journey
    if (j.cleared) {
      j.defeated.delete(BATTLES[5][0][0].id)
      if (j.equipped.blade === 'bell') j.equipped.blade = 'polaris'
      j.checkpoint = 5
    }
    j.potions = Math.max(3,this.player.potions)
    this.begin(j)
    this.emit('respawn')
    this.save()
  }
  private begin(j:Journey) {
    this.journey = j
    this.player = new Hero(j)
    this.events.length = this.queued.length = 0
    this.keys.clear()
    this.clearArena()
    this.state = 'playing'
    this.hitstop = this.shake = this.transition = this.time = 0
    this.waveStart = this.nextWave = 0
    this.lastWarning = this.noticeAt = -10
    this.intro = j.elapsed > 2 || j.checkpoint !== 0
    this.firstFlight = j.wings
    this.skyHint = false
    this.lesson = !j.checkpoint
    this.arena = this.destination = j.checkpoint
    this.syncPickups()
    this.updateGuide()
  }
  equip(id:string) {
    const item = ITEMS[id]
    if (!item || !this.player.inventory.includes(id) || !this.player.hp) return false
    this.journey.equipped[item.slot] = id
    this.player.refresh(this.journey)
    this.save()
    return true
  }
  usePotion() {
    if (this.state!=='playing' || !this.player.drink(this)) return false
    this.save()
    return true
  }

  /** Soft targeting favors close enemies and uses heading to break near-ties. */
  nearest(range:number,heading:number) {
    let best:Foe|null = null, score=Infinity
    for (const foe of this.enemies) {
      if (foe.hp <= 0) continue
      const d = distance(this.player.pos,foe.pos)-foe.radius
      if (d > range) continue
      const angle = Math.abs(wrap(toward(this.player.pos,foe.pos)-heading))
      const weight = d + angle*1.07
      if (weight < score) { best = foe; score = weight }
    }
    return best
  }

  private rewards() {
    const p = this.player, level = p.level
    p.refresh(this.journey)
    if (p.level > level) {
      p.hp = p.maxHp
      p.mp = p.maxMp
      this.emit('level',{amount:p.level,text:'레벨 ' + p.level + ' HP·MP 회복'})
    }
  }

  beginWard() {
    this.wardSteps = this.charge = 0
    this.lock = null
    this.syncPickups()
    this.emit('story',{text:'"버림받는 아픔을 네가 알기나 해?"'})
  }

  onKilled(foe:Foe) {
    const j = this.journey, p = this.player
    if (j.defeated.has(foe.id)) return
    j.defeated.add(foe.id)
    if (this.lock === foe) this.lock = this.nearest(22,p.yaw)
    if (!this.combat) this.nextWave = this.time + 2.25
    if (foe.boss) {
      this.rewards()
      this.state = 'victory'
      this.transition = 0
      this.lock = null
      this.telegraphs.length = 0
      p.endPose(true)
      this.emit('victory',{pos:foe.pos})
      this.impact(.13,.08)
      this.save()
      return
    }
    if (foe.island === 1 && j.wings) {
      j.equipped.blade = 'dawn'
      p.stamina = p.maxStamina
      p.potions = Math.max(p.potions,3)
      this.emit('pickup',{variant:3,text:'별의 날개 해방 백환의 빛나는 칼날 장착'})
      this.emit('story',{text:'꽃과 물과 별. 세 개의 향석에 마지막 종소리가 잠들어 있다.'})
    } else if (foe.id%10 === 1 && p.potions < 9) {
      this.drops.push({
        kind:'potion', id:DROP+foe.id, pos:foe.pos.clone(), yaw:0, radius:2.3, active:true
      })
    }
    this.rewards()
    this.syncPickups()
    this.save()
  }

  defeat() {
    this.journey.defeats++
    this.lock = null
    this.transition = 0
    this.telegraphs.length = 0
    this.player.endPose(false)
    this.emit('death')
    this.save()
  }

  /** Falling is recoverable. The tutorial returns to a short run-up to the gap. */
  rescue() {
    const j = this.journey, old = this.player
    j.potions = old.potions
    this.clearArena()
    const p = this.player = new Hero(j)
    p.hp = Math.max(1, old.hp - Math.ceil(p.maxHp*.06))
    p.invulnerable = 2
    if (!j.checkpoint && old.pos.z < -4) p.pos.set(0,0,-6.4)
    this.arena = j.checkpoint
    this.nextWave = this.time + .85
    this.emit('respawn')
    this.emit('toast',{text:j.wings ? 'F로 날개를 펴고 Space로 상승' : '석교 끝에서 Space 길게 누르기'})
    this.syncPickups()
  }

  private clearArena() {
    this.enemies.length = this.telegraphs.length = this.drops.length = 0
    this.lock = null
    this.arena = -1
    this.wardSteps = this.charge = 0
  }

  private enter(i:number) {
    this.clearArena()
    this.arena = i
    this.nextWave = this.time + .5
    this.syncPickups()
    if (i===5 && this.journey.road<ROAD.length) {
      this.emit('story',{text:this.stones<3 ? '종루는 침묵하고 있다. 아직 향석이 부족하다.' : '종루의 봉인이 풀리지 않는다. 하늘에 떠 있는 고리를 따라가자.'})
      return
    }
    const j = this.journey
    if (i>0 && i!==j.checkpoint && !j.cleared) {
      j.checkpoint = i
      this.emit('checkpoint',{text:this.checkpoint})
      this.save()
      if (i===2 && !j.petals) this.emit('story',{text:'"종이 울리면 이 나무 아래에서." 누구와의 약속일까.'})
      if (i===3 && !j.rings) this.emit('story',{text:'바람 밑에 아주 오래된 목소리가 가라앉아 있다.'})
      if (i===4 && !j.stars) this.emit('story',{text:'별지도가 반짝였다. 세 개의 별을 순서대로 잇자.'})
    }
  }

  private encounter() {
    const p = this.player, j = this.journey
    if (this.arena>=0) {
      const area = ISLANDS[this.arena]
      if (distance(area,p.pos) > area.r + 11) {
        this.clearArena()
        this.syncPickups()
      }
    }
    const site = islandAt(p.pos,-.4)
    if (site>=0 && site!==this.arena && p.pos.y>=ISLANDS[site].y-.05 &&
        p.pos.y <= ISLANDS[site].y+5 && (site<2 || this.wings)) {
      this.enter(site)
    }
    const i = this.arena
    if (i<1 || this.combat || !p.grounded || site!==i || this.time<this.nextWave) return
    const group = j.nextGroup(i)
    if (!group) return
    if (i===2 && group[0].wave>count(j.petals)) return
    if (i===3 && j.rings<HOOPS.length) return
    if (i===4 && group[0].wave>j.stars) return
    if (i===5 && (j.road<ROAD.length || distance(ISLANDS[5],p.pos)>18.5)) return
    this.waveStart = this.time
    for (const spawn of group) {
      if (j.defeated.has(spawn.id)) continue
      // Any of the three sky islands can be explored first. Match the level
      // of each wave to the journey while preserving its own enemy formation.
      const shift = i>=2 && i<=4 ? this.stones-(i-2) : 0
      this.enemies.push(new Foe({...spawn,level:spawn.level+shift},p.pos))
    }
    if (i===5) {
      const boss = this.boss!
      this.emit('boss',{pos:boss.pos,enemy:boss.id})
      this.emit('story',{text:'"이별을 알리는 그 소리를 두 번 다시 울리게 하지 않겠어."'})
    } else if (i===1 && group[0].wave===3) {
      this.emit('story',{text:'저 날개…… 익관의 사도가 내 힘을 봉하고 있어.'})
    }
  }

  private syncPickups() {
    const j = this.journey
    this.pickups.length = 0
    if (this.lesson && !j.wings && this.arena===0) {
      this.pickups.push({id:START,kind:'seal',pos:LESSON,yaw:0,radius:2,active:true})
    }
    TREASURES.forEach((reward,i) => {
      if (has(j.chests,i) || (i>1 && !j.wings)) return
      this.pickups.push({id:CHEST+i,kind:'treasure',pos:reward.pos,yaw:0,radius:1.86,active:true})
    })
    if (j.wings) {
      PETALS.forEach((point,i) => {
        if (has(j.petals,i)) return
        this.pickups.push({id:PETAL+i,kind:'shard',pos:point,yaw:0,radius:1.98,active:true})
      })
      const road = this.stones===3
      const route = road ? ROAD : HOOPS
      const next = road ? j.road : j.rings
      for (let i=next;i<route.length;i++) {
        const pos = route[i]
        const yaw = i===route.length-1 ? toward(route[i-1],pos) : toward(pos,route[i+1])
        this.pickups.push({id:(road ? PATH : HOOP)+i,kind:'ring',pos,yaw,radius:road ? 3.52 : 3.16,active:i===next})
      }
      if (this.arena===4 && j.stars<STARS.length && (j.nextGroup(4)?.[0].wave ?? 0) > j.stars) {
        this.addSeals(STARS,SEAL,j.stars,2.65)
      }
      if (this.boss?.barrier) this.addSeals(WARDS,WARD,this.wardSteps,3.45)
      for (let i=2;i<=4;i++) if (j.won(i) && !has(j.stones,i)) {
        this.pickups.push({id:STAR+i,kind:'resonance',pos:SHRINES[i],yaw:0,radius:2.25,active:true})
      }
    }
    this.pickups.push(...this.drops)
  }

  private addSeals(points:Vector3[],base:number,next:number,radius:number) {
    for (let i=next;i<points.length;i++) {
      this.pickups.push({id:base+i,kind:'seal',pos:points[i],yaw:0,radius,active:i===next,charge:i===next ? this.charge : 0})
    }
  }

  private sealReached(item:Pickup) {
    this.charge = 0
    if (item.id===START) {
      this.lesson = false
      this.emit('toast',{text:'석교 끊어진 곳에서 Space 길게 누르기'})
    } else if (item.id<WARD) {
      this.journey.stars++
      this.nextWave = Math.max(this.nextWave,this.time+.72)
      this.emit('pickup',{variant:4,text:'별인이 밝혀졌다 '+this.journey.stars+' / 3'})
    } else {
      const boss = this.boss
      if (!boss) return
      this.wardSteps++
      boss.barrier = 1 - this.wardSteps/WARDS.length
      this.player.restore(this,Math.ceil(this.player.maxHp*.08))
      this.player.mp = Math.min(this.player.maxMp,this.player.mp+15)
      if (!boss.barrier) {
        this.emit('story',{text:'"돌아왔어요, 종지기님. 제 목소리가 들리나요?"'})
        this.emit('pickup',{variant:6,text:'종지기의 결계를 풀었다'})
        this.player.perfect = 3
      } else this.emit('pickup',{variant:5,text:'결계 풀기 '+this.wardSteps+' / 3'})
    }
  }

  private collect(item:Pickup) {
    const j = this.journey, p = this.player
    const id = item.id
    switch (item.kind) {
      case 'treasure': {
        const i = id-CHEST
        j.chests |= 1<<i
        const reward = ITEMS[TREASURES[i].item]
        p.potions = Math.min(9,p.potions+1)
        this.emit('pickup',{text:reward.name + ' 획득 I 장비'})
        this.emit('story',{text:LETTERS[i]})
        break
      }
      case 'ring':
        if (id>=PATH) {
          j.road++
          if (j.road===ROAD.length) {
            j.checkpoint = 5
            this.emit('checkpoint',{text:this.checkpoint})
            this.emit('toast',{text:'종루의 봉인이 풀렸다 F로 착지'})
          }
        } else {
          j.rings++
          if (j.rings===HOOPS.length) this.emit('story',{text:'물소리가 바뀌었다. 정원에 내려가 수호자에게로.'})
        }
        p.stamina = Math.min(p.maxStamina,p.stamina+21)
        this.emit('ring',{pos:item.pos,yaw:item.yaw,variant:id>=PATH ? j.road : j.rings})
        break
      case 'seal':
        this.sealReached(item)
        break
      case 'shard':
        j.petals |= 1<<(id-PETAL)
        this.emit('pickup',{variant:1,text:'성수의 꽃잎 ' + count(j.petals) + ' / 3'})
        break
      case 'resonance': {
        const i = id-STAR
        j.stones |= 1<<i
        const reward = ITEMS[STAR_ITEMS[i]]
        if (j.equipped[reward.slot]==='oath' || j.equipped[reward.slot]==='dawn') {
          j.equipped[reward.slot] = reward.id
        }
        p.potions = Math.min(9,p.potions+1)
        p.hp = p.maxHp
        p.mp = p.maxMp
        p.stamina = p.maxStamina
        this.emit('resonance',{variant:i-1,text:STAR_NAMES[i]+'　'+reward.name+' 획득'})
        this.emit('story',{text:MEMORY[i]})
        break
      }
      case 'potion':
        if (p.potions >= 9) return
        p.potions++
        this.drops.splice(this.drops.indexOf(item),1)
        this.emit('pickup',{variant:2,text:'별이슬　+1'})
        break
    }
    this.rewards()
    this.syncPickups()
    this.save()
  }

  private checkPickups(dt:number) {
    const p = this.player
    for (const item of this.pickups) {
      const d = distance(p.pos,item.pos)
      if (!item.active) continue
      if (item.kind==='seal' && item.id!==START) {
        if (p.grounded && d <= item.radius) this.charge = Math.min(1,this.charge+dt/1.25)
        else this.charge = Math.max(0,this.charge-dt*.28)
        item.charge = this.charge
        if (this.charge < 1) continue
      }
      if (d > item.radius) continue
      if (item.kind==='ring') {
        const vertical = item.pos.y-p.pos.y-1
        const depth = (p.pos.x-item.pos.x)*Math.sin(item.yaw) + (p.pos.z-item.pos.z)*Math.cos(item.yaw)
        if (p.grounded || Math.abs(depth)>1.24 || Math.hypot(d,vertical)>item.radius) continue
      } else if (Math.abs(item.pos.y-p.pos.y)>1.85) continue
      this.collect(item)
      break
    }
  }

  private updateGuide() {
    if (this.wings && this.stones<3) {
      const p = this.player.pos, j = this.journey
      const previous = this.destination
      let best=Infinity
      for (let i=2;i<=4;i++) {
        if (has(j.stones,i)) continue
        const weight = distance(p,ISLANDS[i]) - (i===previous ? 6 : 0)
        if (weight<best) {best=weight; this.destination=i}
      }
    }
    this.objective = guide(this)
  }

  private sceneHints() {
    if (!this.intro && this.time>1.2) {
      this.intro = true
      this.emit('story',{text:'누군가 멀리서 내 이름을 부르고 있다.'})
    }
    if (this.player.flying && !this.firstFlight) {
      this.firstFlight = true
      this.emit('toast',{text:'Space로 상승 X로 하강 F로 날개 접기'})
    }
    if (!this.skyHint && this.stones===3 && this.player.flying && !this.cleared) {
      this.skyHint = true
      this.emit('story',{text:'세 개의 마음은 한 종지기의 것이었다.'})
    }
  }

  private advance(dt:number,input:Controls) {
    this.time += dt
    if (this.state === 'victory' || this.player.hp<=0) {
      this.transition += dt
      this.player.settle(dt)
      if (this.state==='victory') {
        for (const foe of this.enemies) if (!foe.hp) foe.tick(this,dt)
        if (this.transition >= 5.2) {
          this.state = 'ending'
          this.emit('ending')
          this.save()
        }
      } else if (this.transition >= 1.75) this.state = 'dead'
      return
    }

    this.player.tick(this,input,dt)
    if (this.state!=='playing') return
    this.checkPickups(dt)
    this.encounter()
    for (const foe of this.enemies) {
      foe.tick(this,dt)
      if (this.player.hp<=0 || this.state!=='playing') break
    }
    for (let i=this.enemies.length-1;i>=0;i--) {
      const foe = this.enemies[i]
      if (!foe.hp && foe.phase >= 1) this.enemies.splice(i,1)
    }
    this.sceneHints()
  }

  /** Subdivide long frames for reliable hit windows. Key presses survive hitstop,
   *  while held input and camera orientation are sampled on every update. */
  tick(dt:number,input:Controls) {
    this.events.length = 0
    this.events.push(...this.queued)
    this.queued.length = 0
    if (this.state==='ending' || this.state==='dead' || !Number.isFinite(dt)) return
    this.ticking = true
    dt = clamp(dt,0,.25)
    this.journey.elapsed += dt
    this.shake *= Math.exp(-dt*13)
    for (const key of input.pressed) this.keys.add(key)
    const commands = {yaw:input.yaw,pitch:input.pitch,held:input.held,pressed:this.keys as ReadonlySet<string>}
    while (dt > 1e-7) {
      if (this.hitstop > 0) {
        const freeze = Math.min(this.hitstop,dt)
        dt -= freeze
        this.hitstop -= freeze
        continue
      }
      const delta = Math.min(dt,1/60)
      this.advance(delta,commands)
      this.keys.clear()
      commands.pressed = EMPTY
      dt -= delta
      if ((this.state as GameState)==='dead' || (this.state as GameState)==='ending') break
    }
    this.updateGuide()
    this.ticking = false
  }
}
