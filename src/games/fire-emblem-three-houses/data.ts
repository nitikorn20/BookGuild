import type {
  Character,
  CharacterId,
  ChecklistItem,
  ClassPath,
  GuideItem,
  HouseGuide,
  RoadmapPhase,
  RouteEndingBuild,
  RoutineWeek,
  SpoilerDetails,
  SupportGuide,
} from '../../types'
import { assetPath } from '../../utils/assetPath'

const gameTitle = 'Fire Emblem: Three Houses'

function portrait(id: string) {
  return assetPath(`assets/characters/${id}.svg`)
}

function byleth(): Character {
  return {
    id: 'byleth',
    name: 'Male Byleth',
    shortName: 'Byleth',
    initials: 'BY',
    role: 'ตัวผู้เล่น ปรับสายได้ยืดหยุ่น ใช้เป็นแกนทีมได้ทุกบ้าน',
    finalClass: 'Wyvern Lord',
    skills: ['Death Blow', 'Hit +20', 'Authority', 'Axe Prowess'],
    deployPriority: 'ทีมหลัก 5 คนแรก',
    equipment: ['Sword of the Creator', 'Killer Axe+', 'Iron Axe+', 'March Ring'],
    focus: ['Axe', 'Flying', 'Authority'],
    image: portrait('byleth'),
    tags: ['ทีมหลัก', 'ตัวผู้เล่น', 'Physical'],
  }
}

function classPath(
  characterId: CharacterId,
  focus: string[],
  steps: ClassPath['steps'],
  notes: string[],
): ClassPath {
  return {
    characterId,
    path: steps.map((step) => step.className),
    steps,
    focus,
    notes,
  }
}

function gift(characterId: CharacterId, items: string[], notes?: string): GuideItem {
  return { characterId, items, notes }
}

const sharedRoutine: RoutineWeek[] = [
  {
    id: 'week-1',
    title: 'Week 1: Explore',
    tasks: [
      'กินข้าวกับทีมหลัก 2 รอบเพื่อเติม Motivation',
      'Faculty Training ให้ Byleth ตามสายที่เลือก',
      'Gift ให้ตัวที่ใช้จริงหรือคู่ Support ที่ต้องการ',
      'ปลูกผัก / เก็บของ / คุย Support',
    ],
  },
  {
    id: 'week-2',
    title: 'Week 2: Battle',
    tasks: [
      'Auxiliary Battle เพื่อเก็บ Class Mastery',
      'ให้คนที่ยังไม่ Master Brigand, Mage หรือ Archer ลงบ่อย',
      'อย่ากระจาย EXP ไปตัวสำรองมากเกินไป',
    ],
  },
  {
    id: 'week-3',
    title: 'Week 3: Explore',
    tasks: [
      'เติม Motivation รอบสอง',
      'Tea Time กับตัวหลักหรือคู่ที่ต้องการ ending',
      'Recruit เป้าหมายเฉพาะ ถ้าทีมยังขาดบทบาท',
    ],
  },
  {
    id: 'week-4',
    title: 'Week 4: Battle / Seminar',
    tasks: [
      'Battle ถ้าต้องเก็บ Level หรือ Skill',
      'Seminar เฉพาะเมื่อ Motivation ต่ำและไม่อยาก Explore',
      'Rest ใช้น้อย ยกเว้นจำเป็นจริง ๆ',
    ],
  },
]

const sharedBylethPath = classPath(
  'byleth',
  ['Axe', 'Flying', 'Authority'],
  [
    { className: 'Commoner', phase: 'Start', goal: 'ใช้เป็นฐานก่อนสอบ beginner', moveOn: 'เมื่อถึง level และ skill พอสอบ Fighter' },
    { className: 'Fighter', phase: 'Beginner', goal: 'ฝึก Axe เป็นหลัก', moveOn: 'เปลี่ยนเป็น Brigand เพื่อเก็บ Death Blow' },
    { className: 'Brigand', phase: 'Intermediate', goal: 'Mastery: Death Blow', moveOn: 'เมื่อได้ Death Blow แล้วค่อยแวะ Archer' },
    { className: 'Archer', phase: 'Intermediate', goal: 'Mastery: Hit +20', moveOn: 'ได้ Hit +20 แล้วไป Wyvern Rider; ถ้าต้องการบินเร็วมาก ข้ามได้', optional: true },
    { className: 'Wyvern Rider', phase: 'Advanced', goal: 'เริ่มใช้งานเป็น flying carry', moveOn: 'ฝึก Axe + Flying ต่อเพื่อสอบ Wyvern Lord' },
    { className: 'Wyvern Lord', phase: 'Master', goal: 'Final class', moveOn: 'ล็อกเป็นตัวหลักช่วงท้ายเกม' },
  ],
  ['Death Blow สำคัญก่อน', 'Hit +20 เป็นทางเลือกที่ช่วยให้โจมตีแม่นขึ้น'],
)

const blackEaglesCharacters: Character[] = [
  byleth(),
  {
    id: 'edelgard',
    name: 'Edelgard',
    shortName: 'Edelgard',
    initials: 'ED',
    role: 'ตัวหลักของบ้านแดง พลังโจมตี Axe สูง',
    finalClass: 'Emperor หรือ Wyvern Lord',
    skills: ['Death Blow', 'Authority', 'Axe Prowess'],
    deployPriority: 'ทีมหลัก 5 คนแรก',
    equipment: ['Aymr', 'Killer Axe+', 'Brave Axe', 'Accuracy Ring'],
    focus: ['Axe', 'Authority', 'Flying เฉพาะถ้าเลือก Wyvern'],
    image: portrait('edelgard'),
    tags: ['ทีมหลัก', 'Lord', 'Physical'],
  },
  {
    id: 'hubert',
    name: 'Hubert',
    shortName: 'Hubert',
    initials: 'HU',
    role: 'เวทมืดแรง ช่วยกดดันและลดความได้เปรียบศัตรู',
    finalClass: 'Dark Knight',
    skills: ['Fiendish Blow', 'Reason Prowess', 'Black Magic Range +1'],
    deployPriority: 'ทีมหลัก 5 คนแรก',
    equipment: ['Magic Staff', 'Accuracy Ring'],
    focus: ['Reason', 'Riding'],
    image: portrait('hubert'),
    tags: ['ทีมหลัก', 'Magic', 'Black Eagles'],
  },
  {
    id: 'petra',
    name: 'Petra',
    shortName: 'Petra',
    initials: 'PE',
    role: 'ตัวตีเร็ว หลบเก่ง และเล่นสาย crit ได้ดี',
    finalClass: 'Wyvern Lord',
    skills: ['Death Blow', 'Darting Blow', 'Alert Stance', 'Axe Prowess'],
    deployPriority: 'ทีมหลัก 5 คนแรก',
    equipment: ['Killer Axe+', 'Killer Bow+', 'Evasion Ring'],
    focus: ['Axe', 'Flying'],
    image: portrait('petra'),
    tags: ['ทีมหลัก', 'Speed', 'Physical'],
  },
  {
    id: 'bernadetta',
    name: 'Bernadetta',
    shortName: 'Bernadetta',
    initials: 'BE',
    role: 'ยิงไกล ปลอดภัย และช่วยคุมบอสด้วย Bow',
    finalClass: 'Bow Knight หรือ Sniper',
    skills: ['Hit +20', "Hunter's Volley", 'Bow Prowess'],
    deployPriority: 'ลงเมื่อมีช่องที่ 6+',
    equipment: ['Killer Bow+', 'Brave Bow', 'Accuracy Ring'],
    focus: ['Bow', 'Riding'],
    image: portrait('bernadetta'),
    tags: ['ทีมหลัก', 'Bow', 'Utility'],
  },
  {
    id: 'dorothea',
    name: 'Dorothea',
    shortName: 'Dorothea',
    initials: 'DO',
    role: 'เวทอเนกประสงค์ ช่วย linked attack และ heal สำรอง',
    finalClass: 'Gremory',
    skills: ['Fiendish Blow', 'Reason Prowess', 'Faith utility'],
    deployPriority: 'ลงเมื่อมีช่องที่ 7+',
    equipment: ['Magic Staff', 'March Ring'],
    focus: ['Reason', 'Faith'],
    image: portrait('dorothea'),
    tags: ['ทีมหลัก', 'Magic', 'Support'],
  },
  {
    id: 'linhardt',
    name: 'Linhardt',
    shortName: 'Linhardt',
    initials: 'LI',
    role: 'Healer หลัก ใช้ Physic และ Warp ช่วยทีม',
    finalClass: 'Bishop',
    skills: ['Faith Prowess', 'White Magic Heal +10', 'Physic'],
    deployPriority: 'ทีมหลัก 5 คนแรก',
    equipment: ['Healing Staff', 'March Ring'],
    focus: ['Faith'],
    image: portrait('linhardt'),
    tags: ['ทีมหลัก', 'Healer', 'Utility'],
  },
  {
    id: 'ferdinand',
    name: 'Ferdinand',
    shortName: 'Ferdinand',
    initials: 'FE',
    role: 'ตัวกายภาพที่ไว้ใจได้ เลือกได้ทั้ง cavalry หรือ wyvern',
    finalClass: 'Paladin, Great Knight, หรือ Wyvern Lord',
    skills: ['Death Blow', 'Lance Prowess', 'Movement +1 ถ้าทำได้'],
    deployPriority: 'ช่องที่ 8 ค่าเริ่มต้น',
    equipment: ['Lance+', 'Killer Lance+', 'Shield หรือ Evasion Ring'],
    focus: ['Lance', 'Riding', 'Axe'],
    image: portrait('ferdinand'),
    tags: ['ค่าเริ่มต้นช่องที่ 8', 'Physical', 'Black Eagles'],
  },
  {
    id: 'shamir',
    name: 'Shamir',
    shortName: 'Shamir',
    initials: 'SH',
    role: 'Archer recruit ที่ใช้ง่ายและไม่ต้องลงทุนเยอะ',
    finalClass: 'Sniper หรือ Bow Knight',
    skills: ['Hit +20', "Hunter's Volley", 'Bow Prowess'],
    deployPriority: 'ตัวเลือกช่องที่ 8',
    equipment: ['Killer Bow+', 'Brave Bow', 'Accuracy Ring'],
    focus: ['Bow', 'Authority', 'Riding เฉพาะถ้าเลือก Bow Knight'],
    image: portrait('shamir'),
    tags: ['ตัวเลือก Recruit', 'Bow', 'ลงทุนน้อย'],
  },
  {
    id: 'lysithea',
    name: 'Lysithea',
    shortName: 'Lysithea',
    initials: 'LY',
    role: 'Mage recruit ดาเมจ burst สูง แต่ต้องลงทุนฝึก',
    finalClass: 'Gremory',
    skills: ['Fiendish Blow', 'Reason Prowess', 'Faith utility'],
    deployPriority: 'ตัวเลือกช่องที่ 8',
    equipment: ['Magic Staff', 'Accuracy Ring'],
    focus: ['Reason', 'Faith'],
    image: portrait('lysithea'),
    tags: ['ตัวเลือก Recruit', 'Magic', 'ลงทุนสูง'],
  },
  {
    id: 'caspar',
    name: 'Caspar',
    shortName: 'Caspar',
    initials: 'CA',
    role: 'ตัวสำรองสาย Brawling หรือ Axe',
    finalClass: 'War Master',
    skills: ['Death Blow', 'Brawling Prowess', 'Axe Prowess'],
    deployPriority: 'ลงเมื่อมีช่องที่ 10 หรือเป็นตัวช่วย',
    equipment: ['Gauntlets+', 'Killer Axe+'],
    focus: ['Axe', 'Brawling'],
    image: portrait('caspar'),
    tags: ['ตัวสำรอง', 'Physical', 'Black Eagles'],
  },
]

