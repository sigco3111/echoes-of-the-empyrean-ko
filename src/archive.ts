import type {Look} from './hero/types'
import {parseLook,LOOK_KEY} from './profile'
import {Journey,SAVE_KEY} from './sim/journey'

export interface RecordFile {journey:Journey; look:Look}
const format='echoes.empyrean.record.v1'
export const byteLimit=16384

/** A portable save contains only progress and the eight appearance controls.
 * Window, audio and graphics preferences remain local to this installation. */
export function packRecord(entry:RecordFile,potions=entry.journey.potions){
  return JSON.stringify({format,journey:entry.journey.snapshot(potions),look:entry.look},null,2)
}
export function parseRecord(input:string):RecordFile|null{
  try{
    if(input.length>byteLimit)return null
    const doc=JSON.parse(input)
    if(!doc||doc.format!==format||!doc.journey)return null
    const journey=Journey.parse(JSON.stringify(doc.journey)),look=parseLook(doc.look)
    if(!journey||!look)return null
    // A foreign item or a duplicate defeat ID signals a damaged transfer.
    for(const key of ['blade','charm'] as const)if(doc.journey.equipped?.[key]!==journey.equipped[key])return null
    if(journey.defeated.size!==doc.journey.defeated.length)return null
    return {journey,look}
  }catch{return null}
}
export function writeRecord(entry:RecordFile){
  // If the second key cannot be written, restore the exact prior appearance.
  // The progress key is committed last and is never removed on failure.
  let old:string|null=null
  let changed=false
  try{
    old=localStorage.getItem(LOOK_KEY)
    localStorage.setItem(LOOK_KEY,JSON.stringify(entry.look))
    changed=true
    localStorage.setItem(SAVE_KEY,JSON.stringify(entry.journey.snapshot()))
    return true
  }catch{
    if(changed)try{
      if(old===null)localStorage.removeItem(LOOK_KEY)
      else localStorage.setItem(LOOK_KEY,old)
    }catch{}
    return false
  }
}
export function downloadRecord(entry:RecordFile,potions?:number){
  const contents=packRecord(entry,potions)
  const url=URL.createObjectURL(new Blob([contents],{type:'application/json'}))
  const link=document.createElement('a')
  link.download='천궁의 잔향_여행 기록_'+new Date().toISOString().replace(/[:.]/g,'-').slice(0,19)+'.json'
  link.href=url
  link.click()
  window.setTimeout(()=>URL.revokeObjectURL(url),30000)
}
