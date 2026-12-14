import * as T from 'three'
import {Body} from './body'
import {prepareDress} from './bodyMesh'
import {Head,loadSkin as loadPortrait} from './head'
import {blendThroat} from './portraitMaterials'
import {Hair} from './hair'
import {initialLook,type Motion,type Look} from './types'
export {initialLook}
export async function loadSkin(){
  await Promise.all([prepareDress(),loadPortrait()])
}
export type {Motion,Look}

export const baseMotion:Motion={viewer:true,airborne:false,pose:0,speed:0,vy:0,phase:0,action:'idle',combat:false,tier:0,blade:undefined,lookX:0,lookY:0,turn:0,moveAngle:0}
export class Lucia {
  readonly body:Body
  readonly root:T.Group
  readonly head:Head
  readonly hair:Hair
  constructor(look:Look){
    this.body=new Body(look)
    this.root=this.body.root
    this.root.name='성기사 리시아'
    this.head=new Head(this.body.head,look)
    blendThroat(this.body.head,this.head.shapes[0].material as T.MeshPhysicalMaterial,this.body.throat)
    this.hair=new Hair(this.body.head,this.body.shoulders,look)
  }
  private close=true
  setDetail(close:boolean){
    if(close===this.close)return
    this.close=close
    this.head.setDetail(close)
    for(const part of [this.hair,this.body] as {setDetail?:(close:boolean)=>void}[])part.setDetail?.(close)
  }
  setLook(l:Look){this.body.setLook(l);this.head.setLook(l);this.hair.setLook(l)}
  update(dt:number,time:number,m:Motion){
    this.body.update(dt,time,m)
    this.head.update(dt,time,m)
    this.hair.update(dt,time,m)
  }
  dispose(){
    this.hair.dispose()
    this.head.dispose()
    this.body.dispose()
  }
}
