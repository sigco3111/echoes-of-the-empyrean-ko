import * as T from 'three'
import type {LightPreset} from './light'
import {dais} from './dais'

/**
 * A celestial instrument behind the dressing dais. The astrolabe has its
 * own depth, rather than being drawn as part of the menu. A faint rotating
 * pair of constellations remains visible when the UI is hidden.
 */
export class Observatory {
  readonly root=new T.Group()
  private rings=new T.Group()
  private inner=new T.Group()
  private gems=new T.Group()
  private clock={value:0}
  private hue={value:0}
  private offset={value:0}
  private aspect={value:1}
  private haze:T.ShaderMaterial
  private particles:T.Points
  constructor(){
    this.root.name='별옷의 방'
    this.root.add(this.rings,this.inner,this.gems)
    this.haze=new T.ShaderMaterial({
      depthWrite:false,depthTest:false,
      uniforms:{time:this.clock,variation:this.hue,aspect:this.aspect,offsetX:this.offset},
      vertexShader:`
        varying vec2 vUv;
        void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}
      `,
      fragmentShader:`
        uniform float time,variation,aspect,offsetX;
        varying vec2 vUv;
        float hash(vec2 p){
          vec3 a=fract(vec3(p.xyx)*vec3(.1487,.2434,.5191));
          a+=dot(a,a.yzx+33.33);
          return fract((a.x+a.y)*a.z);
        }
        float noise(vec2 p){
          vec2 f=fract(p);vec2 i=floor(p);
          f=f*f*(3.-2.*f);
          return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
        }
        float star(vec2 p,float s){
          vec2 c=p*s;
          vec2 i=floor(c);
          float f=hash(i+65.);
          float d=length(fract(c)-vec2(hash(i*1.05),hash(i+1.92))*.8-.1);
          return smoothstep(.969,1.,f)*(1.-smoothstep(0.,.067,d))*(.62+.38*sin(40.*f+1.25*time));
        }
        void main(){
          vec2 p=(vUv-.5-vec2(offsetX,0.))*vec2(aspect,1.);
          float d=length(p-vec2(.01,.02));
          vec2 q=p*vec2(3.,1.8)+vec2(.026*time,-.019*time);
          float w=noise(q)+.50*noise(q*2.05+4.)+.25*noise(q*4.19)+.12*noise(q*9.1)+.06*noise(q*19.7);
          float beam=max(0.,sin((p.x+.275*p.y)*21.+.22*time));
          float dust=star(p,14.)+.46*star(p,27.)+.22*star(p,46.);
          float ray=exp(-2.92*d);
          float ground=.30*exp(-30.*abs(.08-vUv.y));
          float colour=ray*(.89+.25*w+.08*beam)+ground;
          vec3 top=vec3(.0025,.0075,.019);
          vec3 well=vec3(.062,.245,.358);
          if(variation>.5){top=vec3(.035,.014,.028);well=vec3(.428,.195,.071);}
          if(variation>1.5){top=vec3(.0022,.0023,.016);well=vec3(.065,.076,.302);}
          vec3 c=mix(top,well,colour)*(.506+.34*w);
          c+=vec3(.90,.8,.52)*dust*(.48+.49*ray);
          c+=.012*well*pow(max(0.,w),6.);
          c*=1.-.46*smoothstep(.5,1.3,d);
          gl_FragColor=vec4(c,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `
    })
    const plate=new T.Mesh(new T.PlaneGeometry(2,2),this.haze)
    plate.frustumCulled=false
    plate.renderOrder=-1000
    this.root.add(plate)
    const plinth=dais(this.hue)
    const dial=astrolabe(true)
    dial.scale.setScalar(1.31)
    dial.rotation.x=-Math.PI/2
    this.root.add(plinth,dial)
    this.rings.add(astrolabe())
    this.inner.add(astrolabe(false,true))
    this.gems.add(hangingCrystals())
    this.particles=motes()
    this.root.add(this.particles)
  }
  update(time:number,camera:T.PerspectiveCamera,lighting:LightPreset,focus:number,offsetX:number){
    this.clock.value=time
    this.hue.value=lighting==='moon'?2:lighting==='sunset'?1:0
    this.aspect.value=camera.aspect
    this.offset.value=offsetX
    const extent=.54+.165*(focus-.8)
    for(const g of [this.inner,this.rings,this.gems]){
      g.position.set(0,1.56,-1.38)
      g.scale.setScalar(extent)
    }
    this.rings.rotation.z=time*.018
    this.inner.rotation.z=-time*.035
    this.gems.position.y+=Math.sin(time*.56)*.055
    this.particles.rotation.y=-time*.02
    this.particles.position.y=Math.sin(time*.34)*.064
  }
  dispose(){
    this.root.traverse(o=>{
      // The jewel instances have a matrix buffer outside the geometry.
      if(o instanceof T.InstancedMesh)o.dispose()
      if(o instanceof T.Mesh||o instanceof T.LineSegments||o instanceof T.Points){
        o.geometry.dispose();o.material.dispose()
      }
    })
    this.root.removeFromParent()
  }
}

