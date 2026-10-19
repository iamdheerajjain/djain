import { projects } from '@/data/projects'
import type { Project } from '@/types/portfolio'
import { useMemo } from 'react'

export interface UseProjectReturn {
  readonly project: Project | undefined
  readonly notFound: boolean
}

const projectMap = new Map<string, Project>(projects.map((project) => [project.id, project]))

export function useProject(id: string | undefined): UseProjectReturn {
  const project = useMemo(() => {
    if (!id) {
      return undefined
    }
    return projectMap.get(id)
  }, [id])

  return {
    project,
    notFound: Boolean(id && !project),
  }
}
