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

export type CharacterId = string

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

export type HouseGuide = {
  slug: string
  title: string
  subtitle: string
  house: string
  shortHouse: string
  colorName: string
  accent: string
  heroTitle: string
  heroDescription: string
  spoilerNote: string
  primaryTeamIds: CharacterId[]
  optionalSlotIds: CharacterId[]
  defaultOptionalSlot: CharacterId
  characters: Character[]
  classPaths: ClassPath[]
  deployPriority: DeployPriorityRow[]
  roadmap: RoadmapPhase[]
  routine: RoutineWeek[]
  supports: SupportGuide
  spoilerDetails: SpoilerDetails
  routeBuilds: RouteEndingBuild[]
  gifts: GuideItem[]
  teaTopics: GuideItem[]
  checklist: ChecklistItem[]
}

export type DeployPriorityRow = {
  size: string
  members: string[]
}

export type SupportGuide = {
  sSupport: Array<{ name: string; note: string }>
  pairings: string[]
}

export type SpoilerDetails = {
  routeWarning: string
  routes: Array<{ name: string; note: string }>
  supportWarnings: string[]
}

export type RouteEndingBuild = {
  routeName: string
  routeLabel: string
  leaderId?: CharacterId
  recommendedFinalClass: string
  buildPath: string[]
  fit: string
  priorities: string[]
  beforeSplit: string[]
  cautions: string[]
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
