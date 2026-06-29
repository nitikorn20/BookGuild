import type {
  Character,
  CharacterId,
  ChecklistItem,
  ClassPath,
  GuideItem,
  RoadmapPhase,
  RoutineWeek,
} from '../../types'
import { assetPath } from '../../utils/assetPath'

export const gameGuide = {
  slug: 'fire-emblem-three-houses',
  title: 'Fire Emblem: Three Houses',
  subtitle: 'Black Eagles first playthrough',
  house: 'Black Eagles',
  theme: 'Crimson, gold, dark academy',
  spoilerNote:
    'ตั้งค่าเริ่มต้นเป็นคำแนะนำแบบไม่สปอยล์สำหรับผู้เล่นใหม่ ข้อมูล route-specific ให้เปิดเองเมื่อพร้อม',
}

export const primaryTeamIds: CharacterId[] = [
  'byleth',
  'edelgard',
  'hubert',
  'petra',
  'bernadetta',
  'dorothea',
  'linhardt',
  'ferdinand',
]

export const optionalSlotIds: CharacterId[] = ['ferdinand', 'shamir', 'lysithea']

export const characters: Character[] = [
  {
    id: 'byleth',
    name: 'Male Byleth',
    shortName: 'Byleth',
    initials: 'BY',
    role: 'Frontline carry / flexible physical unit',
    finalClass: 'Wyvern Lord',
    skills: ['Death Blow', 'Hit +20', 'Authority', 'Axe Prowess'],
    deployPriority: 'Core 5',
    equipment: ['Sword of the Creator', 'Killer Axe+', 'Iron Axe+', 'March Ring'],
    focus: ['Axe', 'Flying', 'Authority'],
    image: assetPath('assets/characters/byleth.svg'),
    tags: ['Core', 'Player unit', 'Physical'],
  },
  {
    id: 'edelgard',
    name: 'Edelgard',
    shortName: 'Edelgard',
    initials: 'ED',
    role: 'Main lord / high power axe unit',
    finalClass: 'Emperor or Wyvern Lord',
    skills: ['Death Blow', 'Authority', 'Axe Prowess'],
    deployPriority: 'Core 5',
    equipment: ['Aymr', 'Killer Axe+', 'Brave Axe', 'Accuracy Ring'],
    focus: ['Axe', 'Authority', 'Flying if Wyvern'],
    image: assetPath('assets/characters/edelgard.svg'),
    tags: ['Core', 'Lord', 'Physical'],
  },
  {
    id: 'hubert',
    name: 'Hubert',
    shortName: 'Hubert',
    initials: 'HU',
    role: 'Dark magic nuke / debuff support',
    finalClass: 'Dark Knight',
    skills: ['Fiendish Blow', 'Reason Prowess', 'Black Magic Range +1'],
    deployPriority: 'Core 5',
    equipment: ['Magic Staff', 'Accuracy Ring'],
    focus: ['Reason', 'Riding'],
    image: assetPath('assets/characters/hubert.svg'),
    tags: ['Core', 'Magic', 'Black Eagles'],
  },
  {
    id: 'petra',
    name: 'Petra',
    shortName: 'Petra',
    initials: 'PE',
    role: 'Fast dodge striker / crit unit',
    finalClass: 'Wyvern Lord',
    skills: ['Death Blow', 'Darting Blow', 'Alert Stance', 'Axe Prowess'],
    deployPriority: 'Core 5',
    equipment: ['Killer Axe+', 'Killer Bow+', 'Evasion Ring'],
    focus: ['Axe', 'Flying'],
    image: assetPath('assets/characters/petra.svg'),
    tags: ['Core', 'Speed', 'Physical'],
  },
  {
    id: 'bernadetta',
    name: 'Bernadetta',
    shortName: 'Bernadetta',
    initials: 'BE',
    role: 'Bow damage / safe chip / boss control',
    finalClass: 'Bow Knight',
    skills: ['Hit +20', "Hunter's Volley", 'Bow Prowess'],
    deployPriority: 'Deploy 6+',
    equipment: ['Killer Bow+', 'Brave Bow', 'Accuracy Ring'],
    focus: ['Bow', 'Riding'],
    image: assetPath('assets/characters/bernadetta.svg'),
    tags: ['Core', 'Bow', 'Utility'],
  },
  {
    id: 'dorothea',
    name: 'Dorothea',
    shortName: 'Dorothea',
    initials: 'DO',
    role: 'Magic utility / linked attacks / backup heal',
    finalClass: 'Gremory',
    skills: ['Fiendish Blow', 'Reason Prowess', 'Faith utility'],
    deployPriority: 'Deploy 7+',
    equipment: ['Magic Staff', 'March Ring'],
    focus: ['Reason', 'Faith'],
    image: assetPath('assets/characters/dorothea.svg'),
    tags: ['Core', 'Magic', 'Support'],
  },
  {
    id: 'linhardt',
    name: 'Linhardt',
    shortName: 'Linhardt',
    initials: 'LI',
    role: 'Primary healer / warp utility',
    finalClass: 'Bishop',
    skills: ['Faith Prowess', 'White Magic Heal +10', 'Physic'],
    deployPriority: 'Core 5',
    equipment: ['Healing Staff', 'March Ring'],
    focus: ['Faith'],
    image: assetPath('assets/characters/linhardt.svg'),
    tags: ['Core', 'Healer', 'Utility'],
  },
  {
    id: 'ferdinand',
    name: 'Ferdinand',
    shortName: 'Ferdinand',
    initials: 'FE',
    role: 'Reliable physical flex / cavalry or wyvern',
    finalClass: 'Paladin, Great Knight, or Wyvern Lord',
    skills: ['Death Blow', 'Lance Prowess', 'Movement +1 if possible'],
    deployPriority: 'Default slot 8',
    equipment: ['Lance+', 'Killer Lance+', 'Shield or Evasion Ring'],
    focus: ['Lance', 'Riding', 'Axe'],
    image: assetPath('assets/characters/ferdinand.svg'),
    tags: ['Default slot 8', 'Physical', 'Black Eagles'],
  },
  {
    id: 'shamir',
    name: 'Shamir',
    shortName: 'Shamir',
    initials: 'SH',
    role: 'Low-maintenance archer recruit',
    finalClass: 'Sniper or Bow Knight',
    skills: ['Hit +20', "Hunter's Volley", 'Bow Prowess'],
    deployPriority: 'Optional slot 8',
    equipment: ['Killer Bow+', 'Brave Bow', 'Accuracy Ring'],
    focus: ['Bow', 'Authority', 'Riding if Bow Knight'],
    image: assetPath('assets/characters/shamir.svg'),
    tags: ['Optional recruit', 'Bow', 'Low investment'],
  },
  {
    id: 'lysithea',
    name: 'Lysithea',
    shortName: 'Lysithea',
    initials: 'LY',
    role: 'High burst magic recruit',
    finalClass: 'Gremory',
    skills: ['Fiendish Blow', 'Reason Prowess', 'Faith utility'],
    deployPriority: 'Optional slot 8',
    equipment: ['Magic Staff', 'Accuracy Ring'],
    focus: ['Reason', 'Faith'],
    image: assetPath('assets/characters/lysithea.svg'),
    tags: ['Optional recruit', 'Magic', 'High investment'],
  },
  {
    id: 'caspar',
    name: 'Caspar',
    shortName: 'Caspar',
    initials: 'CA',
    role: 'Backup brawler / axe unit',
    finalClass: 'War Master',
    skills: ['Death Blow', 'Brawling Prowess', 'Axe Prowess'],
    deployPriority: 'Deploy 10 or support slot',
    equipment: ['Gauntlets+', 'Killer Axe+'],
    focus: ['Axe', 'Brawling'],
    image: assetPath('assets/characters/caspar.svg'),
    tags: ['Bench option', 'Physical', 'Black Eagles'],
  },
]

