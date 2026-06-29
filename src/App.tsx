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
import { useMemo, useState, type CSSProperties } from 'react'
import {
  CharacterCard,
  ChecklistPanel,
  ClassTreeList,
  DeployTable,
  ProgressRing,
  RoadmapList,
  RouteBuildPanel,
  RoutineList,
  SearchableGuide,
  Section,
} from './components/GuideComponents'
import {
  defaultGuide,
  equipmentFor,
  findCharacter,
  findGuide,
  houseGuides,
} from './games/fire-emblem-three-houses/data'
import { useProgress } from './hooks/useProgress'
import type { Character, CharacterId, HouseGuide, NavItem, SpoilerDetails, SupportGuide, TabId } from './types'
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
  const [activeGuideSlug, setActiveGuideSlug] = useState(defaultGuide.slug)
  const [optionalSlots, setOptionalSlots] = useState<Record<string, CharacterId>>({})
  const [showSpoilers, setShowSpoilers] = useState(false)
  const guide = findGuide(activeGuideSlug)
  const optionalSlot = optionalSlots[guide.slug] ?? guide.defaultOptionalSlot
  const progress = useProgress(guide.checklist, guide.slug)

  const primaryTeam = useMemo(
    () =>
      guide.primaryTeamIds
        .map((id) => (id === guide.defaultOptionalSlot ? optionalSlot : id))
        .map((id) => findCharacter(guide, id))
        .filter((character): character is Character => Boolean(character)),
    [guide, optionalSlot],
  )

  function openTab(tab: TabId) {
    setActiveTab(tab)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function setOptionalSlot(id: CharacterId) {
    setOptionalSlots((current) => ({ ...current, [guide.slug]: id }))
  }

  function selectGuide(slug: string) {
    setActiveGuideSlug(slug)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-shell" style={{ '--house-accent': guide.accent } as CSSProperties}>
      <header className="app-header">
        <div>
          <span className="app-kicker">BookGuild</span>
          <h1>{guide.title}</h1>
          <p>{guide.subtitle}</p>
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

      <HouseSelector activeSlug={guide.slug} onSelect={selectGuide} />

      <main>
        {moreNav.some((item) => item.id === activeTab) ? (
          <SecondaryNav activeTab={activeTab} onOpen={openTab} />
        ) : null}

        {activeTab === 'home' ? (
          <HomePage
            guide={guide}
            progressPercent={progress.percent}
            doneCount={progress.doneCount}
            optionalSlot={optionalSlot}
            setOptionalSlot={setOptionalSlot}
            showSpoilers={showSpoilers}
            primaryTeam={primaryTeam}
          />
        ) : null}

        {activeTab === 'team' ? (
          <TeamPage guide={guide} optionalSlot={optionalSlot} setOptionalSlot={setOptionalSlot} />
        ) : null}

        {activeTab === 'roadmap' ? (
          <Section eyebrow="Month guide" title={`${guide.shortHouse} Roadmap`}>
            <RoadmapList phases={guide.roadmap} />
          </Section>
        ) : null}

        {activeTab === 'checklist' ? (
          <Section eyebrow="Local progress" title={`${guide.shortHouse} Checklist`}>
            <div className="progress-summary">
              <ProgressRing percent={progress.percent} />
              <div>
                <h3>
                  {progress.doneCount}/{guide.checklist.length} tasks done
                </h3>
                <p>บันทึกแยกตามบ้านใน localStorage ของ Safari/Browser เครื่องนี้ ไม่มี backend</p>
              </div>
            </div>
            <ChecklistPanel
              items={guide.checklist}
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
          <Section eyebrow="Build path" title={`${guide.shortHouse} Class Tree`}>
            <RouteBuildPanel builds={guide.routeBuilds} characters={guide.characters} showSpoilers={showSpoilers} />
            <ClassTreeList paths={guide.classPaths} characters={guide.characters} />
          </Section>
        ) : null}
        {activeTab === 'routine' ? (
          <Section eyebrow="Weekly loop" title={`${guide.shortHouse} Daily / Weekly Routine`}>
            <RoutineList weeks={guide.routine} />
          </Section>
        ) : null}
        {activeTab === 'support' ? (
          <SupportPage
            guide={guide}
            supports={guide.supports}
            spoilerDetails={guide.spoilerDetails}
            showSpoilers={showSpoilers}
          />
        ) : null}
        {activeTab === 'gifts' ? (
          <Section eyebrow="Searchable" title={`${guide.shortHouse} Gift Guide`}>
            <SearchableGuide
              title="Gift Guide"
              items={guide.gifts}
              characters={guide.characters}
              placeholder="ค้นหา character หรือ item เช่น Rose, Petra"
            />
          </Section>
        ) : null}
        {activeTab === 'tea' ? (
          <Section eyebrow="Searchable" title={`${guide.shortHouse} Tea Time Guide`}>
            <SearchableGuide
              title="Tea Time"
              items={guide.teaTopics}
              characters={guide.characters}
              placeholder="ค้นหา topic เช่น Training, Opera, Edelgard"
            />
          </Section>
        ) : null}
        {activeTab === 'equipment' ? (
          <Section eyebrow="Loadout" title={`${guide.shortHouse} Equipment`}>
            <SearchableGuide
              title="Equipment"
              items={equipmentFor(guide)}
              characters={guide.characters}
              placeholder="ค้นหา weapon, ring, staff หรือ character"
            />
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

function HouseSelector({ activeSlug, onSelect }: { activeSlug: string; onSelect: (slug: string) => void }) {
  return (
    <nav className="house-selector" aria-label="เลือกบ้าน">
      {houseGuides.map((guide) => (
        <button
          key={guide.slug}
          type="button"
          className={activeSlug === guide.slug ? 'active' : ''}
          onClick={() => onSelect(guide.slug)}
          aria-pressed={activeSlug === guide.slug}
        >
          <img src={houseCrest(guide.slug)} alt="" />
          <span>{guide.colorName}</span>
          <strong>{guide.house}</strong>
        </button>
      ))}
    </nav>
  )
}

type HomePageProps = {
  guide: HouseGuide
  progressPercent: number
  doneCount: number
  optionalSlot: CharacterId
  setOptionalSlot: (id: CharacterId) => void
  showSpoilers: boolean
  primaryTeam: Character[]
}

function HomePage({
  guide,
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
          <span>{guide.house}</span>
          <h2>{guide.heroTitle}</h2>
          <p>{guide.heroDescription}</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <img src={houseCrest(guide.slug)} alt="" />
        </div>
      </section>

      <div className="dashboard-grid">
        <article className="stat-card">
          <ProgressRing percent={progressPercent} />
          <div>
            <h3>{doneCount} checklist done</h3>
            <p>Class mastery และ milestone สำคัญของ {guide.colorName}</p>
          </div>
        </article>
        <article className="stat-card">
          <img src={assetPath('assets/items/tactical-map.svg')} alt="" />
          <div>
            <h3>{guide.roadmap[0]?.title ?? 'Early training'}</h3>
            <p>{guide.roadmap[0]?.goals.slice(0, 3).join(', ')}</p>
          </div>
        </article>
      </div>

      <Section eyebrow="Team setup" title={`${guide.shortHouse} Main Team`} compact>
        <SlotPicker guide={guide} optionalSlot={optionalSlot} setOptionalSlot={setOptionalSlot} />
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
          {guide.roadmap.slice(0, 3).map((phase) => (
            <article key={phase.id}>
              <h3>{phase.title}</h3>
              <p>{phase.summary}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Spoiler mode" title="Route Notes" compact>
        <div className="notice-card">
          {showSpoilers ? <p>{guide.spoilerDetails.routeWarning}</p> : <p>{guide.spoilerNote}</p>}
        </div>
        <RouteBuildPanel builds={guide.routeBuilds} characters={guide.characters} showSpoilers={showSpoilers} />
      </Section>
    </>
  )
}

type TeamPageProps = {
  guide: HouseGuide
  optionalSlot: CharacterId
  setOptionalSlot: (id: CharacterId) => void
}

function TeamPage({ guide, optionalSlot, setOptionalSlot }: TeamPageProps) {
  const teamIds = guide.primaryTeamIds.map((id) => (id === guide.defaultOptionalSlot ? optionalSlot : id))
  const team = teamIds.map((id) => findCharacter(guide, id)).filter((character): character is Character => Boolean(character))

  return (
    <>
      <Section eyebrow="Roster" title={`${guide.shortHouse} Team`}>
        <SlotPicker guide={guide} optionalSlot={optionalSlot} setOptionalSlot={setOptionalSlot} />
        <div className="character-grid">
          {team.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      </Section>
      <Section eyebrow="ลำดับลงสนาม" title="จัดทีมตามจำนวนช่องที่ลงได้">
        <DeployTable rows={guide.deployPriority} />
      </Section>
    </>
  )
}

function SlotPicker({ guide, optionalSlot, setOptionalSlot }: TeamPageProps) {
  return (
    <div className="slot-picker" aria-label="ตัวเลือกช่องยืดหยุ่น">
      {guide.optionalSlotIds.map((id) => {
        const character = findCharacter(guide, id)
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

function SupportPage({
  guide,
  supports,
  spoilerDetails,
  showSpoilers,
}: {
  guide: HouseGuide
  supports: SupportGuide
  spoilerDetails: SpoilerDetails
  showSpoilers: boolean
}) {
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
          <RouteBuildPanel builds={guide.routeBuilds} characters={guide.characters} showSpoilers={showSpoilers} />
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

function houseCrest(slug: string) {
  if (slug === 'blue-lions') return assetPath('assets/items/blue-lion-crest.svg')
  if (slug === 'golden-deer') return assetPath('assets/items/golden-deer-crest.svg')
  return assetPath('assets/items/black-eagle-crest.svg')
}

export default App
