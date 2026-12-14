import {makePilot} from './pilot.mjs'
const bound=(n,m)=>Math.min(m,Math.max(-m,n))
const turn=a=>Math.atan2(Math.sin(a),Math.cos(a))
// Goal-dependent mouse motion. Use the same pointer scale and angular
// bounds as the controller, and wait for the subject when turning around.
export function steering(options={}) {
  const pilot=makePilot(options)
  return (g,d)=>{
    const a=pilot(g)
    const p=g.player
    let v=a.yaw
    if (g.journey.rings>=10&&!g.journey.won(3)&&!(g.journey.stones&8)&&g.objective.marker==='벽류의 정원'&&g.arena===-1) {
      const next=g.objective.target
      if(next&&Math.hypot(next.x-p.pos.x,next.z-p.pos.z)<17&&p.flying){
        v=Math.atan2(next.x-p.pos.x,next.z-p.pos.z)
        a.held.clear()
        a.pressed.clear()
        if (Math.hypot(next.x-p.pos.x,next.z-p.pos.z)>3.8)a.held.add('KeyW')
        if (p.pos.y>-1)a.held.add('KeyX')
        else a.held.add('KeyF')
      }
    }
    const delta=turn(v-d.pose.yaw)
    const pitch=p.flying?-.21:-.143
    if(!g.combat&&Math.abs(turn(v-d.yaw))>.9)a.held.delete('KeyW')
    const dx=g.lock?0:Math.round(-bound(delta,.875)/.0033)
    const dy=g.lock?0:Math.round(bound(d.pose.pitch-pitch,.37)/.00255)
    return {held:a.held,pressed:a.pressed,dx,dy}
  }
}