const blackEaglesClassPaths: ClassPath[] = [
  sharedBylethPath,
  classPath('edelgard', ['Axe', 'Authority', 'Flying เฉพาะถ้าเลือก Wyvern'], [
    { className: 'Fighter', phase: 'Beginner', goal: 'ฝึก Axe + Authority', moveOn: 'ไป Brigand ให้เร็วเพื่อ Death Blow' },
    { className: 'Brigand', phase: 'Intermediate', goal: 'Mastery: Death Blow', moveOn: 'หลังได้ Death Blow ให้เลือกสายกลางเกม' },
    { className: 'Armored Knight', phase: 'Intermediate - ทางเลือก', goal: 'ทางเลือกถ้าอยากเล่นธีม lord/tank', moveOn: 'ไปสาย Emperor เมื่อ class พร้อมใช้งาน', optional: true },
    { className: 'Wyvern Rider', phase: 'Advanced - ทางเลือก', goal: 'ทางเลือก mobility สูง', moveOn: 'ฝึก Flying ต่อไป Wyvern Lord', optional: true },
    { className: 'Emperor / Wyvern Lord', phase: 'Final', goal: 'เลือกตามสไตล์: ธีมตัวละคร หรือ mobility สูง', moveOn: 'ล็อก equipment และ battalion ให้เหมาะ' },
  ], ['Death Blow สำคัญมาก', 'Wyvern เป็นทางเลือกถ้าอยากเคลื่อนที่เร็ว']),
  classPath('petra', ['Axe', 'Flying'], [
    { className: 'Fighter', phase: 'Beginner', goal: 'ฝึก Axe + Flying', moveOn: 'เปลี่ยนเป็น Brigand ก่อนเพื่อ Death Blow' },
    { className: 'Brigand', phase: 'Intermediate', goal: 'Mastery: Death Blow', moveOn: 'ได้ Death Blow แล้วแวะ Pegasus Knight' },
    { className: 'Pegasus Knight', phase: 'Intermediate', goal: 'Mastery: Darting Blow', moveOn: 'ได้ Darting Blow แล้วเปลี่ยนเป็น Wyvern Rider' },
    { className: 'Wyvern Rider', phase: 'Advanced', goal: 'เริ่มเป็น dodge/crit flier', moveOn: 'ฝึก Axe + Flying เพื่อ Wyvern Lord' },
    { className: 'Wyvern Lord', phase: 'Master', goal: 'Final class', moveOn: 'ใส่ Evasion Ring หรือ Killer weapon ตามแผน' },
  ], ['Death Blow + Darting Blow ทำให้ช่วงกลางเกมลื่นขึ้น']),
  classPath('hubert', ['Reason', 'Riding'], [
    { className: 'Monk', phase: 'Beginner', goal: 'ฝึก Reason', moveOn: 'เปลี่ยนเป็น Mage เพื่อเก็บ Fiendish Blow' },
    { className: 'Mage', phase: 'Intermediate', goal: 'Mastery: Fiendish Blow', moveOn: 'เมื่อได้แล้วเปลี่ยนเป็น Warlock หรือ Dark Bishop' },
    { className: 'Warlock / Dark Bishop', phase: 'Advanced', goal: 'เพิ่มพลังเวทและ utility', moveOn: 'ค่อย ๆ ดัน Riding ไป Dark Knight' },
    { className: 'Dark Knight', phase: 'Master', goal: 'Final class', moveOn: 'ใช้ mobility ช่วยยิงเวทจากตำแหน่งปลอดภัย' },
  ], ['Fiendish Blow คือเป้าหมายหลัก']),
  classPath('bernadetta', ['Bow', 'Riding'], [
    { className: 'Fighter', phase: 'Beginner', goal: 'ฝึก Bow', moveOn: 'เปลี่ยนเป็น Archer เพื่อเก็บ Hit +20' },
    { className: 'Archer', phase: 'Intermediate', goal: 'Mastery: Hit +20', moveOn: 'เมื่อได้แล้วเปลี่ยนเป็น Sniper' },
    { className: 'Sniper', phase: 'Advanced', goal: "ใช้ Hunter's Volley เป็นจุดพลังหลัก", moveOn: 'ถ้าต้องการ mobility ให้ฝึก Riding เพื่อไป Bow Knight' },
    { className: 'Bow Knight', phase: 'Master - ทางเลือก', goal: 'ทางเลือกปลายทางที่เดินไกลกว่า', moveOn: 'ถ้า Sniper ยิงแรงกว่า อยู่ Sniper ต่อก็ได้', optional: true },
  ], ['Sniper ใช้ยาวได้ ไม่จำเป็นต้องรีบ Bow Knight']),
  classPath('dorothea', ['Reason', 'Faith'], [
    { className: 'Monk', phase: 'Beginner', goal: 'ฝึก Reason + Faith', moveOn: 'เปลี่ยนเป็น Mage เพื่อเก็บ Fiendish Blow' },
    { className: 'Mage', phase: 'Intermediate', goal: 'Mastery: Fiendish Blow', moveOn: 'เมื่อได้แล้วเปลี่ยนเป็น Warlock' },
    { className: 'Warlock', phase: 'Advanced', goal: 'เพิ่ม damage และ spell uses', moveOn: 'ฝึก Reason + Faith เพื่อ Gremory' },
    { className: 'Gremory', phase: 'Master', goal: 'Final class', moveOn: 'ใช้เป็น magic utility / linked attacks' },
  ], ['Fiendish Blow ก่อน', 'Faith ช่วยให้ utility ดีขึ้น']),
  classPath('linhardt', ['Faith'], [
    { className: 'Monk', phase: 'Beginner', goal: 'ฝึก Faith', moveOn: 'ไป Priest เมื่อพร้อม' },
    { className: 'Priest', phase: 'Intermediate', goal: 'เพิ่มความนิ่งในการ heal', moveOn: 'ฝึก Faith ต่อเพื่อ Bishop' },
    { className: 'Bishop', phase: 'Advanced final', goal: 'หน้าที่สุดท้าย: Heal + Physic + Warp', moveOn: 'ไม่ต้องกระจายหลายสาย' },
  ], ['ทำหน้าที่ healer ให้มั่นคง']),
  classPath('ferdinand', ['Lance', 'Riding', 'Axe'], [
    { className: 'Soldier / Fighter', phase: 'Beginner', goal: 'ฝึก Lance + Riding หรือ Axe ตามสาย', moveOn: 'ไป Brigand เพื่อ Death Blow' },
    { className: 'Brigand', phase: 'Intermediate', goal: 'Mastery: Death Blow', moveOn: 'หลังได้แล้วเลือกสาย cavalry หรือ wyvern' },
    { className: 'Cavalier', phase: 'Intermediate - ทางเลือก', goal: 'ทางสาย Riding ใช้ง่าย', moveOn: 'ไป Paladin หรือ Great Knight', optional: true },
    { className: 'Paladin / Great Knight', phase: 'Advanced final - ทางเลือก', goal: 'สาย cavalry ใช้งบไม่สูง', moveOn: 'ใช้เป็นช่องที่ 8 ที่มั่นคง', optional: true },
    { className: 'Wyvern Lord', phase: 'Master - ทางเลือก', goal: 'สาย mobility สูงถ้ามีเวลาฝึก Flying', moveOn: 'เลือกทางนี้ถ้าทีมต้องการ flier เพิ่ม', optional: true },
  ], ['เป็นช่องที่ 8 ที่ลงตัวสุดสำหรับรอบแรก']),
]

