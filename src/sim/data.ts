import { Vector3 } from 'three'
import { ISLANDS, SPAWN } from '../level'
import type { EnemyKind, Item, Skill, SkillInfo } from './types'

export const SKILLS: Record<Skill,SkillInfo> = {
  q: {
    name: '별건너기', cost: 12, cooldown: 5,
    description: '순식간에 간격을 좁혀 착지와 동시에 주위를 벤다. 이동 중 무적.'
  },
  e: {
    name: '달의 물방울', cost: 24, cooldown: 16,
    description: '달빛을 펼쳐 주위의 적을 물리치고 최대 HP의 28%를 회복한다.'
  },
  r: {
    name: '천성우', cost: 36, cooldown: 22,
    description: '표적의 머리 위에 별을 내려 넓은 범위에 큰 대미지를 준다.'
  }
}

export const ITEMS: Record<string,Item> = {
  wake: {
    id:'wake', slot:'blade', name:'새벽의 세검',
    description:'별을 품은 기사에게 대대로 전해져 온 은검.', attack:10, defense:0, hp:0
  },
  oath: {
    id:'oath', slot:'charm', name:'맹세의 문장',
    description:'잃어버린 종소리를 기억하는 작은 별 모양 문장.', attack:0, defense:0, hp:12
  },
  pearl: {
    id:'pearl', slot:'charm', name:'구름의 진주',
    description:'운해의 물결 사이에서 천 년을 보낸 진주.', attack:0, defense:4, hp:30
  },
  dawn: {
    id:'dawn', slot:'blade', name:'백환의 빛나는 칼날',
    description:'참배길을 지키는 기사가 내민 황금빛을 띤 검.', attack:17, defense:0, hp:0
  },
  plume: {
    id:'plume', slot:'charm', name:'바람가르기 깃털',
    description:'하늘을 날았던 새의 깃털. 비행 시 스태미나 소모가 절반으로 줄어든다.', attack:4, defense:0, hp:10
  },
  petal: {
    id:'petal', slot:'charm', name:'불후의 화환',
    description:'성수 꽃잎을 엮은 화환. 달의 물방울 회복량이 1.5배가 된다.', attack:2, defense:7, hp:42
  },
  heart: {
    id:'heart', slot:'blade', name:'수심의 검',
    description:'성수의 심을 봉한 수호의 검.', attack:20, defense:6, hp:25
  },
  tide: {
    id:'tide', slot:'charm', name:'파도 소리 귀걸이',
    description:'맑은 물소리가 마력을 채운다. 일반 공격의 MP 회복량이 2배가 된다.', attack:6, defense:4, hp:22
  },
  mirror: {
    id:'mirror', slot:'blade', name:'수경의 얇은 칼날',
    description:'수면처럼 흔들리는 칼날. 흘려보낸 일격을 더 강하게 되돌린다.', attack:22, defense:3, hp:10
  },
  polaris: {
    id:'polaris', slot:'blade', name:'성신의 성검',
    description:'별들의 궤도를 새긴 검. 별건너기 위력이 20% 상승한다.', attack:27, defense:2, hp:0
  },
  sundial: {
    id:'sundial', slot:'charm', name:'별을 읽는 자의 해시계',
    description:'별을 읽는 자가 남긴 해시계. 스킬 재사용 시간이 15% 단축된다.', attack:8, defense:0, hp:0
  },
  veil: {
    id:'veil', slot:'charm', name:'정적의 베일',
    description:'종지기가 남긴 비단 베일. 상처 입은 자를 부드럽게 감싼다.', attack:0, defense:12, hp:64
  },
  bell: {
    id:'bell', slot:'blade', name:'천궁의 잔향',
    description:'깨어난 종소리가 깃든 검. 귀를 기울이면 누군가의 귀환을 알리는 목소리가 들린다.', attack:32, defense:6, hp:32
  }
}

export const POTION_CD = 8
export const XP_TABLE = [100, 150, 200, 270, 345, 410, 485, 560, 640]
export const STAR_NAMES = ['', '', '꽃의 향석', '물의 향석', '별의 향석']
export const STAR_ITEMS = ['', '', 'petal', 'tide', 'polaris']
export const MEMORY = [
  '', '',
  '"봄이 올 때마다 이 나무 아래에서 그 아이의 귀환을 기다렸다."',
  '"그 아이가 구름 바다로 사라진 날, 종은 세 번 울렸다."',
  '"돌아가는 길을 잃으면 그 아이는 무엇을 의지할까."'
]
export const LETTERS = [
  '낡은 편지에는 내 이름이 어린 글씨로 적혀 있었다.',
  '"바람을 잡으려면 먼저 두 손을 펴는 거야."',
  '"꽃이 져도 언젠가 같은 가지에 봄이 온다."',
  '"비 오는 날에 귀를 기울이면 바다 건너의 목소리가 들려."',
  '"길을 잃은 밤에는 가장 작은 별을 찾아봐."',
  '"네가 돌아오는 날, 가장 먼저 알아채는 사람이 나였으면 해."'
]