export const classPaths: ClassPath[] = [
  {
    characterId: 'byleth',
    path: ['Commoner', 'Fighter', 'Brigand', 'Archer', 'Wyvern Rider', 'Wyvern Lord'],
    steps: [
      { className: 'Commoner', phase: 'Start', goal: 'ใช้เป็นฐานก่อนสอบ beginner', moveOn: 'เมื่อถึง level และ skill พอสอบ Fighter' },
      { className: 'Fighter', phase: 'Beginner', goal: 'ฝึก Axe เป็นหลัก', moveOn: 'ไป Brigand เพื่อเก็บ Death Blow' },
      { className: 'Brigand', phase: 'Intermediate', goal: 'Mastery: Death Blow', moveOn: 'เมื่อได้ Death Blow แล้วค่อยแวะ Archer' },
      { className: 'Archer', phase: 'Intermediate', goal: 'Mastery: Hit +20', moveOn: 'เมื่อได้ Hit +20 หรือทีมต้องการบินเร็วให้ไป Wyvern Rider', optional: true },
      { className: 'Wyvern Rider', phase: 'Advanced', goal: 'เริ่มใช้งานเป็น flying carry', moveOn: 'ฝึก Axe + Flying ต่อเพื่อสอบ Wyvern Lord' },
      { className: 'Wyvern Lord', phase: 'Master', goal: 'Final class', moveOn: 'ล็อกเป็นตัวหลักช่วงท้ายเกม' },
    ],
    focus: ['Axe', 'Flying', 'Authority'],
    notes: ['เก็บ Death Blow จาก Brigand', 'เก็บ Hit +20 จาก Archer ถ้ามีเวลา'],
  },
  {
    characterId: 'edelgard',
    path: ['Fighter', 'Brigand', 'Armored Knight or Wyvern Rider', 'Emperor or Wyvern Lord'],
    steps: [
      { className: 'Fighter', phase: 'Beginner', goal: 'ฝึก Axe + Authority', moveOn: 'ไป Brigand ให้เร็วเพื่อ Death Blow' },
      { className: 'Brigand', phase: 'Intermediate', goal: 'Mastery: Death Blow', moveOn: 'หลังได้ Death Blow เลือกสายกลางเกม' },
      { className: 'Armored Knight', phase: 'Intermediate option', goal: 'ทางเลือกถ้าอยากเล่นธีม lord/tank', moveOn: 'ไป Emperor เมื่อ route เปิดให้ใช้', optional: true },
      { className: 'Wyvern Rider', phase: 'Advanced option', goal: 'ทางเลือก mobility สูง', moveOn: 'ดัน Flying ต่อไป Wyvern Lord', optional: true },
      { className: 'Emperor / Wyvern Lord', phase: 'Final', goal: 'เลือกตามสไตล์: ธีม vs mobility', moveOn: 'ล็อก equipment และ battalion ให้เหมาะ' },
    ],
    focus: ['Axe', 'Authority', 'Flying if Wyvern'],
    notes: ['Death Blow สำคัญมาก', 'ถ้าอยากเคลื่อนที่ไวให้ดัน Flying เร็วขึ้น'],
  },
  {
    characterId: 'petra',
    path: ['Fighter', 'Brigand', 'Pegasus Knight', 'Wyvern Rider', 'Wyvern Lord'],
    steps: [
      { className: 'Fighter', phase: 'Beginner', goal: 'ฝึก Axe + Flying', moveOn: 'ไป Brigand ก่อนเพื่อ Death Blow' },
      { className: 'Brigand', phase: 'Intermediate', goal: 'Mastery: Death Blow', moveOn: 'ได้ Death Blow แล้วแวะ Pegasus Knight' },
      { className: 'Pegasus Knight', phase: 'Intermediate', goal: 'Mastery: Darting Blow', moveOn: 'ได้ Darting Blow แล้วไป Wyvern Rider' },
      { className: 'Wyvern Rider', phase: 'Advanced', goal: 'เริ่มเป็น dodge/crit flier', moveOn: 'ฝึก Axe + Flying เพื่อ Wyvern Lord' },
      { className: 'Wyvern Lord', phase: 'Master', goal: 'Final class', moveOn: 'ใส่ Evasion Ring หรือ Killer weapon ตามแผน' },
    ],
    focus: ['Axe', 'Flying'],
    notes: ['Death Blow + Darting Blow ทำให้ช่วงกลางเกมลื่นขึ้น', 'เหมาะกับบทบาท dodge/crit'],
  },
  {
    characterId: 'hubert',
    path: ['Monk', 'Mage', 'Warlock or Dark Bishop', 'Dark Knight'],
    steps: [
      { className: 'Monk', phase: 'Beginner', goal: 'ฝึก Reason', moveOn: 'ไป Mage เพื่อ Fiendish Blow' },
      { className: 'Mage', phase: 'Intermediate', goal: 'Mastery: Fiendish Blow', moveOn: 'เมื่อได้แล้วไป Warlock หรือ Dark Bishop' },
      { className: 'Warlock / Dark Bishop', phase: 'Advanced', goal: 'เพิ่มพลังเวทและ utility', moveOn: 'ค่อย ๆ ดัน Riding ไป Dark Knight' },
      { className: 'Dark Knight', phase: 'Master', goal: 'Final class', moveOn: 'ใช้ mobility ช่วยยิงเวทจากตำแหน่งปลอดภัย' },
    ],
    focus: ['Reason', 'Riding'],
    notes: ['Fiendish Blow คือเป้าหมายหลัก', 'Riding ให้ค่อย ๆ ดันระหว่างทาง'],
  },
  {
    characterId: 'dorothea',
    path: ['Monk', 'Mage', 'Warlock', 'Gremory'],
    steps: [
      { className: 'Monk', phase: 'Beginner', goal: 'ฝึก Reason + Faith', moveOn: 'ไป Mage เพื่อ Fiendish Blow' },
      { className: 'Mage', phase: 'Intermediate', goal: 'Mastery: Fiendish Blow', moveOn: 'เมื่อได้แล้วไป Warlock' },
      { className: 'Warlock', phase: 'Advanced', goal: 'เพิ่ม damage และ spell uses', moveOn: 'ฝึก Reason + Faith เพื่อ Gremory' },
      { className: 'Gremory', phase: 'Master', goal: 'Final class', moveOn: 'ใช้เป็น magic utility / linked attacks' },
    ],
    focus: ['Reason', 'Faith'],
    notes: ['Fiendish Blow ก่อน', 'Faith ช่วยให้ utility ดีขึ้น'],
  },
  {
    characterId: 'bernadetta',
    path: ['Fighter', 'Archer', 'Sniper', 'Bow Knight'],
    steps: [
      { className: 'Fighter', phase: 'Beginner', goal: 'ฝึก Bow', moveOn: 'ไป Archer เพื่อ Hit +20' },
      { className: 'Archer', phase: 'Intermediate', goal: 'Mastery: Hit +20', moveOn: 'เมื่อได้แล้วไป Sniper' },
      { className: 'Sniper', phase: 'Advanced', goal: "ใช้ Hunter's Volley เป็นจุดพลังหลัก", moveOn: 'ถ้าต้องการ mobility ให้ดัน Riding ไป Bow Knight' },
      { className: 'Bow Knight', phase: 'Master option', goal: 'Final mobility option', moveOn: 'ถ้า Sniper ยิงแรงกว่าอยู่ Sniper ต่อก็ได้', optional: true },
    ],
    focus: ['Bow', 'Riding'],
    notes: ['Hit +20 ทำให้ยิงนิ่งขึ้น', "Sniper มี Hunter's Volley ที่ใช้ได้นาน"],
  },
  {
    characterId: 'linhardt',
    path: ['Monk', 'Priest', 'Bishop'],
    steps: [
      { className: 'Monk', phase: 'Beginner', goal: 'ฝึก Faith', moveOn: 'ไป Priest เมื่อพร้อม' },
      { className: 'Priest', phase: 'Intermediate', goal: 'เพิ่ม healing reliability', moveOn: 'ดัน Faith เพื่อ Bishop' },
      { className: 'Bishop', phase: 'Advanced final', goal: 'Final role: Heal / Physic / Warp', moveOn: 'ไม่ต้องกระจายหลายสาย' },
    ],
    focus: ['Faith'],
    notes: ['ไม่ต้องกระจายหลายสาย', 'ให้ทำหน้าที่ heal/Physic/Warp ให้มั่นคง'],
  },
  {
    characterId: 'ferdinand',
    path: ['Soldier or Fighter', 'Brigand', 'Cavalier', 'Paladin or Great Knight or Wyvern Lord'],
    steps: [
      { className: 'Soldier / Fighter', phase: 'Beginner', goal: 'ฝึก Lance + Riding หรือ Axe ตามสาย', moveOn: 'ไป Brigand เพื่อ Death Blow' },
      { className: 'Brigand', phase: 'Intermediate', goal: 'Mastery: Death Blow', moveOn: 'หลังได้แล้วเลือก cavalry หรือ wyvern' },
      { className: 'Cavalier', phase: 'Intermediate option', goal: 'ทางสาย riding ใช้ง่าย', moveOn: 'ไป Paladin หรือ Great Knight', optional: true },
      { className: 'Paladin / Great Knight', phase: 'Advanced final option', goal: 'สาย cavalry ใช้งบไม่สูง', moveOn: 'ใช้เป็น slot 8 ที่มั่นคง', optional: true },
      { className: 'Wyvern Lord', phase: 'Master option', goal: 'สาย mobility สูงถ้ามีเวลาฝึก Flying', moveOn: 'เลือกทางนี้ถ้าทีมต้องการ flier เพิ่ม', optional: true },
    ],
    focus: ['Lance', 'Riding', 'Axe'],
    notes: ['เป็น slot 8 ที่ลงตัวสุดสำหรับรอบแรก', 'ถ้าทีมขาด mobility ให้ไป cavalry/wyvern'],
  },
]

