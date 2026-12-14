import {Game} from '../../src/sim/index.ts'
import {Director} from '../../src/render/director.ts'
import {steering} from './steering.mjs'
import {strict as assert} from 'node:assert'
const storage=new Map<string,string>()
Object.assign(globalThis,{localStorage:{getItem:(k:string)=>storage.get(k),setItem:(k:string,v:string)=>storage.set(k,v)}})
for(const route of [[4,2,3],[3,4,2],[3,2,4],[2,4,3]]){
 for(const rate of [0,4,7,23,60]){
   let g=new Game(), d=new Director(), bot=steering({route,defend:true})
   g.restart()
   d.reset(g.player.pos,g.player.yaw,true)
   let rounds=0, previous=new Set<string>(), random=1205, stamp=0, rings=0,slips=0,loaded=false
   while(g.elapsed<1300 && g.state!=='ending'){
     const dt=rate?1/rate:.025+((random=Math.imul(random,1664525)+1013904223>>>0)>>>0)/4294967296*.225
     const s=bot(g,d)
     const pressed=new Set<string>()
     for(const k of s.held)if(!previous.has(k)||s.pressed.has(k))pressed.add(k)
     previous=s.held
     if(s.dx||s.dy)d.drag(s.dx,s.dy,'field',1)
     const p=g.player
     const locked=g.lock&&g.objective.marker!=='별인'?g.lock:null
     const heading=locked?Math.atan2(locked.pos.x-p.pos.x,locked.pos.z-p.pos.z):d.yaw
     g.tick(dt,{yaw:heading,pitch:d.pitch,pressed,held:s.held})
     for(const e of g.events){d.event(e.type,e.variant);if(e.type==='ring')rings++;if(e.type==='respawn'){slips++;d.reset(g.player.pos,g.player.yaw)}}
     d.open('game')
     d.frame(Math.min(dt,.15))
     d.play(Math.min(dt,.15),g,true)
     if(g.stones===1&&!loaded){
       loaded=true
       const look=g.player.equipped
       const j=g.journey.stones
       assert(g.save())
       g=new Game();assert(g.load());assert.equal(j,g.journey.stones);assert.deepEqual(look,g.player.equipped)
       d=new Director();d.reset(g.player.pos,g.player.yaw)
       bot=steering({route,defend:true});previous.clear()
     }
     if(g.state==='dead'){g.retry();bot=steering({route,defend:true});previous.clear();rounds++}
     if(process.env.TRACE&&stamp+8<g.elapsed){
       stamp=g.elapsed;console.log(Math.round(g.elapsed),g.objective.marker,...p.pos.toArray().map(Math.round),s.dx,[...s.held])
     }
   }
   console.log(JSON.stringify({route,rate,seconds:Math.round(g.elapsed),state:g.state,rings,slips,retries:rounds,quest:g.objective.marker,loaded}))
   if(g.state!=='ending'||rings!==17||!loaded)process.exitCode=1
 }
}
