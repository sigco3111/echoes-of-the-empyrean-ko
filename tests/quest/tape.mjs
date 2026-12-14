/** Record ordinary input events and expected HUD values. The second run
 * replays the file against an uninstrumented distribution in a browser.
 * npm exec -- tsx tests/quest/tape.mjs 342 250 > ../qa/342.json
 */
import {readFileSync} from 'node:fs'
import {templates} from '../../src/profile.ts'
import {Journey,SAVE_KEY} from '../../src/sim/journey.ts'
import {LETTERS,TREASURES,ITEMS} from '../../src/sim/data.ts'
import {packRecord} from '../../src/archive.ts'
import {Director} from '../../src/render/director.ts'
import {Game} from '../../src/sim/index.ts'
import {ISLANDS} from '../../src/level.ts'
import {steering} from './steering.mjs'
const route=(process.argv[2]||'342').split('').map(Number)
if(route.slice().sort().join('')!=='234')throw Error('Expected a permutation of 234')
const ms=+(process.argv[3]||250)
if(!Number.isInteger(ms)||ms<16||ms>250)throw Error('Expected a step of 16–250 milliseconds')
const g=new class extends Game{save(){return false}}()
const d=new Director()
const bot=steering({defend:true,route})
// An optional previously cleared browser run supplies the starting record
// for a separate test of travel after the ending. Import via the real menu.
let excursion,rematch
if(process.argv[4]){
  const prior=JSON.parse(readFileSync(process.argv[4],'utf-8'))
  if(!prior.passed||prior.route.join('')!==route.join(''))throw Error('Expected verified run for the same route')
  const challenge=process.argv[5]==='rematch'
  const snapshot=JSON.stringify(challenge?prior.restored:prior.saved)
  const journey=Journey.parse(snapshot)
  if(!journey?.cleared||journey.chests!==(challenge?63:0)||!templates[prior.preset])throw Error('Unexpected cleared save')
  const file=packRecord({journey,look:templates[prior.preset]})
  Object.defineProperty(globalThis,'localStorage',{value:{getItem:k=>k===SAVE_KEY?snapshot:null},configurable:true})
  if(!g.load())throw Error('Could not restore the record')
  if(challenge){
    rematch={file,preset:prior.preset}
    g.retry()
  }else excursion={file,preset:prior.preset,letters:LETTERS,treasure:TREASURES.map(x=>ITEMS[x.item].name),order:[]}
}else g.restart()
d.resize(16/9)
d.reset(g.player.pos,g.player.yaw,!excursion&&!rematch)
const tape=[],marks=[]
let previous=new Set()
const counts={}
while((g.state==='playing'||g.state==='victory')&&g.elapsed<1100&&tape.length<24000){
  // Match the first frame cap in tests/browser/tape.js. Subsequent
  // samples can run at a finer temporal resolution.
  const dt=tape.length?ms/1000:.25,step=Math.min(.15,dt)
  const found=g.journey.chests
  const controls=bot(g,d)
  const pressed=new Set()
  const up=[],down=[]
  for(const k of previous)if(!controls.held.has(k)||controls.pressed.has(k))up.push(k)
  for(const k of controls.held)if(!previous.has(k)||controls.pressed.has(k)){pressed.add(k);down.push(k)}
  const {dx,dy}=controls
  previous=controls.held
  if(dx||dy)d.drag(dx,dy,'field',1)
  const p=g.player
  const locked=g.lock&&g.objective.marker!=='별인'?g.lock:null
  const yaw=locked?Math.atan2(locked.pos.x-p.pos.x,locked.pos.z-p.pos.z):d.yaw
  g.tick(dt,{yaw,pitch:d.pitch,pressed,held:controls.held})
  d.open('game')
  d.frame(step)
  for(const e of g.events){
    counts[e.type]=(counts[e.type]||0)+1
    if(e.type==='respawn')d.reset(p.pos,p.yaw)
    d.event(e.type,e.variant)
  }
  d.play(step,g,true)
  tape.push([up,down,dx,dy])
  const n=tape.length
  if(excursion&&found!==g.journey.chests)excursion.order.push({n,island:Math.log2(g.journey.chests^found),mask:g.journey.chests})
  if(n%10===0||n<7||found!==g.journey.chests||g.events.some(e=>['level','boss','resonance','story','ring','checkpoint','victory'].includes(e.type)))
    marks.push({n,hp:Math.ceil(p.hp)+' / '+p.maxHp,level:'Lv. '+p.level,zone:ISLANDS[g.arena]?.name||'운해의 하늘길',quest:g.objective.marker})
  if(excursion&&g.journey.chests===63)break
}
console.error(route,g.state,tape.length,g.elapsed,g.stones,g.journey.defeated.size)
if(excursion){
  if(excursion.order.length!==6||g.journey.chests!==63)throw Error('Missing treasure. '+JSON.stringify(excursion.order))
  console.error('Postgame:',excursion.order)
}else if(g.state!=='ending')throw Error('Route not stable at this sampling interval')
console.log(JSON.stringify({route,ms,tape,marks,counts,excursion,rematch}))