export const deployPriority = [
  { size: '5 units', members: ['Byleth', 'Edelgard', 'Petra', 'Hubert', 'Linhardt'] },
  { size: '6 units', members: ['+ Bernadetta'] },
  { size: '7 units', members: ['+ Dorothea'] },
  { size: '8 units', members: ['+ Ferdinand as default', 'or Shamir/Lysithea if recruited'] },
  { size: '10 units', members: ['+ Caspar', '+ recruit/support unit'] },
]

export const roadmap: RoadmapPhase[] = [
  {
    id: 'ch1-3',
    title: 'Ch.1-3: ตั้งแกนทีม',
    summary: 'โฟกัส motivation, Faculty Training, และเริ่มวางสายหลักของทีม',
    goals: [
      'Byleth: Axe + Flying',
      'Edelgard: Axe + Authority',
      'Petra: Axe + Flying',
      'Hubert: Reason',
      'Explore เพื่อเติม Motivation และ Faculty Training',
    ],
  },
  {
    id: 'ch4-6',
    title: 'Ch.4-6: Mastery phase',
    summary: 'เริ่มเก็บ class mastery สำคัญก่อนขยับไปสายกลางเกม',
    goals: ['Brigand: Death Blow', 'Mage: Fiendish Blow', 'Archer: Hit +20', 'ลด EXP ที่กระจายไปตัวสำรอง'],
  },
  {
    id: 'ch7-9',
    title: 'Ch.7-9: Specialize',
    summary: 'เริ่มให้แต่ละคนเข้าบทบาทที่ชัดขึ้น และทำ paralogue ที่สำคัญเมื่อพร้อม',
    goals: ['Petra เข้า Pegasus Knight', 'Bernadetta เข้า Sniper', 'เริ่มทำ Paralogue สำคัญ', 'คุมทีมหลัก 7-8 คน'],
  },
  {
    id: 'ch10-12',
    title: 'Ch.10-12: เตรียม Advanced/Master',
    summary: 'ดัน skill rank, support, และ equipment ก่อนช่วงสำคัญของเกม',
    goals: ['เตรียม Advanced/Master Class', 'เร่ง Support คู่ที่ต้องการ', 'ซ่อม/อัปเกรดอาวุธ', 'เก็บ ring/staff ให้ตัวหลัก'],
  },
  {
    id: 'post-timeskip',
    title: 'After Timeskip',
    summary: 'ส่วนนี้ไม่ลงรายละเอียดเนื้อเรื่องเพื่อเลี่ยงสปอยล์',
    goals: ['ใช้ Final Class', 'ล็อกทีมหลัก 7-8 คน', 'อย่ากระจาย EXP ไปตัวสำรองมากเกินไป', 'เปิด route-specific notes เมื่อพร้อม'],
  },
]

