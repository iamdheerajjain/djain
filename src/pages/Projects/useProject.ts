import { projects } from '@/data/projects'
import type { Project } from '@/types/portfolio'
import { useMemo } from 'react'

export interface UseProjectReturn {
  readonly project: Project | undefined
  readonly notFound: boolean
}

export function useProject(id: string | undefined): UseProjectReturn {
  const project = useMemo(() => {
    if (!id) {
      return undefined
    }
    return projects.find((p) => p.id === id)
  }, [id])

  return {
    project,
    notFound: Boolean(id && !project),
  }
}
