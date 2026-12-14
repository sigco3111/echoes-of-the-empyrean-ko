// Stateless input builder except for the prior keyboard state and progress clocks.
// It acts on the same controls a player has. No direct position, status, or quest writes.
export function makePilot(options={}) {
  let previous = new Set(), yaw=Math.PI, lastSample=0, priorX=0, priorZ=11, avoidUntil=0
  let lastWave=-1, fightTime=0, lastCast=0
  const itinerary=options.route || []
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
  const heading=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z)
  const sample=(g)=>{
    const held=new Set(), pressed=new Set(), p=g.player, t=g.elapsed, pos=p.pos, j=g.journey
    const tap=(key)=>{held.add(key);pressed.add(key)}
    const plan=()=>{
      if (g.state!=='playing' || !p.hp) return
      let next = g.objective.target
      if (g.combat && g.objective.marker!=='별인') {
        const attacker=g.lock || g.nearest(Infinity,p.yaw)
        const near=distance(attacker.pos,pos)-attacker.radius
        if(g.waveStart!==lastWave){lastWave=g.waveStart;fightTime=t}
        yaw=heading(pos,attacker.pos)
        if (!g.lock) tap('Tab')
        if (options.novice && t - fightTime < 1.8) return
        if(p.hp<p.maxHp*.4 && !p.potionCooldown && p.potions) tap('KeyG')
        if (p.flying) {tap('KeyF');return}
        const actionFree=['idle','walk','run','sprint','jump','land','glide','guard'].includes(p.action) || p.phase>.8
        const danger=g.telegraphs.find(m=>m.progress>.84 && m.progress <.98)
        if (danger && options.defend && p.stamina>18 && p.action!=='dodge') {
          if (danger.attack==='wave') {tap('Space');return}
          tap('ShiftLeft')
          held.add('KeyD')
          return
        }
        if (options.novice && (t-lastCast<.8 || Math.cos((t-fightTime)*.87)<-.4)) {
          if(near>2.3) held.add('KeyW')
          return
        }
        if (actionFree && !options.normalOnly && !g.hitstop && t-lastCast>.4) {
          if (!p.cooldown.e && p.mp>=24 && p.hp<p.maxHp*.76 && near<5) {tap('KeyE');lastCast=t;return}
          if (!p.cooldown.r && p.mp>=36 && near<=17 && attacker.hp>p.attack*4 && attacker.phase>.34) {tap('KeyR');lastCast=t;return}
          if (!p.cooldown.q && p.mp>=12 && near<=11) {tap('KeyQ');lastCast=t;return}
        }
        if(near>3.9) held.add('KeyW')
        else if (attacker.state!=='spawn' || attacker.phase>.3) held.add('Mouse0')
        if (near>3.9 && !p.grounded) held.add('Space')
        return
      }
      if (!g.wings) {
        if (g.arena===1 && pos.z < -32) return
        yaw=Math.PI
        held.add('KeyW')
        if (pos.z < -10.6 && pos.z>-16) held.add('Space')
        return
      }
      if (g.stones<3 && itinerary.length && !(j.rings>0 && g.objective.marker==='바람의 고리')) {
        const i=itinerary.find(i=>!(j.stones&(1<<i)))
        if (i!==undefined && g.arena!==i) {
          next=({2:{x:-56,y:9,z:-67},3:{x:47,y:2.6,z:-71},4:{x:-29,y:19,z:-119}})[i]
        }
      }
      if (!next) return
      const dist=distance(pos,next)
      const ring = next===g.activeRing || next.y===2.6
      const sky=ring || (dist>22 && g.objective.marker!=='별인') || (p.flying && dist>6.2)
      if(t-lastSample>.7) {
        if (previous.has('KeyW') && Math.hypot(pos.x-priorX,pos.z-priorZ)<1.3) avoidUntil=t+1.1
        priorX=pos.x;priorZ=pos.z;lastSample=t
      }
      yaw=heading(pos,next)
      if (t < avoidUntil && dist>2) {
        if (p.flying) held.add('Space')
        else yaw+=1.14
      }
      if (sky) {
        if (!p.flying && p.stamina > 8) tap('KeyF')
        if (dist>1.4) held.add('KeyW')
        if (dist<15 && pos.y<next.y-.5) held.add('Space')
        if (dist<12 && pos.y>next.y+3.5) held.add('KeyX')
        return
      }
      if (p.flying) {tap('KeyF');return}
      if (dist>.93) held.add('KeyW')
    }
    plan()
    for (const key of held) if(!previous.has(key)) pressed.add(key)
    previous=held
    return {held,pressed,yaw,pitch:0}
  }
  return sample
}