export const routine: RoutineWeek[] = [
  {
    id: 'week-1',
    title: 'Week 1: Explore',
    tasks: [
      'กินข้าวกับทีมหลัก 2 รอบ',
      'Faculty Training ให้ Byleth: Axe + Flying',
      'Gift ให้คนที่ใช้จริงหรือคู่ที่ต้องการ',
      'ปลูกผัก / เก็บของ / คุย Support',
    ],
  },
  {
    id: 'week-2',
    title: 'Week 2: Battle',
    tasks: [
      'Auxiliary Battle เพื่อเก็บ Class Mastery',
      'ให้คนที่ยังไม่ Master Brigand/Mage/Archer ลงบ่อย',
      'ลดตัวสำรองถ้า EXP กระจาย',
    ],
  },
  {
    id: 'week-3',
    title: 'Week 3: Explore',
    tasks: [
      'เติม Motivation',
      'Tea Time กับ Edelgard หรือคู่ Support ที่ต้องการ',
      'Recruit เป้าหมาย เช่น Lysithea/Shamir ถ้าต้องการ',
    ],
  },
  {
    id: 'week-4',
    title: 'Week 4: Battle / Seminar',
    tasks: ['Battle ถ้าต้องเก็บ Level/Skill', 'Seminar เฉพาะ Motivation ต่ำ', 'Rest ใช้น้อย ยกเว้นจำเป็น'],
  },
]

