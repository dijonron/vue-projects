import { useQuery } from '@tanstack/vue-query'
import { getProjects } from '../../../../API/mocks/handlers'
import type { Project } from '@/types/project'

export function useProjectsList() {
  const query = useQuery<Project[]>({
    queryKey: ['projects'],
    queryFn: async () => {
      return getProjects()
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 0,
  })

  return { ...query }
}
