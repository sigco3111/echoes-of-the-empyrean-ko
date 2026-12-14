import { Vector3 } from 'three'
import { ISLANDS } from '../level'
import { BATTLES, HOOPS, ROAD, SHRINES, sitePoint } from './data'
import { distance } from './geometry'
import { count, has } from './journey'
import type { Game } from './index'
import type { Objective, Pickup } from './types'

const CENTERS = ISLANDS.map((_,i) => sitePoint(i))
const BRIDGE = new Vector3(0,0,-16.4)
const GATE = new Vector3(0,0,-27)
const FLIGHT = 'F 비행 Space 상승 X 하강 F로 날개 접기'
const GUIDE = 'WASD 이동 마우스 시점 Shift 길게 눌러 질주'
const SKY = 'F로 날아오르기 날개를 접고 Space 길게 눌러 활공'
const CHAPTERS = ['새벽의 부름','날개를 되찾다','꽃의 기억','물의 기억','별의 기억','마지막 종지기']

function closest(game:Game, kind:Pickup['kind']) {
  let best:Pickup|undefined, shortest=Infinity
  for (const item of game.pickups) {
    if (item.kind !== kind) continue
    const d = distance(item.pos,game.player.pos)
    if (d < shortest) {best=item; shortest=d}
  }
  return best
}

function battleHint(game:Game) {
  const p = game.player
  if (p.flying) return 'F로 날개를 접고 지상의 수호자에게 접근'
  if (p.gliding) return 'Space를 놓아 지상으로'
  if (p.hp < p.maxHp*.55) {
    if (p.potions > 0 && !p.potionCooldown) return 'G 별이슬 마시기 HP 회복'
    if (!p.cooldown.e && p.mp >= 24) return 'E 달의 물방울 주위를 공격하고 HP 회복'
  }
  if (p.perfect > 0) return '반격 기회 주는 대미지 상승 중'
  if (game.enemies.some(foe=>foe.hp && foe.barrier>0)) return '연격의 마지막과 스킬로 보라 결계를 부수기'
  if (game.boss && game.telegraphs[0]?.attack==='wave') return '충격파를 점프로 넘거나 고리 안쪽으로'
  if (!game.wings && !game.journey.defeated.size) {
    const tutorial = [
      '왼쪽 클릭 길게 눌러 연격 Tab 록온',
      '붉은 예조가 차기 직전 Shift로 회피',
      '오른쪽 클릭 방어 직전에 자세를 잡으면 반격',
      'Q 별건너기　E 달의 물방울　R 천성우'
    ]
    return tutorial[Math.floor((game.time-game.waveStart)/4.8)%tutorial.length]
  }
  if (p.mp < 20) return '일반 공격을 적중하면 MP 회복'
  const tips = [
    'Q 별건너기 E 회복과 충격파 R 천성우',
    '붉은 예조가 차기 직전 Shift로 회피',
    '오른쪽 클릭 방어 직전에 자세를 잡으면 반격',
    'Tab 록온 왼쪽 클릭 길게 눌러 연격'
  ]
  return tips[Math.floor((game.time-game.waveStart)/6)%tips.length]
}