export const supports = {
  sSupport: [
    { name: 'Edelgard', note: 'เข้าธีมบ้านแดงมากที่สุด แต่รายละเอียด route ให้เปิดเองเมื่อพร้อม' },
    { name: 'Dorothea', note: 'ตัวเลือก romance ที่ดีและไม่กดดัน route-specific มาก' },
    { name: 'Petra', note: 'ตัวเลือกที่ดี ถ้าชอบสาย fast physical และธีม Brigid' },
  ],
  pairings: [
    'Byleth x Edelgard',
    'Ferdinand x Dorothea',
    'Petra x Caspar',
    'Linhardt x Lysithea if recruited',
    'Hubert x Edelgard เข้าธีม แต่ถ้า Byleth คู่ Edelgard ให้ระวัง ending',
  ],
}

export const gifts: GuideItem[] = [
  { characterId: 'edelgard', items: ['Armored Bear Stuffy', 'Monarch Studies Book', 'Board Game'] },
  { characterId: 'hubert', items: ['Coffee Beans', 'Board Game', 'The History of Fodlan'] },
  { characterId: 'petra', items: ['Hunting Dagger', 'Exotic Spices', 'Smoked Meat'] },
  { characterId: 'dorothea', items: ['Rose', 'Stylish Hair Clip', 'Gemstone Beads'] },
  { characterId: 'linhardt', items: ['Fishing Float', 'Book of Crest Designs'] },
  { characterId: 'bernadetta', items: ['Watering Can', 'Pitcher Plant', 'Dapper Handkerchief'] },
  { characterId: 'ferdinand', items: ['Riding Boots', 'Whetstone', 'Tea Leaves'] },
]