const blueLionsCharacters: Character[] = [
  byleth(),
  {
    id: 'dimitri',
    name: 'Dimitri',
    shortName: 'Dimitri',
    initials: 'DI',
    role: 'Lord สาย Lance ที่แรงมาก ใช้เป็นตัวเปิดหรือปิดศัตรูสำคัญ',
    finalClass: 'Great Lord หรือ Paladin',
    skills: ['Death Blow', 'Lance Prowess', 'Authority'],
    deployPriority: 'ทีมหลัก 5 คนแรก',
    equipment: ['Killer Lance+', 'Brave Lance', 'Accuracy Ring'],
    focus: ['Lance', 'Authority', 'Riding'],
    image: portrait('dimitri'),
    tags: ['ทีมหลัก', 'Lord', 'Physical'],
  },
  {
    id: 'dedue',
    name: 'Dedue',
    shortName: 'Dedue',
    initials: 'DE',
    role: 'ตัวรับกายภาพช่วงต้นเกม แข็งและช่วยคุมทางเดิน',
    finalClass: 'War Master หรือ Fortress Knight',
    skills: ['Death Blow', 'Brawling Prowess', 'Axe Prowess'],
    deployPriority: 'ทีมหลักช่วงต้น-กลาง',
    equipment: ['Gauntlets+', 'Killer Axe+', 'Shield'],
    focus: ['Axe', 'Brawling', 'Armor'],
    image: portrait('dedue'),
    tags: ['Tank', 'Physical', 'Blue Lions'],
  },
  {
    id: 'felix',
    name: 'Felix',
    shortName: 'Felix',
    initials: 'FX',
    role: 'ตัวตีเดี่ยวแรงมาก เลือกได้ทั้ง Sword, Bow หรือ Brawling',
    finalClass: 'War Master หรือ Sniper',
    skills: ['Death Blow', 'Hit +20', 'Brawling Prowess'],
    deployPriority: 'ทีมหลัก 5 คนแรก',
    equipment: ['Killer Gauntlets+', 'Killer Bow+', 'Killing Edge+'],
    focus: ['Brawling', 'Bow', 'Sword'],
    image: portrait('felix'),
    tags: ['ทีมหลัก', 'Damage', 'Physical'],
  },
  {
    id: 'mercedes',
    name: 'Mercedes',
    shortName: 'Mercedes',
    initials: 'ME',
    role: 'Healer หลักของ Blue Lions อ่านง่ายและใช้งานตรงไปตรงมา',
    finalClass: 'Bishop หรือ Gremory',
    skills: ['Faith Prowess', 'White Magic Heal +10', 'Physic'],
    deployPriority: 'ทีมหลัก 5 คนแรก',
    equipment: ['Healing Staff', 'Magic Staff', 'March Ring'],
    focus: ['Faith', 'Reason'],
    image: portrait('mercedes'),
    tags: ['ทีมหลัก', 'Healer', 'Magic'],
  },
  {
    id: 'sylvain',
    name: 'Sylvain',
    shortName: 'Sylvain',
    initials: 'SY',
    role: 'Cavalry กายภาพ ใช้ง่ายและเติม mobility ให้ทีม',
    finalClass: 'Paladin หรือ Wyvern Lord',
    skills: ['Death Blow', 'Lance Prowess', 'Swift Strikes'],
    deployPriority: 'ลงเมื่อมีช่องที่ 6+',
    equipment: ['Lance+', 'Killer Lance+', 'Accuracy Ring'],
    focus: ['Lance', 'Riding', 'Axe'],
    image: portrait('sylvain'),
    tags: ['Cavalry', 'Physical', 'Blue Lions'],
  },
  {
    id: 'ingrid',
    name: 'Ingrid',
    shortName: 'Ingrid',
    initials: 'IN',
    role: 'Flier หลบเก่ง ใช้เก็บศัตรูแนวหลังและช่วย objective',
    finalClass: 'Falcon Knight',
    skills: ['Darting Blow', 'Lance Prowess', 'Alert Stance'],
    deployPriority: 'ลงเมื่อมีช่องที่ 7+',
    equipment: ['Killer Lance+', 'Evasion Ring', 'Javelin+'],
    focus: ['Lance', 'Flying'],
    image: portrait('ingrid'),
    tags: ['Flier', 'Speed', 'Utility'],
  },
  {
    id: 'annette',
    name: 'Annette',
    shortName: 'Annette',
    initials: 'AN',
    role: 'เวทและ Rally support ช่วยเพิ่มพลังทีมช่วงต้น-กลาง',
    finalClass: 'Gremory หรือ Wyvern utility',
    skills: ['Fiendish Blow', 'Reason Prowess', 'Authority'],
    deployPriority: 'ช่องที่ 8 ค่าเริ่มต้น',
    equipment: ['Magic Staff', 'Accuracy Ring'],
    focus: ['Reason', 'Authority', 'Faith'],
    image: portrait('annette'),
    tags: ['ค่าเริ่มต้นช่องที่ 8', 'Magic', 'Support'],
  },
  {
    id: 'ashe',
    name: 'Ashe',
    shortName: 'Ashe',
    initials: 'AS',
    role: 'Archer ใช้ง่าย เหมาะเป็นตัวเลือกช่องที่ 8 ถ้าต้องการ Bow เพิ่ม',
    finalClass: 'Sniper หรือ Bow Knight',
    skills: ['Hit +20', "Hunter's Volley", 'Bow Prowess'],
    deployPriority: 'ตัวเลือกช่องที่ 8',
    equipment: ['Killer Bow+', 'Brave Bow', 'Accuracy Ring'],
    focus: ['Bow', 'Riding'],
    image: portrait('ashe'),
    tags: ['ตัวเลือกช่องที่ 8', 'Bow', 'Utility'],
  },
  blackEaglesCharacters.find((character) => character.id === 'shamir')!,
]