function astrolabe(floor=false,inner=false){
  const positions:number[]=[],colors:number[]=[]
  const pt=(i:number,r:number)=>new T.Vector3(Math.cos(i)*r,Math.sin(i)*r,0)
  const line=(a:T.Vector3,b:T.Vector3,w:number)=>{
    positions.push(a.x,a.y,0,b.x,b.y,0)
    for(let n=0;n<2;n++)colors.push(.97*w,.71*w,.34*w)
  }
  const arc=(r:number,alpha:number,b=0,e=Math.PI*2)=>{
    const N=Math.ceil(60*(e-b))
    for(let i=0;i<N;i++)line(pt(b+(e-b)*i/N,r),pt(b+(e-b)*(i+1)/N,r),alpha)
  }
  if(inner){
    for(let i=0;i<8;i++){
      const t=i*Math.PI/4
      arc(.841,.46,t+.07,t+.714)
      arc(.852,.25,t+.156,t+.628)
      line(pt(t,.764),pt(t-.092,.843),.45)
      line(pt(t,.764),pt(t+.092,.843),.45)
      line(pt(t,.764),pt(t,.912),.84)
    }
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6,b=(i+4)*Math.PI/6
      line(pt(a,.817),pt(b,.817),.072)
    }
  }else{
    for(const [r,k] of [[.93,.228],[.94,.35],[.981,.58],[.985,.414],[1,.75],[1.037,.124],[1.32,.16]])arc(r,k)
    for(let i=0;i<240;i++){
      const t=i*Math.PI/120,a=pt(t,.99),b=pt(t,i%10?i%2?.983:.969:.945)
      line(a,b,i%10?.36:.8)
      if(i%20===0){
        for(const k of [-1,1]){
          line(pt(t,1.14),pt(t+.022*k,1.028),.8)
          line(pt(t+.022*k,1.028),pt(t,.977),.8)
          line(pt(t,.919),pt(t+k*.129,.983),.35)
        }
      }
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  return new T.LineSegments(g,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:floor?.43:.36,depthWrite:false,blending:T.AdditiveBlending}))
}
function hangingCrystals(){
  const g=new T.OctahedronGeometry(.018)
  const mat=new T.MeshStandardMaterial({color:0x43c6ee,metalness:.63,roughness:.22,emissive:0x288cc1,emissiveIntensity:.43})
  const jewels=new T.InstancedMesh(g,mat,22)
  for(let i=0;i<22;i++){
    const a=1+i%11*.105
    jewels.setMatrixAt(i,new T.Matrix4().makeScale(.42,1+i%5*.44,.48).setPosition((i<11?1:-1)*a,Math.sin(i*37.2)*1.44,-.38))
  }
  return jewels
}
export function motes(count=280){
  const g=new T.BufferGeometry()
  let seed=84673
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const pos=[],intensities=[]
  for(let i=0;i<count;i++){
    const a=rand()*Math.PI*2,d=.62+rand()*2.97
    pos.push(Math.sin(a)*d,rand()*3.7-.33,Math.cos(a)*d)
    intensities.push(rand(),rand())
  }
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('light',new T.Float32BufferAttribute(intensities,2))
  const mat=new T.ShaderMaterial({
    blending:T.AdditiveBlending,transparent:true,depthWrite:false,
    vertexShader:`
      attribute vec2 light;varying vec2 f;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp((2.+light.x*7.)/max(.1,-p.z),1.,19.);
        f=vec2(light.y,smoothstep(.18,.9,-p.z));
      }
    `,
    fragmentShader:`
      varying vec2 f;
      void main(){
        vec2 q=gl_PointCoord-.5;
        float glow=exp(-dot(q,q)*18.);
        gl_FragColor=vec4(mix(vec3(.8,.98,1.),vec3(2.,1.25,.45),f.x),glow*f.y*.72);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  return new T.Points(g,mat)
}

export class Contact{
  readonly mesh:T.Mesh<T.PlaneGeometry,T.MeshBasicMaterial>
  constructor(){
    const c=document.createElement('canvas')
    c.width=c.height=192
    const g=c.getContext('2d')!
    const grad=g.createRadialGradient(96,96,0,96,96,95)
    for(const [a,v] of [[0,.84],[.15,.64],[.35,.28],[.59,.11],[1,0]])grad.addColorStop(a,'rgba(5,12,38,'+v+')')
    g.fillStyle=grad
    g.fillRect(0,0,192,192)
    const texture=new T.CanvasTexture(c)
    texture.colorSpace=T.SRGBColorSpace
    this.mesh=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}))
    this.mesh.rotation.x=-Math.PI/2
    this.mesh.renderOrder=-8
  }
  move(p:T.Vector3,h:number){
    this.mesh.visible=isFinite(h)&&p.y-h<15
    if(!this.mesh.visible)return
    const lift=Math.max(0,p.y-h)
    const size=1.78+.13*lift
    this.mesh.position.set(p.x,h+.019,p.z)
    this.mesh.scale.set(size,size*.72,1)
    this.mesh.material.opacity=.89/(1+.44*lift)
  }
  dispose(){
    this.mesh.material.map?.dispose()
    this.mesh.geometry.dispose()
    this.mesh.material.dispose()
    this.mesh.removeFromParent()
  }
}
