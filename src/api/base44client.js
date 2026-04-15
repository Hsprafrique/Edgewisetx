// edgewisetx Supabase API layer
import { supabase } from '@/lib/supabase'

const safe = (error, fallback = []) => {
  if (error) { console.error('[edgewisetx API]', error.message); return fallback }
}

const orderParts = (order) => {
  const col = order.startsWith('-') ? order.slice(1) : order
  return { col, asc: !order.startsWith('-') }
}

export const base44 = {
  entities: {
    Job: {
      list: async (order = '-created_at', limit = 50) => {
        const { col, asc } = orderParts(order)
        const { data, error } = await supabase.from('jobs').select('*').order(col, { ascending: asc }).limit(limit)
        return safe(error) ?? data
      },
      create: async (payload) => {
        const { data, error } = await supabase.from('jobs').insert([payload]).select().single()
        if (error) throw error; return data
      },
      update: async (id, payload) => {
        const { data, error } = await supabase.from('jobs').update(payload).eq('id', id).select().single()
        if (error) throw error; return data
      },
      delete: async (id) => {
        const { error } = await supabase.from('jobs').delete().eq('id', id)
        if (error) throw error
      },
    },

    BlogPost: {
      list: async (order = '-created_at', limit = 20) => {
        const { col, asc } = orderParts(order)
        const { data, error } = await supabase.from('blog_posts').select('*').eq('published', true).order(col, { ascending: asc }).limit(limit)
        return safe(error) ?? data
      },
      create: async (payload) => {
        const { data, error } = await supabase.from('blog_posts').insert([payload]).select().single()
        if (error) throw error; return data
      },
    },

    Startup: {
      list: async (order = '-boost_count', limit = 50) => {
        const { col, asc } = orderParts(order)
        const { data, error } = await supabase.from('startups').select('*').order(col, { ascending: asc }).limit(limit)
        return safe(error) ?? data
      },
      create: async (payload) => {
        const { data, error } = await supabase.from('startups').insert([payload]).select().single()
        if (error) throw error; return data
      },
      vote: async (startupId, userId) => {
        const { data, error } = await supabase.rpc('vote_for_startup', { p_startup_id: startupId, p_user_id: userId })
        if (error) throw error; return data
      },
      boost: async (startupId, userId) => {
        const { data, error } = await supabase.rpc('boost_startup', { p_startup_id: startupId, p_user_id: userId })
        if (error) throw error; return data
      },
      getUserVotes: async (userId) => {
        const { data, error } = await supabase.from('startup_votes').select('startup_id').eq('user_id', userId)
        return safe(error) ?? data
      },
    },

    Community: {
      list: async (order = '-member_count', limit = 50) => {
        const { col, asc } = orderParts(order)
        const { data, error } = await supabase.from('communities').select('*').eq('is_private', false).order(col, { ascending: asc }).limit(limit)
        return safe(error) ?? data
      },
      get: async (id) => {
        const { data, error } = await supabase.from('communities').select('*').eq('id', id).single()
        if (error) throw error; return data
      },
      create: async (payload) => {
        const { data, error } = await supabase.from('communities').insert([payload]).select().single()
        if (error) throw error; return data
      },
      update: async (id, payload) => {
        const { data, error } = await supabase.from('communities').update(payload).eq('id', id).select().single()
        if (error) throw error; return data
      },
      join: async (communityId, userId) => {
        const { data, error } = await supabase.rpc('join_community', { p_community_id: communityId, p_user_id: userId })
        if (error) throw error; return data
      },
      getMembers: async (communityId) => {
        const { data, error } = await supabase.from('community_members').select('*, user:user_id(email, raw_user_meta_data)').eq('community_id', communityId)
        return safe(error) ?? data
      },
      isMember: async (communityId, userId) => {
        const { data } = await supabase.from('community_members').select('id').eq('community_id', communityId).eq('user_id', userId).maybeSingle()
        return !!data
      },
      leave: async (communityId, userId) => {
        const { error } = await supabase.from('community_members').delete().eq('community_id', communityId).eq('user_id', userId)
        if (error) throw error
        await supabase.from('communities').update({ member_count: supabase.rpc('greatest', { a: 0, b: -1 }) }).eq('id', communityId)
      },
    },

    Message: {
      list: async (communityId, limit = 50) => {
        const { data, error } = await supabase.from('community_messages').select('*').eq('community_id', communityId).order('created_at', { ascending: true }).limit(limit)
        return safe(error) ?? data
      },
      send: async (communityId, userId, content) => {
        const { data, error } = await supabase.from('community_messages').insert([{ community_id: communityId, user_id: userId, content }]).select().single()
        if (error) throw error; return data
      },
      subscribe: (communityId, callback) => {
        return supabase.channel(`messages:${communityId}`)
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'community_messages', filter: `community_id=eq.${communityId}` }, payload => callback(payload.new))
          .subscribe()
      },
    },

    Poll: {
      list: async (communityId) => {
        const { data, error } = await supabase.from('community_polls').select('*').eq('community_id', communityId).order('created_at', { ascending: false })
        return safe(error) ?? data
      },
      create: async (payload) => {
        const { data, error } = await supabase.from('community_polls').insert([payload]).select().single()
        if (error) throw error; return data
      },
      vote: async (pollId, userId, option) => {
        const { data, error } = await supabase.rpc('vote_on_poll', { p_poll_id: pollId, p_user_id: userId, p_option: option })
        if (error) throw error; return data
      },
    },

    Donation: {
      list: async (communityId) => {
        const { data, error } = await supabase.from('community_donations').select('*').eq('community_id', communityId).order('created_at', { ascending: false })
        return safe(error) ?? data
      },
      create: async (payload) => {
        const { data, error } = await supabase.from('community_donations').insert([payload]).select().single()
        if (error) throw error; return data
      },
    },

    SubHub: {
      list: async (communityId) => {
        const { data, error } = await supabase.from('sub_hubs').select('*').eq('community_id', communityId).order('created_at')
        return safe(error) ?? data
      },
      create: async (payload) => {
        const { data, error } = await supabase.from('sub_hubs').insert([payload]).select().single()
        if (error) throw error; return data
      },
    },

    ContactMessage: {
      create: async (payload) => {
        const { data, error } = await supabase.from('contact_messages').insert([payload]).select().single()
        if (error) throw error; return data
      },
    },
  },

  storage: {
    uploadImage: async (bucket, path, file) => {
      const { data, error } = await supabase.storage.from(bucket).upload(path, file, { upsert: true })
      if (error) throw error
      const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(path)
      return publicUrl
    },
  },

  auth: {
    me: async () => { const { data: { user } } = await supabase.auth.getUser(); return user },
    logout: () => supabase.auth.signOut(),
  },
}
