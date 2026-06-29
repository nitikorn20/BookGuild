import {
  Check,
  ChevronRight,
  Download,
  RotateCcw,
  Search,
  Upload,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'
import type {
  Character,
  CharacterId,
  ChecklistItem,
  ClassPath,
  GuideItem,
  ProgressState,
  RouteEndingBuild,
  RoadmapPhase,
  RoutineWeek,
} from '../types'

type SectionProps = {
  eyebrow?: string
  title: string
  children: ReactNode
  compact?: boolean
}

export function Section({ eyebrow, title, children, compact }: SectionProps) {
  return (
    <section className={compact ? 'section section-compact' : 'section'}>
      <div className="section-header">
        {eyebrow ? <span>{eyebrow}</span> : null}
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  )
}

export function ProgressRing({ percent }: { percent: number }) {
  const degrees = Math.round((percent / 100) * 360)
  return (
    <div
      className="progress-ring"
      style={{
        background: `conic-gradient(var(--gold) ${degrees}deg, var(--surface-3) 0)`,
      }}
      aria-label={`Progress ${percent}%`}
    >
      <div>{percent}%</div>
    </div>
  )
}

export function CharacterCard({ character }: { character: Character }) {
  return (
    <article className="character-card">
      <div className="character-visual">
        <img src={character.image} alt={`${character.name} portrait placeholder`} loading="lazy" />
      </div>
      <div className="character-body">
        <div className="character-title">
          <h3>{character.name}</h3>
          <span>{character.deployPriority}</span>
        </div>
        <p>{character.role}</p>
        <dl>
          <div>
            <dt>Final Class</dt>
            <dd>{character.finalClass}</dd>
          </div>
          <div>
            <dt>Skill ที่ควรเก็บ</dt>
            <dd>{character.skills.join(' + ')}</dd>
          </div>
          <div>
            <dt>Training</dt>
            <dd>{formatSkillList(character.focus)}</dd>
          </div>
          <div>
            <dt>Equipment</dt>
            <dd>{character.equipment.join(', ')}</dd>
          </div>
        </dl>
        <div className="tag-row">
          {character.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </article>
  )
}

export function CharacterMini({ id, characters }: { id: CharacterId; characters: Character[] }) {
  const character = findCharacter(characters, id)
  if (!character) return null

  return (
    <span className="mini-character">
      <img src={character.image} alt="" />
      {character.shortName}
    </span>
  )
}

export function DeployTable({ rows }: { rows: { size: string; members: string[] }[] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>จำนวนที่ลงสนามได้</th>
            <th>ลำดับคนที่ควรใส่ทีม</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.size}>
              <td>{row.size}</td>
              <td>{row.members.join(' | ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function ClassTreeList({ paths, characters }: { paths: ClassPath[]; characters: Character[] }) {
  return (
    <div className="accordion-list">
      {paths.map((path) => {
        const character = findCharacter(characters, path.characterId)
        return (
          <details key={path.characterId} className="accordion-card">
            <summary>
              <span>
                {character ? <img src={character.image} alt="" /> : null}
                {character?.name}
              </span>
              <ChevronRight size={18} aria-hidden="true" />
            </summary>
            <div className="class-route-summary">
              <span>Training: {formatSkillList(path.focus)}</span>
              <span>{path.steps.length} steps</span>
            </div>
            <ol className="class-route">
              {path.steps.map((step, index) => (
                <li key={`${path.characterId}-${step.className}-${index}`}>
                  <div className="route-index">{index + 1}</div>
                  <div className="route-card">
                    <div className="route-card-title">
                      <div>
                        <span>{step.phase}</span>
                        <h4>{step.className}</h4>
                      </div>
                      {step.optional ? <em>ทางเลือก</em> : null}
                    </div>
                    <div className="route-detail">
                      <strong>ฝึก/เก็บก่อน</strong>
                      <p>{step.goal}</p>
                    </div>
                    <div className="route-detail next">
                      <strong>ต่อไป</strong>
                      <p>{step.moveOn}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
            <div className="route-notes">
              {path.notes.map((note) => (
                <span key={note}>{note}</span>
              ))}
            </div>
          </details>
        )
      })}
    </div>
  )
}

export function RouteBuildPanel({
  builds,
  characters,
  showSpoilers,
}: {
  builds: RouteEndingBuild[]
  characters: Character[]
  showSpoilers: boolean
}) {
  if (!showSpoilers) {
    return (
      <div className="notice-card">
        <p>
          มี build ที่ผูกกับฉากจบ/route ของหัวหน้าบ้านอยู่ แต่ซ่อนชื่อ route และเงื่อนไขไว้ก่อน เปิด Spoilers on
          เมื่อพร้อมวางแผนฉากจบละเอียด
        </p>
      </div>
    )
  }

  return (
    <div className="route-build-grid">
      {builds.map((build) => {
        const leader = build.leaderId ? findCharacter(characters, build.leaderId) : undefined
        return (
          <article key={build.routeName} className="route-build-card">
            <div className="route-build-title">
              <div>
                <span>{build.routeLabel}</span>
                <h3>{build.routeName}</h3>
              </div>
              {leader ? (
                <span className="mini-character">
                  <img src={leader.image} alt="" />
                  {leader.shortName}
                </span>
              ) : null}
            </div>
            <dl>
              <div>
                <dt>Best final build</dt>
                <dd>{build.recommendedFinalClass}</dd>
              </div>
              <div>
                <dt>Tree ที่ควรไป</dt>
                <dd className="build-chain">{build.buildPath.join(' -> ')}</dd>
              </div>
              <div>
                <dt>เหตุผล</dt>
                <dd>{build.fit}</dd>
              </div>
            </dl>
            <div className="route-build-columns">
              <div>
                <strong>ต้องทำก่อน</strong>
                <ul>
                  {build.beforeSplit.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <strong>Priority</strong>
                <ul>
                  {build.priorities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            {build.cautions.length ? (
              <div className="route-build-warning">
                <strong>ระวัง</strong>
                <ul>
                  {build.cautions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </article>
        )
      })}
    </div>
  )
}

function formatSkillList(skills: string[]) {
  return skills.join(' + ')
}

export function RoadmapList({ phases }: { phases: RoadmapPhase[] }) {
  return (
    <div className="timeline">
      {phases.map((phase) => (
        <article key={phase.id} className="timeline-item">
          <div className="timeline-dot" />
          <div>
            <h3>{phase.title}</h3>
            <p>{phase.summary}</p>
            <ul>
              {phase.goals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  )
}

export function RoutineList({ weeks }: { weeks: RoutineWeek[] }) {
  return (
    <div className="routine-grid">
      {weeks.map((week) => (
        <article key={week.id} className="routine-card">
          <h3>{week.title}</h3>
          <ul>
            {week.tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}

type SearchableGuideProps = {
  title: string
  items: GuideItem[]
  placeholder: string
  characters: Character[]
}

export function SearchableGuide({ title, items, placeholder, characters }: SearchableGuideProps) {
  const [query, setQuery] = useState('')
  const normalized = query.trim().toLowerCase()
  const filtered = items.filter((item) => {
    const character = findCharacter(characters, item.characterId)
    const haystack = [character?.name, character?.shortName, ...item.items, item.notes]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    return haystack.includes(normalized)
  })

  return (
    <div className="searchable-guide">
      <label className="search-box">
        <Search size={18} aria-hidden="true" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          aria-label={`Search ${title}`}
        />
      </label>
      <div className="guide-grid">
        {filtered.map((item) => {
          const character = findCharacter(characters, item.characterId)
          return (
            <article key={item.characterId} className="guide-card">
              <div className="guide-card-header">
                {character ? <img src={character.image} alt="" /> : null}
                <h3>{character?.name}</h3>
              </div>
              <div className="item-badges">
                {item.items.map((guideItem) => (
                  <span key={guideItem}>{guideItem}</span>
                ))}
              </div>
              {item.notes ? <p>{item.notes}</p> : null}
            </article>
          )
        })}
      </div>
    </div>
  )
}

type ChecklistPanelProps = {
  items: ChecklistItem[]
  progress: ProgressState
  onToggle: (id: string) => void
  onReset: () => void
  onExport: () => string
  onImport: (progress: ProgressState) => void
}

export function ChecklistPanel({
  items,
  progress,
  onToggle,
  onReset,
  onExport,
  onImport,
}: ChecklistPanelProps) {
  const [importText, setImportText] = useState('')
  const [message, setMessage] = useState('')

  function copyExport() {
    const text = onExport()
    void navigator.clipboard?.writeText(text)
    setImportText(text)
    setMessage('คัดลอก backup JSON แล้ว และแสดงไว้ในกล่องด้านล่าง')
  }

  function importBackup() {
    try {
      const parsed = JSON.parse(importText) as unknown
      const nextProgress =
        isObject(parsed) && isObject(parsed.progress) ? parsed.progress : parsed
      if (!isObject(nextProgress)) {
        setMessage('JSON ไม่ถูกต้อง ตรวจอีกครั้งก่อน import')
        return
      }
      onImport(nextProgress as ProgressState)
      setMessage('นำเข้า progress แล้ว')
    } catch {
      setMessage('JSON ไม่ถูกต้อง ตรวจอีกครั้งก่อน import')
    }
  }

  const groups = items.reduce<Record<string, ChecklistItem[]>>((bucket, item) => {
    bucket[item.group] = [...(bucket[item.group] ?? []), item]
    return bucket
  }, {})

  return (
    <div className="checklist-panel">
      {Object.entries(groups).map(([group, groupItems]) => (
        <div key={group} className="checklist-group">
          <h3>{group}</h3>
          {groupItems.map((item) => (
            <label key={item.id} className="check-row">
              <input type="checkbox" checked={Boolean(progress[item.id])} onChange={() => onToggle(item.id)} />
              <span className="custom-check">{progress[item.id] ? <Check size={14} /> : null}</span>
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      ))}

      <div className="backup-panel">
        <div className="button-row">
          <button type="button" onClick={copyExport}>
            <Download size={18} />
            Export
          </button>
          <button type="button" onClick={importBackup}>
            <Upload size={18} />
            Import
          </button>
          <button type="button" className="ghost-button" onClick={onReset}>
            <RotateCcw size={18} />
            Reset
          </button>
        </div>
        <textarea
          value={importText}
          onChange={(event) => setImportText(event.target.value)}
          placeholder="วาง backup JSON ตรงนี้เพื่อ import หรือกด Export เพื่อคัดลอก progress ปัจจุบัน"
          rows={5}
        />
        {message ? <p className="status-message">{message}</p> : null}
      </div>
    </div>
  )
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function findCharacter(characters: Character[], id: CharacterId) {
  return characters.find((character) => character.id === id)
}