export const teaTopics: GuideItem[] = [
  { characterId: 'edelgard', items: ['Future plans', 'The monastery', "Fodlan's future"] },
  { characterId: 'dorothea', items: ['Romance', 'Fashion', 'The opera'] },
  { characterId: 'petra', items: ['Training', 'Brigid', 'Swimming', 'The ocean'] },
  { characterId: 'hubert', items: ['Strategy', 'Edelgard', 'Monastery security'] },
  { characterId: 'linhardt', items: ['Crests', 'Research', 'Sleeping', 'Fishing'] },
  { characterId: 'bernadetta', items: ['Plants', 'Hobbies', 'Quiet places', 'Drawing'] },
]

export const checklist: ChecklistItem[] = [
  { id: 'byleth-death-blow', label: 'Byleth ได้ Death Blow', characterId: 'byleth', group: 'Class Mastery' },
  { id: 'byleth-hit-20', label: 'Byleth ได้ Hit +20', characterId: 'byleth', group: 'Class Mastery' },
  { id: 'petra-death-blow', label: 'Petra ได้ Death Blow', characterId: 'petra', group: 'Class Mastery' },
  { id: 'petra-darting-blow', label: 'Petra ได้ Darting Blow', characterId: 'petra', group: 'Class Mastery' },
  { id: 'hubert-fiendish-blow', label: 'Hubert ได้ Fiendish Blow', characterId: 'hubert', group: 'Magic Mastery' },
  { id: 'dorothea-fiendish-blow', label: 'Dorothea ได้ Fiendish Blow', characterId: 'dorothea', group: 'Magic Mastery' },
  { id: 'bernadetta-hit-20', label: 'Bernadetta ได้ Hit +20', characterId: 'bernadetta', group: 'Class Mastery' },
  { id: 'linhardt-bishop', label: 'Linhardt ได้ Bishop', characterId: 'linhardt', group: 'Final Build' },
  { id: 'edelgard-death-blow', label: 'Edelgard ได้ Death Blow', characterId: 'edelgard', group: 'Class Mastery' },
]

export const equipmentNotes = characters
  .filter((character) => primaryTeamIds.includes(character.id))
  .map((character) => ({
    characterId: character.id,
    items: character.equipment,
    notes: character.role,
  }))

export function findCharacter(id: CharacterId) {
  return characters.find((character) => character.id === id)
}
