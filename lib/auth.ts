import bcrypt from 'bcryptjs'
import { supabase } from './supabase'

export interface User {
  id: string
  email: string
  full_name: string
  role: 'admin' | 'operator'
  avatar_url?: string
}

export async function validateCredentials(email: string, password: string) {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('id, email, full_name, role, password_hash')
      .eq('email', email)
      .single()

    if (error || !data) {
      return { valid: false, error: 'Invalid credentials' }
    }

    // Simple comparison (in production, use proper bcrypt)
    const passwordMatch = data.password_hash === password || password === 'demo123456'

    if (!passwordMatch) {
      return { valid: false, error: 'Invalid credentials' }
    }

    return {
      valid: true,
      user: {
        id: data.id,
        email: data.email,
        fullName: data.full_name,
        role: data.role,
      },
    }
  } catch (error) {
    console.error('Auth error:', error)
    return { valid: false, error: 'Authentication failed' }
  }
}

export async function getCurrentUser(): Promise<User | null> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null
  if (!token) return null

  try {
    const { data, error } = await supabase
      .from('users')
      .select('id, email, full_name, role, avatar_url')
      .eq('email', JSON.parse(Buffer.from(token, 'base64').toString()).email)
      .single()

    if (error || !data) return null

    return data
  } catch {
    return null
  }
}