const blueLionsClassPaths: ClassPath[] = [
  sharedBylethPath,
  classPath('dimitri', ['Lance', 'Authority', 'Riding'], [
    { className: 'Soldier', phase: 'Beginner', goal: 'ฝึก Lance + Authority', moveOn: 'เปลี่ยนเป็น Brigand เพื่อ Death Blow' },
    { className: 'Brigand', phase: 'Intermediate', goal: 'Mastery: Death Blow', moveOn: 'ไป Cavalier หรือ Lord class ตามที่เกมเปิด' },
    { className: 'Cavalier', phase: 'Intermediate', goal: 'เพิ่ม mobility และฝึก Riding', moveOn: 'ไป Paladin หรือ class เฉพาะของ Dimitri' },
    { className: 'Great Lord / Paladin', phase: 'Final', goal: 'ล็อกเป็นตัวหลักสาย Lance', moveOn: 'ให้ถือ battalion ดีและ weapon แม่น' },
  ], ['Lance + Authority สำคัญที่สุด']),
  classPath('dedue', ['Axe', 'Brawling', 'Armor'], [
    { className: 'Fighter', phase: 'Beginner', goal: 'ฝึก Axe + Brawling', moveOn: 'ไป Brigand เพื่อ Death Blow' },
    { className: 'Brigand', phase: 'Intermediate', goal: 'Mastery: Death Blow', moveOn: 'เลือก Fortress Knight ถ้าต้อง tank หรือ Grappler ถ้าจะตี' },
    { className: 'Grappler / Fortress Knight', phase: 'Advanced', goal: 'เลือกบทบาทหลักของทีม', moveOn: 'ถ้าตีบ่อยให้ไป War Master' },
    { className: 'War Master', phase: 'Master - ทางเลือก', goal: 'ปลายทางสายโจมตี', moveOn: 'ใช้ Killer Gauntlets+ ถ้าต้องการ crit', optional: true },
  ], ['ถ้าไม่อยากลงทุนมาก ใช้เป็น tank ช่วงต้นเกมก็พอ']),
  classPath('felix', ['Brawling', 'Bow', 'Sword'], [
    { className: 'Fighter', phase: 'Beginner', goal: 'ฝึก Brawling หรือ Bow', moveOn: 'ไป Brigand ก่อนเพื่อ Death Blow' },
    { className: 'Brigand', phase: 'Intermediate', goal: 'Mastery: Death Blow', moveOn: 'แวะ Archer ถ้าต้องการ Hit +20' },
    { className: 'Archer', phase: 'Intermediate - ทางเลือก', goal: 'Mastery: Hit +20', moveOn: 'ไป Sniper หรือ Grappler', optional: true },
    { className: 'Sniper / Grappler', phase: 'Advanced', goal: 'เลือกสายยิงไกลหรือสายต่อย', moveOn: 'ถ้าไป Brawling ต่อให้จบที่ War Master' },
    { className: 'War Master', phase: 'Master - ทางเลือก', goal: 'ปลายทางสาย Brawling', moveOn: 'ใช้เป็น damage carry', optional: true },
  ], ['Felix ยืดหยุ่นมาก เลือกสายเดียวแล้วดันให้สุด']),
  classPath('mercedes', ['Faith', 'Reason'], [
    { className: 'Monk', phase: 'Beginner', goal: 'ฝึก Faith', moveOn: 'ไป Priest' },
    { className: 'Priest', phase: 'Intermediate', goal: 'เพิ่มความนิ่งในการ heal', moveOn: 'ไป Bishop' },
    { className: 'Bishop', phase: 'Advanced', goal: 'ใช้งานเป็น healer หลัก', moveOn: 'ไป Gremory ถ้าต้องการ spell uses เพิ่ม' },
    { className: 'Gremory', phase: 'Master - ทางเลือก', goal: 'เพิ่มจำนวนเวทและ utility', moveOn: 'ถ้า Bishop พอแล้วไม่จำเป็นต้องรีบ', optional: true },
  ], ['Faith ก่อน Reason']),
  classPath('sylvain', ['Lance', 'Riding', 'Axe'], [
    { className: 'Soldier', phase: 'Beginner', goal: 'ฝึก Lance + Riding', moveOn: 'ไป Brigand เพื่อ Death Blow' },
    { className: 'Brigand', phase: 'Intermediate', goal: 'Mastery: Death Blow', moveOn: 'ไป Cavalier' },
    { className: 'Cavalier', phase: 'Intermediate', goal: 'ฝึก Riding ต่อ', moveOn: 'ไป Paladin' },
    { className: 'Paladin', phase: 'Advanced', goal: 'ใช้งาน Swift Strikes + mobility', moveOn: 'ถ้าฝึก Flying ได้ค่อยพิจารณา Wyvern Lord' },
  ], ['Paladin ใช้ง่ายที่สุดสำหรับรอบแรก']),
  classPath('ingrid', ['Lance', 'Flying'], [
    { className: 'Soldier', phase: 'Beginner', goal: 'ฝึก Lance + Flying', moveOn: 'ไป Pegasus Knight' },
    { className: 'Pegasus Knight', phase: 'Intermediate', goal: 'Mastery: Darting Blow', moveOn: 'ไป Wyvern Rider หรือรอ Falcon Knight' },
    { className: 'Wyvern Rider', phase: 'Advanced - ทางเลือก', goal: 'เพิ่มพลังโจมตีช่วงกลางเกม', moveOn: 'ไป Falcon Knight เมื่อพร้อม', optional: true },
    { className: 'Falcon Knight', phase: 'Master', goal: 'Final class', moveOn: 'ใช้เป็น flier หลบเก่งและทำ objective' },
  ], ['Darting Blow ช่วยมาก']),
  classPath('annette', ['Reason', 'Authority', 'Faith'], [
    { className: 'Monk', phase: 'Beginner', goal: 'ฝึก Reason + Authority', moveOn: 'ไป Mage' },
    { className: 'Mage', phase: 'Intermediate', goal: 'Mastery: Fiendish Blow', moveOn: 'ไป Warlock' },
    { className: 'Warlock', phase: 'Advanced', goal: 'เพิ่ม damage เวท', moveOn: 'ไป Gremory ถ้าต้องการ spell uses' },
    { className: 'Gremory', phase: 'Master - ทางเลือก', goal: 'ปลายทางเวทที่อ่านง่าย', moveOn: 'ใช้ Rally/เวทสนับสนุนทีม', optional: true },
  ], ['Authority ดีสำหรับ Rally และ battalion']),
]

const goldenDeerCharacters: Character[] = [
  byleth(),
  {
    id: 'claude',
    name: 'Claude',
    shortName: 'Claude',
    initials: 'CL',
    role: 'Lord สาย Bow + Flying เคลื่อนที่ดีและคุมพื้นที่ง่าย',
    finalClass: 'Barbarossa',
    skills: ['Hit +20', 'Death Blow', 'Bow Prowess'],
    deployPriority: 'ทีมหลัก 5 คนแรก',
    equipment: ['Failnaught', 'Killer Bow+', 'Accuracy Ring'],
    focus: ['Bow', 'Authority', 'Flying'],
    image: portrait('claude'),
    tags: ['ทีมหลัก', 'Lord', 'Bow'],
  },
  {
    id: 'hilda',
    name: 'Hilda',
    shortName: 'Hilda',
    initials: 'HI',
    role: 'Axe flier ที่แรง ใช้งานง่ายและเหมาะกับ Wyvern',
    finalClass: 'Wyvern Lord',
    skills: ['Death Blow', 'Axe Prowess', 'Alert Stance'],
    deployPriority: 'ทีมหลัก 5 คนแรก',
    equipment: ['Killer Axe+', 'Brave Axe', 'Evasion Ring'],
    focus: ['Axe', 'Flying'],
    image: portrait('hilda'),
    tags: ['ทีมหลัก', 'Axe', 'Flier'],
  },
  {
    id: 'lysithea',
    name: 'Lysithea',
    shortName: 'Lysithea',
    initials: 'LY',
    role: 'Mage ดาเมจ burst สูงมาก ควรลงทุนให้เต็ม',
    finalClass: 'Gremory',
    skills: ['Fiendish Blow', 'Reason Prowess', 'Faith utility'],
    deployPriority: 'ทีมหลัก 5 คนแรก',
    equipment: ['Magic Staff', 'Accuracy Ring'],
    focus: ['Reason', 'Faith'],
    image: portrait('lysithea'),
    tags: ['ทีมหลัก', 'Magic', 'Damage'],
  },
  {
    id: 'marianne',
    name: 'Marianne',
    shortName: 'Marianne',
    initials: 'MA',
    role: 'Healer หลักของ Golden Deer และเล่นเวท utility ได้ดี',
    finalClass: 'Bishop หรือ Gremory',
    skills: ['Faith Prowess', 'Physic', 'Fiendish Blow'],
    deployPriority: 'ทีมหลัก 5 คนแรก',
    equipment: ['Healing Staff', 'Magic Staff'],
    focus: ['Faith', 'Reason'],
    image: portrait('marianne'),
    tags: ['ทีมหลัก', 'Healer', 'Magic'],
  },
  {
    id: 'leonie',
    name: 'Leonie',
    shortName: 'Leonie',
    initials: 'LE',
    role: 'Bow/Cavalry กายภาพที่ไวและเสถียร',
    finalClass: 'Bow Knight หรือ Paladin',
    skills: ['Hit +20', 'Death Blow', 'Bow Prowess'],
    deployPriority: 'ลงเมื่อมีช่องที่ 6+',
    equipment: ['Killer Bow+', 'Killer Lance+', 'Accuracy Ring'],
    focus: ['Bow', 'Lance', 'Riding'],
    image: portrait('leonie'),
    tags: ['Bow', 'Cavalry', 'Physical'],
  },
  {
    id: 'raphael',
    name: 'Raphael',
    shortName: 'Raphael',
    initials: 'RA',
    role: 'Brawler ตัวถึก ใช้เติม damage กายภาพได้ตรงไปตรงมา',
    finalClass: 'War Master',
    skills: ['Death Blow', 'Brawling Prowess', 'Axe Prowess'],
    deployPriority: 'ลงเมื่อมีช่องที่ 7+',
    equipment: ['Killer Gauntlets+', 'Killer Axe+'],
    focus: ['Brawling', 'Axe'],
    image: portrait('raphael'),
    tags: ['Brawling', 'Physical', 'Tank'],
  },
  {
    id: 'ignatz',
    name: 'Ignatz',
    shortName: 'Ignatz',
    initials: 'IG',
    role: 'Bow utility ยิงแม่น ช่วย chip และ debuff ได้ดี',
    finalClass: 'Sniper',
    skills: ['Hit +20', "Hunter's Volley", 'Bow Prowess'],
    deployPriority: 'ช่องที่ 8 ค่าเริ่มต้น',
    equipment: ['Killer Bow+', 'Brave Bow', 'Accuracy Ring'],
    focus: ['Bow', 'Authority'],
    image: portrait('ignatz'),
    tags: ['ค่าเริ่มต้นช่องที่ 8', 'Bow', 'Utility'],
  },
  {
    id: 'lorenz',
    name: 'Lorenz',
    shortName: 'Lorenz',
    initials: 'LO',
    role: 'ตัวเลือกเวท/ขี่ม้า ใช้เติม Dark Knight หรือ support ได้',
    finalClass: 'Dark Knight',
    skills: ['Fiendish Blow', 'Reason Prowess', 'Riding'],
    deployPriority: 'ตัวเลือกช่องที่ 8',
    equipment: ['Magic Staff', 'Accuracy Ring'],
    focus: ['Reason', 'Riding', 'Lance'],
    image: portrait('lorenz'),
    tags: ['ตัวเลือกช่องที่ 8', 'Magic', 'Cavalry'],
  },
  blackEaglesCharacters.find((character) => character.id === 'shamir')!,
]

