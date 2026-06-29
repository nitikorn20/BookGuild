import type { LucideIcon } from 'lucide-react'

export type TabId =
  | 'home'
  | 'team'
  | 'roadmap'
  | 'checklist'
  | 'more'
  | 'classes'
  | 'routine'
  | 'support'
  | 'gifts'
  | 'tea'
  | 'equipment'

export type CharacterId =
  | 'byleth'
  | 'edelgard'
  | 'hubert'
  | 'petra'
  | 'bernadetta'
  | 'dorothea'
  | 'linhardt'
  | 'ferdinand'
  | 'shamir'
  | 'lysithea'
  | 'caspar'

export type Character = {
  id: CharacterId
  name: string
  shortName: string
  initials: string
  role: string
  finalClass: string
  skills: string[]
  deployPriority: string
  equipment: string[]
  focus: string[]
  image: string
  tags: string[]
}

export type ClassPath = {
  characterId: CharacterId
  path: string[]
  steps: ClassStep[]
  focus: string[]
  notes: string[]
}

export type ClassStep = {
  className: string
  phase: string
  goal: string
  moveOn: string
  optional?: boolean
}

export type RoadmapPhase = {
  id: string
  title: string
  summary: string
  goals: string[]
}

export type RoutineWeek = {
  id: string
  title: string
  tasks: string[]
}

export type GuideItem = {
  characterId: CharacterId
  items: string[]
  notes?: string
}

export type ChecklistItem = {
  id: string
  label: string
  characterId?: CharacterId
  group: string
}

export type ProgressState = Record<string, boolean>

export type NavItem = {
  id: TabId
  label: string
  icon: LucideIcon
}
