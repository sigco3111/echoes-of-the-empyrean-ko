import * as T from 'three'
import {Clay,Frame,v,lathe,random,turn,plus,offset,shade} from '../world/sculpt'
import type {V} from '../world/sculpt'

/**
 * The proscenium is actual geometry, small enough for the very first frame.
 * Two layers of the capital are carved into one batch. A brass instrument
 * turns in the gap between the camera and the distant domes.
 */
function city(){
  const build=new Clay()
  const rng=random(116)
  function spire(p:V,h:number,r:number,tall:boolean){
    const stone=shade(0xcee3f0,rng(.7,1.22))
    const roof=rng()>.4?0x3475a3:0x4f7b9e
    lathe(build,p,[[0,r*1.21,.4],[h*.22,r,.66],[h*.36,r*.87,.87],[h*.43,r],[h*.475,r*.72,.62],[h*.62,r*.67],[h*.66,r*1.03]],stone,8)
    lathe(build,p,[[h*.64,r*1.03],[h*.66,r*1.1]],0xffdc97,8)
    if(tall)lathe(build,p,[[h*.66,r*1.07],[h*.72,r*.594],[h*.91,r*.081]],roof,8,0,turn,true)
    else lathe(build,p,[[h*.66,r],[h*.73,r*.94],[h*.77,r*.73],[h*.81,r*.34],[h*.85,r*.1]],roof,10)
    lathe(build,p,[[h*(tall?.882:.828),r*.159],[h*.926,r*.062],[h,0]],0xffdd9e,6)
  }
  function terrace(x:number,y:number,z:number,size:number,high:number){
    const p=v(x,y,z)
    lathe(build,p,[[-size*1.91,0,.3],[-size*.79,size*.63,.8],[-size*.16,size,.63],[0,size,1],[0,0]],0x7e9ac2,12)
    lathe(build,p,[[-.48,size*1.06],[-.35,size*1.09],[.05,size*1.01]],0xd0d8ed,12)
    for(let i=0;i<17;i++){
      const q=offset(p,i*turn/17,rng(.48,1)*size)
      spire(q,rng(.23,.68)*high,rng(.08,.15)*size,i%5!==0)
    }
    for(let i=0;i<5;i++)spire(offset(p,i*turn/5,size*.4),rng(.51,.86)*high,size*.128,true)
    spire(plus(p,0,.1),high,size*.28,false)
  }
  terrace(-52,-15,-87,15,34)
  terrace(-28,-10,-74,9,21)
  terrace(-11,-9,-69,6.5,13)
  terrace(6.5,-10.4,-71,8,20.4)
  terrace(17,-8,-62,6,12)
  terrace(32,-23,-95,14,22)
  spire(v(-10.3,-8.6,-32.9),15,.95,true)
  spire(v(-12.2,-8.6,-33.1),21,1.2,true)
  const shape=build.build()
  const n=shape.attributes.normal,c=shape.attributes.color,p=shape.attributes.position
  for(let i=0;i<c.count;i++){
    const dot=n.getX(i)*.64+n.getY(i)*.738-n.getZ(i)*.19
    const lit=Math.max(0,dot)
    const k=.46+lit*.81
    const fog=T.MathUtils.clamp((-p.getZ(i)-34)*.004+(-p.getY(i)+7)*.014,0,.64)
    const f=k*(1-fog)
    c.setXYZ(i,c.getX(i)*f+fog*.55,c.getY(i)*f*1.05+fog*.72,c.getZ(i)*f*1.17+fog*.924)
  }
  return shape
}
function sphere(){
  const g=new Clay(),f=new Frame(v(),v(1,0,0),v(0,0,1),v(0,-1))
  const ivory=shade(0xfff0cb,1.12)
  const gold=shade(0xffcd76,1.24)
  for(let i=0;i<4;i++){
    const a=turn*(i+.024)/4
    lathe(g,f,[[-.03,6.576],[.09,6.553],[.28,6.622],[.35,6.86],[.15,6.928],[0,6.79]],ivory,32,a,turn*.238)
    lathe(g,f,[[.32,6.85],[.38,6.91],[.30,6.99]],gold,36,a,turn*.238)
    lathe(g,f,[[.18,6.24],[.16,6.13],[.22,6.147],[.28,6.26]],0xc5ebee,30,a,turn*.217)
    for(let j=0;j<3;j++){
      const k=i*turn/4+j*turn/12
      const a=new Frame(v(),v(Math.cos(k),Math.sin(k),0),v(-Math.sin(k),Math.cos(k),0),v(0,0,1))
      lathe(g,a,[[5.866,0],[6.75,j?.16:.363],[j?7.2:8.1,0]],gold,6)
      if(!j)lathe(g,a,[[6,0],[6.78,.323],[7.8,0]],0x6bdadc,5)
    }
  }
  return g.build()
}
function petals(){
  const rng=random(92411)
  const particles=new T.BufferGeometry()
  const pos=[],extra=[]
  for(let i=0;i<168;i++){
    pos.push(rng(-1.9,1.35),rng(-1.23,1.34),rng(-1.96,.44))
    extra.push(rng(0,turn),rng(0,1))
  }
  particles.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  particles.setAttribute('seed',new T.Float32BufferAttribute(extra,2))
  const mat=new T.ShaderMaterial({
    uniforms:{time:{value:0},size:{value:1}},
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      attribute vec2 seed;
      uniform float time,size;
      varying vec3 drift;
      void main(){
        vec3 p=position;
        p.y=mod(p.y+(.036+seed.y*.11)*time+1.3,2.54)-1.27;
        p.x+=.17*sin(seed.x+time*.29);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(size*(.8+1.07*seed.y)/max(.1,-eye.z),1.,31.);
        drift=vec3(seed,.63+.37*sin(seed.x+time*1.77));
      }`,
    fragmentShader:`
      varying vec3 drift;
      void main(){
        vec2 p=gl_PointCoord-.5;
        vec3 gold=vec3(1.6,1.16,.58);
        float r=dot(p,p);
        float light=.28*exp(-14.*r)+.87*exp(-89.*r);
        gl_FragColor=vec4(mix(vec3(.73,.88,1.),gold,drift.y),drift.z*light*.872);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const dust=new T.Points(particles,mat)
  dust.frustumCulled=false
  return dust
}
export class Vista{
  readonly root=new T.Group()
  private readonly mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
  private readonly city=new T.Mesh(city(),this.mat)
  private readonly dial=new T.Mesh(sphere(),this.mat)
  private readonly petals=petals()
  constructor(){
    this.root.add(this.city,this.dial,this.petals)
    this.root.name='원도의 고리'
    this.dial.position.set(-4.53,3.84,-32)
    this.petals.position.set(-.17,1.55,0)
  }
  update(p:V,time:number,h:number){
    this.root.position.copy(p)
    this.dial.rotation.z=-.2+time*.013
    this.petals.material.uniforms.time.value=time
    this.petals.material.uniforms.size.value=10.2*h/810
  }
  dispose(){
    this.city.geometry.dispose()
    this.dial.geometry.dispose()
    this.mat.dispose()
    this.petals.geometry.dispose()
    this.petals.material.dispose()
    this.root.removeFromParent()
  }
}
