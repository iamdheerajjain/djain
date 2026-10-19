import { useParams } from 'react-router-dom'
import { ProjectDetailView } from './ProjectDetailView'
import { useProject } from './useProject'

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { project, notFound } = useProject(id)

  const pageDescription = project?.tagline ?? 'Technical project case study and breakdown.'

  return (
    <>
      <meta name="description" content={pageDescription} />
      <ProjectDetailView project={project} notFound={notFound} />
    </>
  )
}
