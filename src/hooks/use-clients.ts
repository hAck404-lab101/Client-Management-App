import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Database } from '@/lib/types/database'

type Client = Database['public']['Tables']['clients']['Row']

export function useClients() {
  const [clients, setClients] = useState<Client[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchClients() {
      try {
        const supabase = createClient()
        const { data, error } = await supabase
          .from('clients')
          .select('*')
          .order('first_name', { ascending: true })

        if (error) {
          throw error
        }

        setClients(data || [])
      } catch (err: any) {
        console.error('Error fetching clients:', err)
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchClients()
  }, [])

  return { clients, isLoading, error }
}
