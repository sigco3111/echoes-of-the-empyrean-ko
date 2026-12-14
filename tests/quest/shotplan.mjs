import {steering} from './steering.mjs'

// Repeat real input and camera paths, keeping the clock deterministic.
// No changes to player state, loot, foe placement or damage.
export function replay(g,d,options={}){
  const dt=options.dt||1/20
  const bot=steering({defend:true,route:options.route||[2,3,4]})
  let previous=new Set(),frame=0
  const driver=options.framing||d
  function advance(){
    const s=bot(g,driver)
    const pressed=new Set()
    for(const key of s.held)if(!previous.has(key)||s.pressed.has(key))pressed.add(key)
    previous=s.held
    if(s.dx||s.dy)d.drag(s.dx,s.dy,'field',1)
    if(driver!==d&&(s.dx||s.dy))driver.drag(s.dx,s.dy,'field',1)
    const p=g.player
    const locked=g.lock&&g.objective.marker!=='별인'?g.lock:null
    const yaw=locked?Math.atan2(locked.pos.x-p.pos.x,locked.pos.z-p.pos.z):driver.yaw
    g.tick(dt,{yaw,pitch:driver.pitch,pressed,held:s.held})
    if(driver!==d)skip(driver)
    frame++
  }
  function skip(director=d){
    const view=director
    view.open('game')
    view.frame(Math.min(.15,dt))
    for(const e of g.events){
      if (e.type==='respawn')view.reset(g.player.pos,g.player.yaw)
      view.event(e.type,e.variant)
    }
    view.play(Math.min(.15,dt),g,true)
  }
  const round=t=>Number(t.toFixed(3))
  const mark=()=>{
    const p=g.player,b=g.boss,e=g.lock||b
    const v=p.pos.clone()
    const y=(o,h=0)=>round(.5-.5*v.copy(o.pos).setY(o.pos.y+h).project(d.camera).y)
    const x=(o,h=0)=>round(.5+.5*v.copy(o.pos).setY(o.pos.y+h).project(d.camera).x)
    const combat=e&&e.hp>0
    const threat=g.telegraphs[0]
    const current={n:frame,t:round(g.elapsed),area:g.arena,action:p.action,phase:round(p.phase),pos:p.pos.toArray().map(round),hp:Math.round(p.hp),quest:g.objective.marker,rings:g.journey.rings,events:g.events.map(e=>e.type),yaw:round(d.yaw),pitch:round(d.pitch),radius:round(d.shot.focus),lock:g.lock?.kind||'',fov:round(d.camera.fov),feet:y(p),eyes:y(p,1.62),sep:combat?round(x(e,e.height)-x(p,1.55)):null,threat:threat?.attack,warning:threat?round(threat.progress):0}
    if(combat)Object.assign(current,{height:y(e,e.height),crown:y(e,b?8.47:e.height*1.38),head:y(e,b?6.865:e.height*1.1),foe:e.state,variant:e.attack,step:round(e.phase),dist:round(e.pos.distanceTo(p.pos)),flash:round(e.flash),stage:e.stage})
    return current
  }
  return {advance,skip,mark,get n(){return frame},dt}
}
