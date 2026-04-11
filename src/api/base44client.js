// edgewisetx Supabase API layer
// All entity methods map to Supabase table operations.
import { supabase } from '@/lib/supabase'

const handleError = (error, fallback = []) => {
  if (error) {
    console.error('[edgewisetx API]', error.message)
    return fallback
  }
}

export const base44 = {
  entities: {
    Job: {
      list: async (order = '-created_at', limit = 50) => {
        const col = order.startsWith('-') ? order.slice(1) : order
        const asc = !order.startsWith('-')
        const { data, error } = await supabase
          .from('jobs')
          .select('*')
          .order(col, { ascending: asc })
          .limit(limit)
        return handleError(error) ?? data
      },
      create: async (payload) => {
        const { data, error } = await supabase.from('jobs').insert([payload]).select().single()
        if (error) throw error
        return data
      },
      update: async (id, payload) => {
        const { data, error } = await supabase.from('jobs').update(payload).eq('id', id).select().single()
        if (error) throw error
        return data
      },
      delete: async (id) => {
        const { error } = await supabase.from('jobs').delete().eq('id', id)
        if (error) throw error
      },
    },

    BlogPost: {
      list: async (order = '-created_at', limit = 20) => {
        const col = order.startsWith('-') ? order.slice(1) : order
        const asc = !order.startsWith('-')
        const { data, error } = await supabase
          .from('blog_posts')
          .select('*')
          .eq('published', true)
          .order(col, { ascending: asc })
          .limit(limit)
        return handleError(error) ?? data
      },
      create: async (payload) => {
        const { data, error } = await supabase.from('blog_posts').insert([payload]).select().single()
        if (error) throw error
        return data
      },
    },

    Startup: {
      list: async (order = '-boost_count', limit = 50) => {
        const col = order.startsWith('-') ? order.slice(1) : order
        const asc = !order.startsWith('-')
        const { data, error } = await supabase
          .from('startups')
          .select('*')
          .order(col, { ascending: asc })
          .limit(limit)
        return handleError(error) ?? data
      },
      create: async (payload) => {
        const { data, error } = await supabase.from('startups').insert([payload]).select().single()
        if (error) throw error
        return data
      },
      vote: async (id) => {
        const { error } = await supabase.rpc('increment_startup_votes', { startup_id: id })
        if (error) throw error
      },
      boost: async (id) => {
        const { error } = await supabase.rpc('increment_startup_boosts', { startup_id: id })
        if (error) throw error
      },
    },

    Community: {
      list: async (order = '-created_at', limit = 50) => {
        const col = order.startsWith('-') ? order.slice(1) : order
        const asc = !order.startsWith('-')
        const { data, error } = await supabase
          .from('communities')
          .select('*')
          .order(col, { ascending: asc })
          .limit(limit)
        return handleError(error) ?? data
      },
      create: async (payload) => {
        const { data, error } = await supabase.from('communities').insert([payload]).select().single()
        if (error) throw error
        return data
      },
    },

    ContactMessage: {
      create: async (payload) => {
        const { data, error } = await supabase.from('contact_messages').insert([payload]).select().single()
        if (error) throw error
        return data
      },
    },
  },

  auth: {
    me: async () => {
      const { data: { user } } = await supabase.auth.getUser()
      return user
    },
    logout: () => supabase.auth.signOut(),
  },
}
