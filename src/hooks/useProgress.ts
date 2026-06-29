import { useEffect, useMemo, useRef, useState } from 'react'
import type { ChecklistItem, ProgressState } from '../types'

function storageKey(scope: string) {
  return `bookguild.fire-emblem-three-houses.${scope}.progress.v1`
}

function readProgress(key: string): ProgressState {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as ProgressState) : {}
  } catch {
    return {}
  }
}

export function useProgress(items: ChecklistItem[], scope: string) {
  const key = storageKey(scope)
  const [progress, setProgress] = useState<ProgressState>(() => readProgress(key))
  const previousKey = useRef(key)
  const skipWrite = useRef(false)

  useEffect(() => {
    if (previousKey.current !== key) {
      previousKey.current = key
      skipWrite.current = true
      setProgress(readProgress(key))
    }
  }, [key])

  useEffect(() => {
    if (skipWrite.current) {
      skipWrite.current = false
      return
    }
    localStorage.setItem(key, JSON.stringify(progress))
  }, [key, progress])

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
        scope,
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