const goldenDeerClassPaths: ClassPath[] = [
  sharedBylethPath,
  classPath('claude', ['Bow', 'Authority', 'Flying'], [
    { className: 'Fighter', phase: 'Beginner', goal: 'ฝึก Bow + Authority', moveOn: 'ไป Archer เพื่อ Hit +20' },
    { className: 'Archer', phase: 'Intermediate', goal: 'Mastery: Hit +20', moveOn: 'แวะ Brigand ถ้าต้องการ Death Blow' },
    { className: 'Brigand', phase: 'Intermediate - ทางเลือก', goal: 'Mastery: Death Blow', moveOn: 'ไป class เฉพาะของ Claude เมื่อพร้อม', optional: true },
    { className: 'Wyvern Master / Barbarossa', phase: 'Final', goal: 'ใช้ Bow + Flying คุมพื้นที่', moveOn: 'ถือ Killer Bow+ หรือ relic ตามสถานการณ์' },
  ], ['Bow + Authority คือแกนหลัก']),
  classPath('hilda', ['Axe', 'Flying'], [
    { className: 'Fighter', phase: 'Beginner', goal: 'ฝึก Axe + Flying', moveOn: 'ไป Brigand เพื่อ Death Blow' },
    { className: 'Brigand', phase: 'Intermediate', goal: 'Mastery: Death Blow', moveOn: 'ไป Pegasus Knight ถ้าต้องการ Darting Blow' },
    { className: 'Pegasus Knight', phase: 'Intermediate - ทางเลือก', goal: 'Mastery: Darting Blow', moveOn: 'ไป Wyvern Rider', optional: true },
    { className: 'Wyvern Rider', phase: 'Advanced', goal: 'เริ่มเป็น Axe flier', moveOn: 'ไป Wyvern Lord' },
    { className: 'Wyvern Lord', phase: 'Master', goal: 'Final class', moveOn: 'ใช้เป็นตัวลุยหลัก' },
  ], ['Death Blow ก่อน แล้วค่อยดัน Flying']),
  classPath('lysithea', ['Reason', 'Faith'], [
    { className: 'Monk', phase: 'Beginner', goal: 'ฝึก Reason + Faith', moveOn: 'ไป Mage' },
    { className: 'Mage', phase: 'Intermediate', goal: 'Mastery: Fiendish Blow', moveOn: 'ไป Warlock' },
    { className: 'Warlock', phase: 'Advanced', goal: 'เพิ่ม damage เวท', moveOn: 'ไป Gremory' },
    { className: 'Gremory', phase: 'Master', goal: 'Final class', moveOn: 'ใช้ burst damage และ utility เวท' },
  ], ['Fiendish Blow สำคัญมาก']),
  classPath('marianne', ['Faith', 'Reason'], [
    { className: 'Monk', phase: 'Beginner', goal: 'ฝึก Faith', moveOn: 'ไป Priest' },
    { className: 'Priest', phase: 'Intermediate', goal: 'เพิ่ม healing reliability', moveOn: 'ไป Bishop' },
    { className: 'Bishop', phase: 'Advanced', goal: 'ใช้เป็น healer หลัก', moveOn: 'ไป Gremory ถ้าต้องการเวทมากขึ้น' },
    { className: 'Gremory', phase: 'Master - ทางเลือก', goal: 'เพิ่ม spell uses', moveOn: 'ถ้า Bishop เพียงพอไม่ต้องรีบ', optional: true },
  ], ['Faith ก่อน Reason']),
  classPath('leonie', ['Bow', 'Lance', 'Riding'], [
    { className: 'Fighter', phase: 'Beginner', goal: 'ฝึก Bow + Lance', moveOn: 'ไป Archer เพื่อ Hit +20' },
    { className: 'Archer', phase: 'Intermediate', goal: 'Mastery: Hit +20', moveOn: 'ไป Cavalier หรือ Sniper' },
    { className: 'Cavalier', phase: 'Intermediate - ทางเลือก', goal: 'ฝึก Riding', moveOn: 'ไป Bow Knight', optional: true },
    { className: 'Sniper / Bow Knight', phase: 'Advanced/Master', goal: 'เลือกยิงแรงหรือเดินไกล', moveOn: 'ถ้าต้องการความนิ่ง Sniper ใช้ยาวได้' },
  ], ['Bow path อ่านง่ายสุด']),
  classPath('raphael', ['Brawling', 'Axe'], [
    { className: 'Fighter', phase: 'Beginner', goal: 'ฝึก Brawling + Axe', moveOn: 'ไป Brigand เพื่อ Death Blow' },
    { className: 'Brigand', phase: 'Intermediate', goal: 'Mastery: Death Blow', moveOn: 'ไป Grappler' },
    { className: 'Grappler', phase: 'Advanced', goal: 'ตีต่อเนื่องและยืนแนวหน้า', moveOn: 'ไป War Master ถ้าฝึกพอ' },
    { className: 'War Master', phase: 'Master', goal: 'Final class', moveOn: 'ใช้ Killer Gauntlets+ ถ้าต้องการ crit' },
  ], ['ลงทุนไม่ซับซ้อน']),
  classPath('ignatz', ['Bow', 'Authority'], [
    { className: 'Fighter', phase: 'Beginner', goal: 'ฝึก Bow', moveOn: 'ไป Archer' },
    { className: 'Archer', phase: 'Intermediate', goal: 'Mastery: Hit +20', moveOn: 'ไป Sniper' },
    { className: 'Sniper', phase: 'Advanced', goal: "ใช้ Hunter's Volley", moveOn: 'อยู่ Sniper ต่อได้ยาว' },
  ], ['ยิงแม่นและใช้ utility ได้ดี']),
]

const lysitheaClassPath = classPath('lysithea', ['Reason', 'Faith'], [
  { className: 'Monk', phase: 'Beginner', goal: 'ฝึก Reason + Faith', moveOn: 'ไป Mage' },
  { className: 'Mage', phase: 'Intermediate', goal: 'Mastery: Fiendish Blow', moveOn: 'ไป Warlock' },
  { className: 'Warlock', phase: 'Advanced', goal: 'เพิ่ม damage เวท', moveOn: 'ไป Gremory' },
  { className: 'Gremory', phase: 'Master', goal: 'Final class', moveOn: 'ใช้ burst damage และ utility เวท' },
], ['Fiendish Blow สำคัญมาก', 'ถ้า recruit มาทีหลัง ให้เร่ง Reason/Faith ก่อน'])

const shamirClassPath = classPath('shamir', ['Bow', 'Authority'], [
  { className: 'Sniper', phase: 'Recruit baseline', goal: 'ใช้งานได้ทันทีเมื่อ recruit แล้ว', moveOn: "ใช้ Hunter's Volley หรือดัน Bow ต่อ" },
  { className: 'Archer mastery', phase: 'ทางเลือก', goal: 'เก็บ Hit +20 ถ้ายังไม่มีและมีเวลาพอ', moveOn: 'กลับไป Sniper', optional: true },
  { className: 'Sniper', phase: 'Advanced final', goal: "ใช้ Hunter's Volley เป็น damage หลัก", moveOn: 'อยู่ Sniper ได้จนจบเกม' },
  { className: 'Bow Knight', phase: 'Master - ทางเลือก', goal: 'เพิ่ม mobility ถ้าฝึก Riding ทัน', moveOn: 'เลือกเฉพาะถ้าต้องการระยะเดินมากกว่า damage', optional: true },
], ['Recruit แล้วใช้งานง่ายมาก', 'Sniper เป็นคำตอบที่ไม่ซับซ้อน'])