export function guide(game:Game): Objective {
  const p = game.player, j = game.journey
  const i = game.arena
  const plan = (title:string,text:string,hint:string,target:Vector3|null,marker:string) => ({title,text,hint,target,marker})
  if (p.hp <= 0 || game.state !== 'playing') return plan('','','',null,'')
  if (game.cleared) {
    const treasure = closest(game,'treasure')
    return treasure
      ? plan('종의 여운','남겨진 보물 찾기 ' + count(j.chests) + '/6',p.flying ? FLIGHT : 'I 장비 확인 F 비행',treasure.pos,'보물')
      : plan('종의 여운','깨어난 하늘을 자유롭게 누비기',p.flying ? FLIGHT : 'F 비행 공중에서 Space 길게 눌러 활공',null,'')
  }
  const seal = game.seal
  if (seal && seal.charge !== undefined) {
    const boss = !!game.boss
    const n = boss ? Math.round(3-(game.boss?.barrier || 0)*3) : j.stars
    const title = boss ? '종지기의 결계' : '별지도를 따라가기'
    const progress = seal.charge>0 ? '공명 '+Math.floor(seal.charge*10)*10+'％' : ''
    const text = (boss ? '결계 풀기 ' : '별인 밝히기 ') + n + ' / 3'
    const hint = p.flying ? 'F로 날개를 접고 빛나는 별인 위에 착지' :
      progress || (boss ? '빛나는 별인 위에 서서 종지기의 힘을 가라앉히기' : '발밑의 빛이 찰 때까지 별인 위에 서기')
    return plan(title,text,hint,seal.pos,'별인')
  }
  const foe = game.lock || game.nearest(Infinity,p.yaw)
  if (foe) {
    const title = CHAPTERS[i]
    const text = i===5 ? (foe.stage===1 ? '아스트레아 해방하기' : '마지막 봉인 부수기') :
      '수호자 쓰러뜨리기 ' + foe.wave + ' / ' + BATTLES[i].length
    return plan(title,text,battleHint(game),foe.pos,foe.name)
  }
  if (!game.wings) {
    if (i===1) return plan(CHAPTERS[1],'참배길의 수호자 쓰러뜨리기','Tab 록온 왼쪽 클릭 길게 눌러 연격',CENTERS[1],'참배길 중앙')
    if (p.pos.z > 1.4) {
      return plan(CHAPTERS[0],'석교를 건너 백환의 참배길로',GUIDE,BRIDGE,'석교 건너편')
    }
    if (p.pos.z > -14.5) {
      return plan(CHAPTERS[0],'무너진 석교 뛰어넘기','달리며 Space로 점프 길게 눌러 활공',BRIDGE,'건너편')
    }
    return plan(CHAPTERS[1],'백환의 참배길 들어가기','Tab 록온 왼쪽 클릭 길게 눌러 연격',GATE,'백환의 참배길')
  }
  if ((i===3 || (j.rings && distance(p.pos,ISLANDS[3])<76)) && j.rings < HOOPS.length) {
    return plan(CHAPTERS[3],'바람의 고리를 순서대로 통과 ' + j.rings + ' / ' + HOOPS.length,
      p.flying ? '나아가면 고리 높이에 가까워짐 Space 상승 X 하강' : 'F로 비행 빛나는 고리를 향해',HOOPS[j.rings],'바람의 고리')
  }
  if (i>=2 && i<=4 && !has(j.stones,i)) {
    const atHeight = p.pos.y > ISLANDS[i].y+2.5 || p.flying
    if (j.won(i)) {
      return plan(CHAPTERS[i],'향석에 다가가 기억을 깨우기',atHeight ? 'X로 하강 F로 날개 접기' : '빛 속으로 나아가면 향석 획득',SHRINES[i],'향석')
    }
    const petals = count(j.petals)
    if (i===2 && petals < 3 && (j.nextGroup(i)?.[0].wave ?? 4) > petals) {
      const next = closest(game,'shard')
      return plan(CHAPTERS[2],'성수의 꽃잎 모으기 ' + petals + '/3',atHeight ? 'X로 하강 F로 날개 접기' : '빛나는 꽃잎에 다가가면 수호자가 깨어남',next?.pos ?? CENTERS[2],'성수의 꽃잎')
    }
    const wave = j.nextGroup(i)?.[0].wave ?? 1
    return plan(CHAPTERS[i],'수호자 쓰러뜨리기 ' + wave + ' / ' + BATTLES[i].length,atHeight ? 'F로 날개를 접고 섬에 착지' : '수호자 출현에 대비',CENTERS[i],'광장 중앙')
  }
  if (game.stones===3) {
    if (j.road<ROAD.length) {
      return plan('별의 귀환길','빛의 고리 통과 ' + j.road + ' / ' + ROAD.length,
        p.flying ? '빛의 고리를 따라 종루의 봉인 풀기' : 'F로 비행 하늘에 이어진 빛의 고리 따라가기',ROAD[j.road],'빛의 고리')
    }
    const bossHint = p.flying || i===5 ? '종루 중앙에 착지 X 하강 F 착지' : 'I 장비 확인 F 비행'
    return plan('천궁의 종','천궁의 종루로 향하기',bossHint,CENTERS[5],'천궁의 종루')
  }
  const next = game.destination
  const target = next===3 && j.rings<HOOPS.length ? HOOPS[j.rings] : CENTERS[next]
  const above = target===CENTERS[next] && distance(p.pos, target)<ISLANDS[next].r-2
  const hint = p.flying ? (above ? 'F로 날개를 접고 섬에 착지 X로 하강' : FLIGHT) : p.gliding ? 'Space 길게 눌러 활공 F로 비행 복귀' :
    i===1 && !game.stones ? 'F 비행 I 장비 확인 섬은 어디서든 돌아볼 수 있음' : SKY
  return plan('세 개의 향석','부유도의 향석 모으기 ' + game.stones + ' / 3',hint,target,next===3 && j.rings<HOOPS.length ? '바람의 고리' : ISLANDS[next].name)
}
