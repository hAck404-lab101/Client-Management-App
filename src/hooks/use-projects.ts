import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'

export interface Project {
  id: string
  name: string
  client_id?: string
  status?: string
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchProjects() {
      try {
        const supabase = createClient()
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('name', { ascending: true })

        if (error) {
          // If table doesn't exist yet, just swallow error and return empty
          console.warn('Projects table might not exist yet:', error.message)
          setProjects([])
          return
        }

        setProjects(data || [])
      } catch (err: any) {
        console.error('Error fetching projects:', err)
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProjects()
  }, [])

  return { projects, isLoading, error }
}