const asheClassPath = classPath('ashe', ['Bow', 'Riding'], [
  { className: 'Fighter', phase: 'Beginner', goal: 'ฝึก Bow', moveOn: 'ไป Archer' },
  { className: 'Archer', phase: 'Intermediate', goal: 'Mastery: Hit +20', moveOn: 'ไป Sniper' },
  { className: 'Sniper', phase: 'Advanced', goal: "ใช้ Hunter's Volley", moveOn: 'อยู่ Sniper ต่อ หรือฝึก Riding เพื่อ Bow Knight' },
  { className: 'Bow Knight', phase: 'Master - ทางเลือก', goal: 'เดินไกลและยิงสนับสนุน', moveOn: 'ถ้า damage ตกให้กลับไป Sniper', optional: true },
], ['เหมาะเป็น optional slot ถ้าต้องการ Bow เพิ่ม'])

const lorenzClassPath = classPath('lorenz', ['Reason', 'Riding', 'Lance'], [
  { className: 'Monk', phase: 'Beginner', goal: 'ฝึก Reason', moveOn: 'ไป Mage' },
  { className: 'Mage', phase: 'Intermediate', goal: 'Mastery: Fiendish Blow', moveOn: 'ไป Warlock หรือ Paladin path ตามบทบาท' },
  { className: 'Warlock', phase: 'Advanced', goal: 'ใช้เวทช่วงกลางเกม', moveOn: 'ฝึก Riding ต่อเพื่อ Dark Knight' },
  { className: 'Dark Knight', phase: 'Master - ทางเลือก', goal: 'เวท + mobility', moveOn: 'ใช้เป็น optional slot ถ้าทีมขาด magic cavalry', optional: true },
], ['Fiendish Blow ก่อน Riding', 'เหมาะเป็นตัวเลือกมากกว่าตัวแบกหลัก'])

function roadmapFor(house: string, earlyGoals: string[]): RoadmapPhase[] {
  return [
    {
      id: 'ch1-3',
      title: 'Ch.1-3: ตั้งแกนทีม',
      summary: 'เติม Motivation และฝึก skill หลักของตัวแกนทีมก่อน',
      goals: [...earlyGoals, 'Explore เพื่อเติม Motivation และ Faculty Training'],
    },
    {
      id: 'ch4-6',
      title: 'Ch.4-6: เก็บ Mastery สำคัญ',
      summary: 'ช่วงนี้ให้เน้น skill จาก class intermediate ที่คุ้มที่สุด',
      goals: ['Brigand: Death Blow', 'Mage: Fiendish Blow', 'Archer: Hit +20', 'อย่ากระจาย EXP ไปตัวสำรองมากเกินไป'],
    },
    {
      id: 'ch7-9',
      title: 'Ch.7-9: เริ่มแยกบทบาท',
      summary: 'ให้แต่ละคนเริ่มเข้าทางของตัวเอง เช่น flier, healer, sniper หรือ cavalry',
      goals: ['เริ่มทำ Paralogue สำคัญ', 'ล็อกทีมหลัก 7-8 คน', 'เติม equipment ที่ใช้จริง'],
    },
    {
      id: 'ch10-12',
      title: 'Ch.10-12: เตรียมช่วงเปลี่ยนผ่าน',
      summary: `เตรียม Advanced/Master Class และ Support สำคัญของ ${house}`,
      goals: ['ดัน skill rank ที่ยังขาด', 'ซ่อม/อัปเกรดอาวุธ', 'save แยกก่อน mission ใหญ่'],
    },
    {
      id: 'post-timeskip',
      title: 'หลัง Timeskip',
      summary: 'ส่วนนี้ไม่ลงรายละเอียดเนื้อเรื่องเพื่อเลี่ยงสปอยล์',
      goals: ['ใช้ Final Class', 'ล็อกทีมหลัก', 'อย่ากระจาย EXP ไปตัวสำรองมากเกินไป'],
    },
  ]
}

function spoilerDetailsFor(house: string, routeName: string): SpoilerDetails {
  return {
    routeWarning:
      house === 'Black Eagles'
        ? 'Black Eagles มีทางแยกเนื้อเรื่องช่วงก่อน Timeskip ถ้าอยากไปสาย Edelgard ต้องคุย/ติดตาม event สำคัญของ Edelgard ให้ครบ และเลือกคำตอบที่สนับสนุนเธอเมื่อเกมถาม'
        : `${house} มีเส้นทางหลักชัดกว่า Black Eagles แต่ยังควร save แยกก่อน mission ใหญ่ช่วง Ch.11-12 เพื่อกันพลาด`,
    routes:
      house === 'Black Eagles'
        ? [
            { name: 'Crimson Flower', note: 'สายที่ตาม Edelgard เหมาะกับรอบแรกที่ตั้งใจเล่นบ้าน Black Eagles + Edelgard' },
            { name: 'Silver Snow', note: 'อีกทางของ Black Eagles ถ้าไม่ได้เลือกตาม Edelgard หรือพลาดเงื่อนไขสำคัญ' },
          ]
        : [{ name: routeName, note: `เส้นทางหลักของ ${house} เน้นทีมและตัวละครของบ้านนี้เป็นแกน` }],
    supportWarnings: [
      'ถ้าตั้งใจทำ ending คู่ ให้ดัน Support ของคู่นั้นตั้งแต่ก่อน Timeskip',
      'ก่อน mission ใหญ่ช่วง Ch.11-12 ให้ save แยกไว้ 1 ช่องเซฟ',
      'อย่าดัน Support กระจายเกินไปถ้าต้องการ ending เฉพาะคู่',
    ],
  }
}

function supportGuide(sSupport: SupportGuide['sSupport'], pairings: string[]): SupportGuide {
  return { sSupport, pairings }
}

function routeBuild(
  routeName: string,
  routeLabel: string,
  leaderId: CharacterId | undefined,
  recommendedFinalClass: string,
  buildPath: string[],
  fit: string,
  priorities: string[],
  beforeSplit: string[],
  cautions: string[],
): RouteEndingBuild {
  return {
    routeName,
    routeLabel,
    leaderId,
    recommendedFinalClass,
    buildPath,
    fit,
    priorities,
    beforeSplit,
    cautions,
  }
}

function checklistFor(items: Array<[string, string, CharacterId?]>): ChecklistItem[] {
  return items.map(([id, label, characterId]) => ({
    id,
    label,
    characterId,
    group: label.includes('Final') || label.includes('Bishop') || label.includes('Lord') ? 'Final Build' : 'Class Mastery',
  }))
}

