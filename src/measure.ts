import './ui/measure.css'
import {Renderer} from './render'
import {Game} from './sim'
import {initialLook} from './hero'
import type {Quality} from './level'
import {replay} from '../tests/quest/shotplan.mjs'

// The measurement entry is separate from main.ts. This arena cannot touch a save.
class Session extends Game {
  override save(){return false}
  override load(){return false}
}
type Scene='field'|'portrait'|'air'|'boss'
type Row={
  scene:Scene; quality:Quality; size:number[]; warmup:number; target:number; count:number
  meanFps:number; medianMs:number; p95Ms:number; sampleMs:number
  durationsMs:number[]; submitMs:number[]; drawCalls:number[]; triangles:number[]
}
const names={field:'여명의 노대',portrait:'별옷의 방',air:'바람의 고리',boss:'마지막 종지기'}
const grades={high:'높음',medium:'중간',low:'낮음'}
const find=<T extends HTMLElement=HTMLElement>(name:string)=>document.querySelector<T>(name)!
const value=(key:string)=>find<HTMLSelectElement>(key).value
const canvas=find<HTMLCanvasElement>('canvas')
const status=find('#status span'),feedback=find('#feedback')
const format=(n:number)=>n.toFixed(2)
const pause=()=>new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()))
const size:[number,number]=[1920,1080]
const results:Row[]=[]
const version='empyrean-1'
const step=1/60
let model:Renderer|undefined
let halted=false,running=false
function stop(){
  halted=true
  status.textContent='측정을 중단하고 있습니다'
}
find('#stop').onclick=stop
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&running)stop()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)stop()})
function guard(){
  if(halted)throw new Error('측정을 중단했습니다. 완료된 장면의 기록은 목록에 남습니다.')
  if(model?.gl.getContext().isContextLost())throw new Error('렌더링이 중단되었습니다. 해상도를 낮추고 페이지를 다시 열어 주세요.')
}
async function fence(gl:WebGL2RenderingContext){
  const id=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
  if(!id)throw new Error('렌더링 완료를 확인하지 못했습니다.')
  gl.flush()
  try{
    for(;;){
      guard()
      const state=gl.clientWaitSync(id,0,0)
      if(state===gl.WAIT_FAILED)throw new Error('렌더링 완료 대기에 실패했습니다.')
      if(state!==gl.TIMEOUT_EXPIRED)return
      await pause()
    }
  }finally{gl.deleteSync(id)}
}
async function measure(renderer:Renderer,scene:Scene,quality:Quality,target:number){
  const game=new Session(),view=renderer.director,gl=renderer.gl.getContext() as WebGL2RenderingContext
  game.restart()
  const prefs={quality,dynamic:false,shake:true}
  const label=names[scene]+'　화질 '+grades[quality]+'　'
  status.textContent=label+'준비 중'
  renderer.configure(prefs)
  renderer.resetEffect()
  view.reset(game.player.pos,game.player.yaw,true)
  const pilot=replay(game,view,{dt:step,route:[2,3,4]})
  const idle={held:new Set<string>(),pressed:new Set<string>(),yaw:Math.PI,pitch:-.113}
  const portrait=scene==='portrait', moving=scene==='boss'||scene==='air'
  const warm=target===12?4:12
  if(portrait){
    Object.assign(view.viewer,{yaw:-.66,pitch:.018,pose:0,light:0,zoom:.947})
    view.open('viewer',true)
  }else if(moving){
    const at=scene==='boss'?16039:7170
    for(let i=0;i<at-warm;i++){
      pilot.advance()
      pilot.skip()
      if(i%1600===1599){guard();await pause()}
    }
    if(scene==='boss'&&!game.boss||scene==='air'&&!game.player.flying){
      throw new Error('지정한 장면까지 진행하지 못했습니다. 다른 장면을 선택해 주세요.')
    }
  }else{
    for(let i=0;i<236-warm;i++){
      game.tick(step,idle)
      pilot.skip()
    }
  }
  function frame(i:number){
    if(moving)pilot.advance()
    else if(!portrait)game.tick(step,idle)
    renderer.render(portrait?'viewer':'game',game,prefs,step,portrait?(i+60)*step:game.elapsed,game.events,true)
  }
  for(let i=-warm;i<0;i++){
    guard()
    await pause()
    frame(i)
  }
  await fence(gl)
  guard()
  if(gl.getError()!==gl.NO_ERROR)throw new Error('WebGL 초기화를 완료하지 못했습니다.')
  const durationsMs:number[]=[],submitMs:number[]=[],drawCalls:number[]=[],triangles:number[]=[]
  status.textContent=label+'측정 중'
  await pause()
  const start=performance.now()
  let last=start
  for(let i=0;i<target;i++){
    guard()
    const t=performance.now()
    frame(i)
    const now=performance.now()
    submitMs.push(now-t)
    drawCalls.push(renderer.gl.info.render.calls)
    triangles.push(renderer.gl.info.render.triangles)
    const end=i===target-1||i>=3&&now-start>30000
    // Only the first and last boundaries wait for submitted work. A fence in
    // every iteration would serialize the browser's CPU and GPU threads.
    if(end)await fence(gl)
    else await pause()
    const finish=performance.now()
    durationsMs.push(finish-last)
    last=finish
    if(end)break
    if(i%15===14)status.textContent=label+'측정 중 '+(i+1)+' / '+target
  }
  guard()
  if(gl.getError()!==gl.NO_ERROR)throw new Error('렌더링 중 오류가 발생해 기록하지 않았습니다.')
  const sampleMs=last-start,count=durationsMs.length
  const sorted=durationsMs.slice().sort((a,b)=>a-b)
  const medianMs=(sorted[Math.floor((count-1)/2)]+sorted[Math.floor(count/2)])/2
  const result:Row={scene,quality,size:renderer.resolution,warmup:warm,target,count,sampleMs,
    meanFps:count*1000/sampleMs,medianMs,p95Ms:sorted[Math.ceil(.95*count)-1],
    durationsMs,submitMs,drawCalls,triangles}
  results.push(result)
  const row=document.createElement('tr')
  const values=[names[scene],result.size.join(' × '),grades[quality],String(count),format(result.meanFps),format(medianMs),format(result.p95Ms)]
  for(const v of values){
    const cell=document.createElement('td')
    cell.textContent=v
    row.append(cell)
  }
  find('tbody').prepend(row)
  find('#results').hidden=false
  const note=renderer.software?'소프트웨어 렌더링을 감지했습니다. GPU 성능은 확인할 수 없습니다.':''
  find('#device').textContent=note+'　'+(renderer.hardware||'WebGL 2')+'　'+(renderer.lensAvailable?'HDR':'표준 색역')
}
find<HTMLFormElement>('form').onsubmit=async e=>{
  e.preventDefault()
  if(running)return
  running=true
  halted=false
  feedback.textContent=''
  document.body.classList.add('measuring')
  find('#stage').hidden=false
  status.textContent='하늘을 그릴 준비를 하고 있습니다'
  try{
    await pause()
    size[0]=Number(value('#width'));size[1]=size[0]*9/16
    if(!model){
      const instance=new Renderer(canvas,(_n,word)=>{status.textContent=word},size)
      await instance.loadCharacter({...initialLook})
      await instance.loadWorld()
      model=instance
    }
    guard()
    const choice=value('#grade')
    const list:Quality[]=choice==='all'?['high','medium','low']:[choice as Quality]
    for(const q of list){
      await measure(model,value('#scene') as Scene,q,Number(value('#count')))
    }
    feedback.textContent='측정이 완료되었습니다.'
  }catch(e){
    feedback.textContent=e instanceof Error?e.message:'WebGL 2를 확인해 주세요.'
  }finally{
    document.body.classList.remove('measuring')
    find('#stage').hidden=true
    running=false
  }
}
find('#clear').onclick=()=>{
  results.length=0
  find('#results').hidden=true
  feedback.textContent=''
  find('tbody').replaceChildren()
}
find('#data').onclick=()=>{
  const data={version,utc:new Date().toISOString(),browser:navigator.userAgent,renderer:model?.hardware,
    software:model?.software,webgl:2,hdr:model?.lensAvailable,dynamic:false,simulationStep:step,
    timing:'rAF, boundary fences, excludes loading and warmup, no audio or HUD',results}
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'})
  const a=document.createElement('a')
  a.href=URL.createObjectURL(blob)
  a.download='Echoes-measurement.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
window.addEventListener('pagehide',e=>{if(!e.persisted)model?.dispose()})
