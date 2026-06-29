import {
  BookOpen,
  CalendarDays,
  CheckSquare,
  Coffee,
  Gift,
  Home,
  Menu,
  Route,
  Shield,
  Sparkles,
  Swords,
  Users,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  CharacterCard,
  ChecklistPanel,
  ClassTreeList,
  DeployTable,
  ProgressRing,
  RoadmapList,
  RoutineList,
  SearchableGuide,
  Section,
} from './components/GuideComponents'
import {
  checklist,
  classPaths,
  deployPriority,
  equipmentNotes,
  gameGuide,
  optionalSlotIds,
  primaryTeamIds,
  roadmap,
  routine,
  supports,
  spoilerDetails,
  teaTopics,
  gifts,
  findCharacter,
} from './games/fire-emblem-three-houses/data'
import { useProgress } from './hooks/useProgress'
import type { Character, CharacterId, NavItem, TabId } from './types'
import { assetPath } from './utils/assetPath'

const primaryNav: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'roadmap', label: 'Roadmap', icon: Route },
  { id: 'checklist', label: 'Checklist', icon: CheckSquare },
  { id: 'more', label: 'More', icon: Menu },
]

const moreNav: NavItem[] = [
  { id: 'classes', label: 'Class Tree', icon: BookOpen },
  { id: 'routine', label: 'Routine', icon: CalendarDays },
  { id: 'support', label: 'Support', icon: Sparkles },
  { id: 'gifts', label: 'Gift Guide', icon: Gift },
  { id: 'tea', label: 'Tea Time', icon: Coffee },
  { id: 'equipment', label: 'Equipment', icon: Swords },
]

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home')
  const [optionalSlot, setOptionalSlot] = useState<CharacterId>('ferdinand')
  const [showSpoilers, setShowSpoilers] = useState(false)
  const progress = useProgress(checklist)

  const primaryTeam = useMemo(
    () =>
      primaryTeamIds
        .map((id) => (id === 'ferdinand' ? optionalSlot : id))
        .map((id) => findCharacter(id))
        .filter((character): character is Character => Boolean(character)),
    [optionalSlot],
  )

  function openTab(tab: TabId) {
    setActiveTab(tab)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <span className="app-kicker">BookGuild</span>
          <h1>{gameGuide.title}</h1>
          <p>{gameGuide.subtitle}</p>
        </div>
        <button
          type="button"
          className={showSpoilers ? 'spoiler-toggle active' : 'spoiler-toggle'}
          onClick={() => setShowSpoilers((value) => !value)}
          aria-pressed={showSpoilers}
        >
          <Shield size={18} />
          {showSpoilers ? 'Spoilers on' : 'Spoiler safe'}
        </button>
      </header>

      <main>
        {moreNav.some((item) => item.id === activeTab) ? (
          <SecondaryNav activeTab={activeTab} onOpen={openTab} />
        ) : null}

        {activeTab === 'home' ? (
          <HomePage
            progressPercent={progress.percent}
            doneCount={progress.doneCount}
            optionalSlot={optionalSlot}
            setOptionalSlot={setOptionalSlot}
            showSpoilers={showSpoilers}
            primaryTeam={primaryTeam}
          />
        ) : null}

        {activeTab === 'team' ? <TeamPage optionalSlot={optionalSlot} setOptionalSlot={setOptionalSlot} /> : null}

        {activeTab === 'roadmap' ? (
          <Section eyebrow="Month guide" title="Chapter / Month Roadmap">
            <RoadmapList phases={roadmap} />
          </Section>
        ) : null}

        {activeTab === 'checklist' ? (
          <Section eyebrow="Local progress" title="Checklist">
            <div className="progress-summary">
              <ProgressRing percent={progress.percent} />
              <div>
                <h3>
                  {progress.doneCount}/{checklist.length} tasks done
                </h3>
                <p>บันทึกใน localStorage ของ Safari/Browser เครื่องนี้ ไม่มี backend</p>
              </div>
            </div>
            <ChecklistPanel
              items={checklist}
              progress={progress.progress}
              onToggle={progress.toggle}
              onReset={progress.reset}
              onExport={progress.exportProgress}
              onImport={progress.importProgress}
            />
          </Section>
        ) : null}

        {activeTab === 'more' ? <MorePage onOpen={openTab} /> : null}
        {activeTab === 'classes' ? (
          <Section eyebrow="Build path" title="Class Tree">
            <ClassTreeList paths={classPaths} />
          </Section>
        ) : null}
        {activeTab === 'routine' ? (
          <Section eyebrow="Weekly loop" title="Daily / Weekly Routine">
            <RoutineList weeks={routine} />
          </Section>
        ) : null}
        {activeTab === 'support' ? <SupportPage showSpoilers={showSpoilers} /> : null}
        {activeTab === 'gifts' ? (
          <Section eyebrow="Searchable" title="Gift Guide">
            <SearchableGuide title="Gift Guide" items={gifts} placeholder="ค้นหา character หรือ item เช่น Rose, Petra" />
          </Section>
        ) : null}
        {activeTab === 'tea' ? (
          <Section eyebrow="Searchable" title="Tea Time Guide">
            <SearchableGuide title="Tea Time" items={teaTopics} placeholder="ค้นหา topic เช่น Fishing, Opera, Edelgard" />
          </Section>
        ) : null}
        {activeTab === 'equipment' ? (
          <Section eyebrow="Loadout" title="Equipment">
            <SearchableGuide title="Equipment" items={equipmentNotes} placeholder="ค้นหา weapon, ring, staff หรือ character" />
          </Section>
        ) : null}
      </main>

      <nav className="bottom-nav" aria-label="Primary navigation">
        {primaryNav.map((item) => {
          const Icon = item.icon
          const selected = activeTab === item.id || (item.id === 'more' && moreNav.some((nav) => nav.id === activeTab))
          return (
            <button key={item.id} type="button" className={selected ? 'active' : ''} onClick={() => openTab(item.id)}>
              <Icon size={20} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}

type HomePageProps = {
  progressPercent: number
  doneCount: number
  optionalSlot: CharacterId
  setOptionalSlot: (id: CharacterId) => void
  showSpoilers: boolean
  primaryTeam: Character[]
}

function HomePage({
  progressPercent,
  doneCount,
  optionalSlot,
  setOptionalSlot,
  showSpoilers,
  primaryTeam,
}: HomePageProps) {
  return (
    <>
      <section className="hero-panel">
        <div className="hero-copy">
          <span>{gameGuide.house}</span>
          <h2>มือถือข้างจอยสำหรับรอบแรกบ้านแดง</h2>
          <p>
            Team, Class, Gift, Tea Time และ Checklist อยู่ในที่เดียว เน้นอ่านเร็ว แตะง่าย และซ่อนข้อมูลเนื้อเรื่องสำคัญไว้ก่อน
          </p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <img src={assetPath('assets/items/black-eagle-crest.svg')} alt="" />
        </div>
      </section>

      <div className="dashboard-grid">
        <article className="stat-card">
          <ProgressRing percent={progressPercent} />
          <div>
            <h3>{doneCount} checklist done</h3>
            <p>Class mastery และ milestone สำคัญ</p>
          </div>
        </article>
        <article className="stat-card">
          <img src={assetPath('assets/items/tactical-map.svg')} alt="" />
          <div>
            <h3>Ch.1-3 training</h3>
            <p>Byleth ฝึก Axe + Flying, Edelgard ฝึก Axe + Authority, Hubert ฝึก Reason</p>
          </div>
        </article>
      </div>

      <Section eyebrow="Team setup" title="Main Team" compact>
        <SlotPicker optionalSlot={optionalSlot} setOptionalSlot={setOptionalSlot} />
        <div className="mini-grid">
          {primaryTeam.map((character) => (
            <div key={character.id} className="mini-card">
              <img src={character.image} alt="" />
              <strong>{character.shortName}</strong>
              <span>{character.finalClass}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Roadmap" title="Next Priorities" compact>
        <div className="priority-list">
          {roadmap.slice(0, 3).map((phase) => (
            <article key={phase.id}>
              <h3>{phase.title}</h3>
              <p>{phase.summary}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Spoiler mode" title="Route Notes" compact>
        <div className="notice-card">
          {showSpoilers ? (
            <p>
              Black Eagles มีทางแยกเนื้อเรื่องภายหลัง จึงแยกข้อมูลที่อาจสปอยล์ไว้ในหน้า Support และ Route Notes
            </p>
          ) : (
            <p>{gameGuide.spoilerNote}</p>
          )}
        </div>
      </Section>
    </>
  )
}

type TeamPageProps = {
  optionalSlot: CharacterId
  setOptionalSlot: (id: CharacterId) => void
}

function TeamPage({ optionalSlot, setOptionalSlot }: TeamPageProps) {
  const teamIds = primaryTeamIds.map((id) => (id === 'ferdinand' ? optionalSlot : id))
  const team = teamIds.map((id) => findCharacter(id)).filter((character): character is Character => Boolean(character))

  return (
    <>
      <Section eyebrow="Roster" title="Team Page">
        <SlotPicker optionalSlot={optionalSlot} setOptionalSlot={setOptionalSlot} />
        <div className="character-grid">
          {team.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      </Section>
      <Section eyebrow="ลำดับลงสนาม" title="จัดทีมตามจำนวนช่องที่ลงได้">
        <DeployTable rows={deployPriority} />
      </Section>
    </>
  )
}

function SlotPicker({ optionalSlot, setOptionalSlot }: TeamPageProps) {
  return (
    <div className="slot-picker" aria-label="ตัวเลือกช่องที่ 8">
      {optionalSlotIds.map((id) => {
        const character = findCharacter(id)
        return (
          <button
            key={id}
            type="button"
            className={optionalSlot === id ? 'active' : ''}
            onClick={() => setOptionalSlot(id)}
          >
            {character?.shortName}
          </button>
        )
      })}
    </div>
  )
}

function MorePage({ onOpen }: { onOpen: (tab: TabId) => void }) {
  return (
    <Section eyebrow="More tools" title="Guide Sections">
      <div className="more-grid">
        {moreNav.map((item) => {
          const Icon = item.icon
          return (
            <button key={item.id} type="button" onClick={() => onOpen(item.id)}>
              <Icon size={22} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>
    </Section>
  )
}

function SecondaryNav({ activeTab, onOpen }: { activeTab: TabId; onOpen: (tab: TabId) => void }) {
  return (
    <div className="subnav" aria-label="Guide section navigation">
      {moreNav.map((item) => {
        const Icon = item.icon
        return (
          <button
            key={item.id}
            type="button"
            className={activeTab === item.id ? 'active' : ''}
            onClick={() => onOpen(item.id)}
            aria-pressed={activeTab === item.id}
          >
            <Icon size={17} aria-hidden="true" />
            <span>{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}

function SupportPage({ showSpoilers }: { showSpoilers: boolean }) {
  return (
    <Section eyebrow="Relationship" title="Support และ Romance">
      <div className="support-grid">
        <article className="support-card">
          <h3>Male Byleth S-Support</h3>
          <ul>
            {supports.sSupport.map((item) => (
              <li key={item.name}>
                <strong>{item.name}</strong>
                <span>{item.note}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className="support-card">
          <h3>Pairing ในทีม</h3>
          <ul>
            {supports.pairings.map((pairing) => (
              <li key={pairing}>{pairing}</li>
            ))}
          </ul>
        </article>
      </div>
      {!showSpoilers ? (
        <div className="notice-card">
          <p>คำเตือน: ข้อมูลทางแยกเนื้อเรื่องและ ending ถูกซ่อนไว้ ถ้าต้องการวางแผนแบบละเอียดให้เปิด Spoilers on</p>
        </div>
      ) : (
        <div className="spoiler-panel">
          <div className="spoiler-banner">
            <Shield size={18} aria-hidden="true" />
            <strong>เปิดข้อมูลที่มีสปอยล์แล้ว</strong>
          </div>
          <p>{spoilerDetails.routeWarning}</p>
          <div className="spoiler-grid">
            {spoilerDetails.routes.map((route) => (
              <article key={route.name}>
                <h3>{route.name}</h3>
                <p>{route.note}</p>
              </article>
            ))}
          </div>
          <ul>
            {spoilerDetails.supportWarnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  )
}

export default App