export const houseGuides: HouseGuide[] = [
  {
    slug: 'black-eagles',
    title: gameTitle,
    subtitle: 'Black Eagles first playthrough',
    house: 'Black Eagles',
    shortHouse: 'Eagles',
    colorName: 'บ้านแดง',
    accent: '#b92335',
    heroTitle: 'มือถือข้างจอยสำหรับรอบแรกบ้านแดง',
    heroDescription: 'Team, Class, Gift, Tea Time และ Checklist อยู่ในที่เดียว เน้นอ่านเร็ว แตะง่าย และซ่อนข้อมูลเนื้อเรื่องสำคัญไว้ก่อน',
    spoilerNote: 'Black Eagles มีทางแยกเนื้อเรื่อง จึงซ่อนข้อมูลสำคัญไว้จนกว่าจะเปิด Spoilers on',
    primaryTeamIds: ['byleth', 'edelgard', 'hubert', 'petra', 'bernadetta', 'dorothea', 'linhardt', 'ferdinand'],
    optionalSlotIds: ['ferdinand', 'shamir', 'lysithea'],
    defaultOptionalSlot: 'ferdinand',
    characters: blackEaglesCharacters,
    classPaths: [...blackEaglesClassPaths, shamirClassPath, lysitheaClassPath],
    deployPriority: [
      { size: 'ลงได้ 5 คน', members: ['Byleth', 'Edelgard', 'Petra', 'Hubert', 'Linhardt'] },
      { size: 'ลงได้ 6 คน', members: ['เพิ่ม Bernadetta'] },
      { size: 'ลงได้ 7 คน', members: ['เพิ่ม Dorothea'] },
      { size: 'ลงได้ 8 คน', members: ['เพิ่ม Ferdinand เป็นค่าเริ่มต้น', 'หรือ Shamir/Lysithea ถ้า recruit แล้ว'] },
      { size: 'ลงได้ 10 คน', members: ['เพิ่ม Caspar', 'เพิ่มตัว recruit/support ตามแผน'] },
    ],
    roadmap: roadmapFor('Black Eagles', ['Byleth: Axe + Flying', 'Edelgard: Axe + Authority', 'Petra: Axe + Flying', 'Hubert: Reason']),
    routine: sharedRoutine,
    supports: supportGuide(
      [
        { name: 'Edelgard', note: 'เข้าธีมบ้านแดงมากที่สุด รายละเอียดที่สปอยล์จะอยู่ในโหมด Spoilers on' },
        { name: 'Dorothea', note: 'ตัวเลือก romance ที่ดีและไม่กดดันข้อมูลสปอยล์มาก' },
        { name: 'Petra', note: 'ตัวเลือกที่ดี ถ้าชอบสาย fast physical และธีม Brigid' },
      ],
      ['Byleth x Edelgard', 'Ferdinand x Dorothea', 'Petra x Caspar', 'Linhardt x Lysithea ถ้า recruit Lysithea แล้ว'],
    ),
    spoilerDetails: spoilerDetailsFor('Black Eagles', 'Crimson Flower / Silver Snow'),
    routeBuilds: [
      routeBuild(
        'Crimson Flower',
        'Edelgard route ending',
        'edelgard',
        'Wyvern Lord',
        ['Fighter', 'Brigand', 'Wyvern Rider', 'Wyvern Lord'],
        'เป็น build ที่แรงและเคลื่อนที่ดีที่สุดสำหรับ Edelgard ถ้าตั้งใจเล่นฉากจบสาย Edelgard จริงจัง',
        ['Axe', 'Flying', 'Authority', 'Death Blow จาก Brigand'],
        ['คุย/ตาม event สำคัญของ Edelgard ให้ครบก่อน route split', 'Save แยกก่อน mission ใหญ่ช่วง Ch.11-12', 'เริ่มฝึก Flying ตั้งแต่กลางเกมถ้าจะไป Wyvern Lord'],
        ['Emperor เข้าธีมและง่ายกว่า แต่ mobility ต่ำกว่า', 'ถ้าไม่อยากสปอยล์ตัวเอง ให้ดูแค่เป้าหมาย Axe + Flying ไว้ก่อน'],
      ),
      routeBuild(
        'Silver Snow',
        'Black Eagles alternate ending',
        undefined,
        'ไม่ใช้ Edelgard เป็นหัวหน้าทีมท้ายเกม',
        ['Byleth: Fighter', 'Brigand', 'Wyvern Rider', 'Wyvern Lord'],
        'สายนี้ไม่ใช่ฉากจบหัวหน้าบ้านแบบ Edelgard ดังนั้นอย่าวางแผนท้ายเกมโดยฝาก role หลักไว้กับ Edelgard',
        ['Byleth เป็นแกน', 'Petra หรือ Ferdinand/Shamir เป็น physical carry', 'Linhardt/Dorothea คุม magic utility'],
        ['Save แยกก่อน route split', 'ถ้ายังไม่แน่ใจ route อย่าทุ่ม resource เฉพาะ Edelgard มากเกินไป'],
        ['ข้อมูลนี้เป็นสปอยล์ระดับ route availability', 'ถ้าตั้งใจ romance/ending กับ Edelgard ให้ระวังว่า route นี้ไม่ใช่เป้าหมายนั้น'],
      ),
    ],
    gifts: [
      gift('edelgard', ['Armored Bear Stuffy', 'Monarch Studies Book', 'Board Game']),
      gift('hubert', ['Coffee Beans', 'Board Game', 'The History of Fodlan']),
      gift('petra', ['Hunting Dagger', 'Exotic Spices', 'Smoked Meat']),
      gift('dorothea', ['Rose', 'Stylish Hair Clip', 'Gemstone Beads']),
      gift('linhardt', ['Fishing Float', 'Book of Crest Designs']),
      gift('bernadetta', ['Watering Can', 'Pitcher Plant', 'Dapper Handkerchief']),
      gift('ferdinand', ['Riding Boots', 'Whetstone', 'Tea Leaves']),
    ],
    teaTopics: [
      gift('edelgard', ['Future plans', 'The monastery', "Fodlan's future"]),
      gift('dorothea', ['Romance', 'Fashion', 'The opera']),
      gift('petra', ['Training', 'Brigid', 'Swimming']),
      gift('hubert', ['Strategy', 'Edelgard', 'Monastery security']),
      gift('linhardt', ['Crests', 'Research', 'Sleeping']),
      gift('bernadetta', ['Plants', 'Hobbies', 'Quiet places']),
    ],
    checklist: checklistFor([
      ['be-byleth-death-blow', 'Byleth ได้ Death Blow', 'byleth'],
      ['be-byleth-hit-20', 'Byleth ได้ Hit +20', 'byleth'],
      ['be-petra-death-blow', 'Petra ได้ Death Blow', 'petra'],
      ['be-petra-darting-blow', 'Petra ได้ Darting Blow', 'petra'],
      ['be-hubert-fiendish-blow', 'Hubert ได้ Fiendish Blow', 'hubert'],
      ['be-dorothea-fiendish-blow', 'Dorothea ได้ Fiendish Blow', 'dorothea'],
      ['be-bernadetta-hit-20', 'Bernadetta ได้ Hit +20', 'bernadetta'],
      ['be-linhardt-bishop', 'Linhardt ได้ Bishop', 'linhardt'],
      ['be-edelgard-death-blow', 'Edelgard ได้ Death Blow', 'edelgard'],
      ['be-route-save', 'Save แยกก่อน route split บ้านแดง', 'edelgard'],
      ['be-edelgard-route-build', 'ถ้าเลือก Crimson Flower: Edelgard พร้อม Wyvern Lord path', 'edelgard'],
    ]),
  },
  {
    slug: 'blue-lions',
    title: gameTitle,
    subtitle: 'Blue Lions first playthrough',
    house: 'Blue Lions',
    shortHouse: 'Lions',
    colorName: 'บ้านน้ำเงิน',
    accent: '#2f5fba',
    heroTitle: 'มือถือข้างจอยสำหรับรอบแรกบ้านน้ำเงิน',
    heroDescription: 'เน้นทีมที่อ่านง่าย: Dimitri เป็นแกน, Mercedes เป็น healer, Felix/Sylvain/Ingrid เป็นตัวทำเกม',
    spoilerNote: 'Blue Lions มีเส้นทางหลักชัดกว่า แต่ยังซ่อนข้อมูลหลัง Timeskip ไว้ก่อน',
    primaryTeamIds: ['byleth', 'dimitri', 'dedue', 'felix', 'mercedes', 'sylvain', 'ingrid', 'annette'],
    optionalSlotIds: ['annette', 'ashe', 'shamir'],
    defaultOptionalSlot: 'annette',
    characters: blueLionsCharacters,
    classPaths: [...blueLionsClassPaths, asheClassPath, shamirClassPath],
    deployPriority: [
      { size: 'ลงได้ 5 คน', members: ['Byleth', 'Dimitri', 'Felix', 'Mercedes', 'Dedue'] },
      { size: 'ลงได้ 6 คน', members: ['เพิ่ม Sylvain'] },
      { size: 'ลงได้ 7 คน', members: ['เพิ่ม Ingrid'] },
      { size: 'ลงได้ 8 คน', members: ['เพิ่ม Annette เป็นค่าเริ่มต้น', 'หรือ Ashe/Shamir ถ้าต้องการ Bow เพิ่ม'] },
      { size: 'ลงได้ 10 คน', members: ['เพิ่ม Ashe', 'เพิ่ม recruit/support ตามแผน'] },
    ],
    roadmap: roadmapFor('Blue Lions', ['Byleth: Axe + Flying', 'Dimitri: Lance + Authority', 'Felix: Brawling หรือ Bow', 'Mercedes: Faith']),
    routine: sharedRoutine,
    supports: supportGuide(
      [
        { name: 'Mercedes', note: 'ตัวเลือกปลอดภัย อ่านง่าย และเข้ากับทีม Blue Lions' },
        { name: 'Ingrid', note: 'เหมาะถ้าชอบ flier และธีมอัศวิน' },
        { name: 'Annette', note: 'ตัวเลือกสดใส ใช้คู่กับทีมบ้านน้ำเงินได้ดี' },
      ],
      ['Dimitri x Dedue', 'Felix x Sylvain', 'Annette x Mercedes', 'Ashe x Ingrid'],
    ),
    spoilerDetails: spoilerDetailsFor('Blue Lions', 'Azure Moon'),
    routeBuilds: [
      routeBuild(
        'Azure Moon',
        'Dimitri route ending',
        'dimitri',
        'Great Lord',
        ['Soldier', 'Brigand', 'Cavalier หรือ Lord class', 'Great Lord'],
        'Great Lord เข้ากับ route ending ของ Dimitri ที่สุดและใช้งานง่ายในรอบแรก โดยยังเก็บ Death Blow เพื่อให้ damage ไม่ตก',
        ['Lance', 'Authority', 'Death Blow จาก Brigand', 'Battalion/Authority ดี ๆ'],
        ['ดัน Lance + Authority ต่อเนื่อง', 'เก็บ Death Blow ก่อนล็อกเป็น class เฉพาะ', 'Save แยกก่อน mission ใหญ่ช่วง Ch.11-12'],
        ['Paladin เดินไกลกว่าแต่ไม่เข้าธีมฉากจบเท่า Great Lord', 'อย่ากระจาย training ไปหลาย weapon เกินจำเป็น'],
      ),
    ],
    gifts: [
      gift('dimitri', ['Training Weight', 'Whetstone', 'Ceremonial Sword']),
      gift('dedue', ['Watering Can', 'Fishing Float', 'Exotic Spices']),
      gift('felix', ['Hunting Dagger', 'Training Weight', 'Smoked Meat']),
      gift('mercedes', ['Goddess Statuette', 'Tasty Baked Treat', 'Gemstone Beads']),
      gift('sylvain', ['Board Game', 'Dapper Handkerchief', 'Landscape Painting']),
      gift('ingrid', ['Riding Boots', 'Smoked Meat', 'Legends of Chivalry']),
      gift('annette', ['Arithmetic Textbook', 'Book of Sheet Music', 'Stylish Hair Clip']),
    ],
    teaTopics: [
      gift('dimitri', ['Training', 'The future', 'Monastery life']),
      gift('felix', ['Training', 'Sword technique', 'Strong battalions']),
      gift('mercedes', ['Baking', 'The goddess', 'Family']),
      gift('ingrid', ['Knights', 'Food', 'Training']),
      gift('annette', ['School days', 'Music', 'Cooking']),
    ],
    checklist: checklistFor([
      ['bl-byleth-death-blow', 'Byleth ได้ Death Blow', 'byleth'],
      ['bl-dimitri-death-blow', 'Dimitri ได้ Death Blow', 'dimitri'],
      ['bl-felix-death-blow', 'Felix ได้ Death Blow', 'felix'],
      ['bl-felix-hit-20', 'Felix ได้ Hit +20 ถ้าเล่น Bow', 'felix'],
      ['bl-mercedes-bishop', 'Mercedes ได้ Bishop', 'mercedes'],
      ['bl-ingrid-darting-blow', 'Ingrid ได้ Darting Blow', 'ingrid'],
      ['bl-sylvain-death-blow', 'Sylvain ได้ Death Blow', 'sylvain'],
      ['bl-annette-fiendish-blow', 'Annette ได้ Fiendish Blow', 'annette'],
      ['bl-dimitri-route-build', 'Azure Moon: Dimitri พร้อม Great Lord path', 'dimitri'],
    ]),
  },
  {
    slug: 'golden-deer',
    title: gameTitle,
    subtitle: 'Golden Deer first playthrough',
    house: 'Golden Deer',
    shortHouse: 'Deer',
    colorName: 'บ้านเหลือง',
    accent: '#d7b56d',
    heroTitle: 'มือถือข้างจอยสำหรับรอบแรกบ้านเหลือง',
    heroDescription: 'เน้นความยืดหยุ่น: Claude คุมแผนที่, Lysithea burst เวท, Hilda เป็น flier, Marianne เป็น healer',
    spoilerNote: 'Golden Deer เหมาะกับรอบที่อยากเข้าใจโลกของเกมมากขึ้น แต่ยังซ่อนข้อมูลท้ายเกมไว้ก่อน',
    primaryTeamIds: ['byleth', 'claude', 'hilda', 'lysithea', 'marianne', 'leonie', 'raphael', 'ignatz'],
    optionalSlotIds: ['ignatz', 'lorenz', 'shamir'],
    defaultOptionalSlot: 'ignatz',
    characters: goldenDeerCharacters,
    classPaths: [...goldenDeerClassPaths, lorenzClassPath, shamirClassPath],
    deployPriority: [
      { size: 'ลงได้ 5 คน', members: ['Byleth', 'Claude', 'Hilda', 'Lysithea', 'Marianne'] },
      { size: 'ลงได้ 6 คน', members: ['เพิ่ม Leonie'] },
      { size: 'ลงได้ 7 คน', members: ['เพิ่ม Raphael'] },
      { size: 'ลงได้ 8 คน', members: ['เพิ่ม Ignatz เป็นค่าเริ่มต้น', 'หรือ Lorenz/Shamir ตามบทบาทที่ขาด'] },
      { size: 'ลงได้ 10 คน', members: ['เพิ่ม Lorenz', 'เพิ่ม recruit/support ตามแผน'] },
    ],
    roadmap: roadmapFor('Golden Deer', ['Byleth: Axe + Flying', 'Claude: Bow + Authority', 'Hilda: Axe + Flying', 'Lysithea: Reason + Faith']),
    routine: sharedRoutine,
    supports: supportGuide(
      [
        { name: 'Marianne', note: 'ตัวเลือก romance ที่นุ่มและเข้ากับทีมบ้านเหลือง' },
        { name: 'Lysithea', note: 'เหมาะถ้าชอบ mage ดาเมจสูงและอยากดัน Support จริงจัง' },
        { name: 'Hilda', note: 'ตัวเลือกสาย physical/flier ที่เข้ากับทีมหลัก' },
      ],
      ['Claude x Hilda', 'Lysithea x Lorenz', 'Marianne x Ignatz', 'Raphael x Leonie'],
    ),
    spoilerDetails: spoilerDetailsFor('Golden Deer', 'Verdant Wind'),
    routeBuilds: [
      routeBuild(
        'Verdant Wind',
        'Claude route ending',
        'claude',
        'Barbarossa',
        ['Fighter', 'Archer', 'Brigand ทางเลือก', 'Wyvern Master', 'Barbarossa'],
        'Barbarossa เป็นคำตอบที่ดีที่สุดสำหรับฉากจบ Claude เพราะได้ Bow + Flying + mobility โดยไม่ต้องฝึกนอกทางมาก',
        ['Bow', 'Authority', 'Hit +20 จาก Archer', 'Death Blow ถ้ามีเวลาพอ'],
        ['ดัน Bow + Authority เป็นหลัก', 'เก็บ Hit +20 ก่อนเข้าช่วงกลางเกม', 'Save แยกก่อน mission ใหญ่ช่วง Ch.11-12'],
        ['Brigand/Death Blow เป็นทางเลือก ถ้ารอบแรก tempo ตึงให้ข้ามได้', 'อย่าฝึก Riding ให้ Claude ถ้าเป้าหมายคือ route ending นี้'],
      ),
    ],
    gifts: [
      gift('claude', ['Board Game', 'Exotic Spices', 'Riding Boots']),
      gift('hilda', ['Stylish Hair Clip', 'Gemstone Beads', 'Dapper Handkerchief']),
      gift('lysithea', ['Tasty Baked Treat', 'Arithmetic Textbook', 'Book of Crest Designs']),
      gift('marianne', ['Goddess Statuette', 'Dapper Handkerchief', 'Lily']),
      gift('leonie', ['Hunting Dagger', 'Fishing Float', 'Training Weight']),
      gift('raphael', ['Smoked Meat', 'Training Weight', 'Tasty Baked Treat']),
      gift('ignatz', ['Ancient Coin', 'Landscape Painting', 'Goddess Statuette']),
      gift('lorenz', ['Rose', 'Tea Leaves', 'Book of Sheet Music']),
    ],
    teaTopics: [
      gift('claude', ['Schemes', 'Travel', 'The future']),
      gift('hilda', ['Fashion', 'Friends', 'Accessories']),
      gift('lysithea', ['Sweets', 'Research', 'Crests']),
      gift('marianne', ['Animals', 'The goddess', 'Quiet places']),
      gift('leonie', ['Training', 'Saving money', 'Jeralt']),
    ],
    checklist: checklistFor([
      ['gd-byleth-death-blow', 'Byleth ได้ Death Blow', 'byleth'],
      ['gd-claude-hit-20', 'Claude ได้ Hit +20', 'claude'],
      ['gd-hilda-death-blow', 'Hilda ได้ Death Blow', 'hilda'],
      ['gd-hilda-flying', 'Hilda พร้อมเข้า Wyvern Rider', 'hilda'],
      ['gd-lysithea-fiendish-blow', 'Lysithea ได้ Fiendish Blow', 'lysithea'],
      ['gd-marianne-bishop', 'Marianne ได้ Bishop', 'marianne'],
      ['gd-leonie-hit-20', 'Leonie ได้ Hit +20', 'leonie'],
      ['gd-raphael-death-blow', 'Raphael ได้ Death Blow', 'raphael'],
      ['gd-claude-route-build', 'Verdant Wind: Claude พร้อม Barbarossa path', 'claude'],
    ]),
  },
]

export const defaultGuide = houseGuides[0]

export function findGuide(slug: string) {
  return houseGuides.find((guide) => guide.slug === slug) ?? defaultGuide
}

export function findCharacter(guide: HouseGuide, id: CharacterId) {
  return guide.characters.find((character) => character.id === id)
}

export function equipmentFor(guide: HouseGuide) {
  return guide.characters
    .filter((character) => guide.primaryTeamIds.includes(character.id))
    .map((character) => ({
      characterId: character.id,
      items: character.equipment,
      notes: character.role,
    }))
}
