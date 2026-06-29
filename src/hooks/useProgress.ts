import { useEffect, useMemo, useState } from 'react'
import type { ChecklistItem, ProgressState } from '../types'

const storageKey = 'bookguild.fire-emblem-three-houses.progress.v1'

function readProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(storageKey)
    return raw ? (JSON.parse(raw) as ProgressState) : {}
  } catch {
    return {}
  }
}

export function useProgress(items: ChecklistItem[]) {
  const [progress, setProgress] = useState<ProgressState>(() => readProgress())

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(progress))
  }, [progress])

  const doneCount = useMemo(
    () => items.filter((item) => progress[item.id]).length,
    [items, progress],
  )

  const percent = items.length ? Math.round((doneCount / items.length) * 100) : 0

  function toggle(id: string) {
    setProgress((current) => ({ ...current, [id]: !current[id] }))
  }

  function reset() {
    setProgress({})
  }

  function importProgress(nextProgress: ProgressState) {
    const allowed = new Set(items.map((item) => item.id))
    const cleaned = Object.fromEntries(
      Object.entries(nextProgress).filter(([key, value]) => allowed.has(key) && typeof value === 'boolean'),
    )
    setProgress(cleaned)
  }

  function exportProgress() {
    return JSON.stringify(
      {
        app: 'BookGuild',
        guide: 'fire-emblem-three-houses',
        exportedAt: new Date().toISOString(),
        progress,
      },
      null,
      2,
    )
  }

  return {
    progress,
    doneCount,
    percent,
    toggle,
    reset,
    importProgress,
    exportProgress,
  }
}