export const sitePoint = (i:number, dx=0, dz=0, elevation=0) => {
  const p = ISLANDS[i]
  return new Vector3(p.x + dx, p.y + elevation, p.z + dz)
}

/** Entry points are clear of pillars and face an approach into the arena. */
export const CHECKPOINTS = [
  new Vector3(SPAWN.x, SPAWN.y, SPAWN.z),
  sitePoint(1,0,13), sitePoint(2,5,10), sitePoint(3,0,12),
  sitePoint(4,0,11), sitePoint(5,0,20)
]
export const SHRINES = [sitePoint(0), sitePoint(1), sitePoint(2,-2,-2), sitePoint(3,2,-3), sitePoint(4)]
export const TREASURES = [
  { pos:sitePoint(0,8.3,1.6), item:'pearl' },
  { pos:sitePoint(1,-10,-10), item:'plume' },
  { pos:sitePoint(2,-13,-4), item:'heart' },
  { pos:sitePoint(3,10,-9), item:'mirror' },
  { pos:sitePoint(4,-6,-10), item:'sundial' },
  { pos:sitePoint(5,15,11), item:'veil' }
]
export const PETALS = [sitePoint(2,7,6), sitePoint(2,-9,7), sitePoint(2,-1,-12)]
/** The river trial sweeps through a gap in the colonnade out across the water. */
export const HOOPS = [
  sitePoint(3,-7,8,6.6), sitePoint(3,6,2,9), sitePoint(3,21,-4,11.8),
  sitePoint(3,36,-12,17), sitePoint(3,47,-24,22), sitePoint(3,41,-40,18),
  sitePoint(3,24,-45,14), sitePoint(3,8,-38,19), sitePoint(3,0,-24,22),
  sitePoint(3,-3,-10,18)
]
/** Each point on the return route leads the eye to the next. The final
 *  descent ends directly over the open nave, well inside the arena. */
export const ROAD = [
  new Vector3(2,17,-95), new Vector3(-4,19,-110),
  new Vector3(0,23,-125), new Vector3(10,28,-139),
  new Vector3(14,26,-152), new Vector3(9,21,-165), new Vector3(0,16,-177)
]
export const STARS = [sitePoint(4,-6,4),sitePoint(4,0,-9),sitePoint(4,6,4)]
export const WARDS = [sitePoint(5,-12,8),sitePoint(5,12,8),sitePoint(5,0,-13)]
export const LESSON = sitePoint(0,0,-3.2)

/** Fixed IDs make partial encounters resumable. Defeated enemies never pay XP twice. */
export interface Spawn {
  id: number
  kind: EnemyKind
  island: number
  wave: number
  pos: Vector3
  level: number
}
type Placement = [kind: EnemyKind, dx: number, dz: number]
const wave = (island:number, n:number, level:number, ...layout: Placement[]): Spawn[] =>
  layout.map(([kind,x,z], i) => ({
    id: island * 100 + n * 10 + i + 1, kind, island, wave:n, pos:sitePoint(island,x,z), level
  }))

export const BATTLES: Spawn[][][] = [
  [],
  [
    wave(1,1,1,['warden',0,2]),
    wave(1,2,1,['warden',-4,-3],['watcher',5,-6]),
    wave(1,3,2,['herald',0,-6])
  ],
  [
    wave(2,1,2,['warden',1,4],['watcher',-6,0]),
    wave(2,2,2,['warden',-4,-3],['warden',3,-5]),
    wave(2,3,3,['herald',3,1],['watcher',-4,6])
  ],
  [
    wave(3,1,3,['watcher',-6,0],['watcher',6,0]),
    wave(3,2,3,['herald',-4,-5],['warden',5,4]),
    wave(3,3,4,['watcher',-6,3],['herald',6,-3])
  ],
  [
    wave(4,1,4,['warden',-4,-4],['warden',4,-4]),
    wave(4,2,4,['herald',0,3],['watcher',3,-7]),
    wave(4,3,5,['herald',-4,-3],['herald',4,-3])
  ],
  [wave(5,1,6,['boss',0,-6])]
]
export const SPAWNS = BATTLES.flat(2)
export const GUARDIANS = {
  warden: {name:'백환의 수호자', radius:.64, height:1.4, hp:675, xp:48, speed:2.5},
  watcher:{name:'멀리 보는 영조', radius:.55, height:1.2, hp:490, xp:42, speed:3.15},
  herald: {name:'익관의 사도', radius:.83, height:1.85, hp:1190, xp:73, speed:2.96},
  boss:   {name:'망각의 종지기 아스트레아', radius:2.05, height:5.4, hp:13500, xp:430, speed:3.65}
} as const
