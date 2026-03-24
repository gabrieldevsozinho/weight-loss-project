export type SubscriptionStatus =
  | 'trialing'
  | 'active'
  | 'canceled'
  | 'past_due'
  | 'unpaid'
  | 'incomplete'
  | 'incomplete_expired'
  | 'paused'

export interface Tenant {
  id: string
  name: string
  slug: string
  logo_url?: string
  primary_color: string
  custom_domain?: string
  settings: Record<string, unknown>
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Plan {
  id: string
  name: string
  description?: string
  price_cents: number
  currency: string
  interval: 'month' | 'year'
  stripe_price_id?: string
  features: string[]
  is_active: boolean
}

export interface Subscription {
  id: string
  tenant_id: string
  plan_id?: string
  stripe_subscription_id?: string
  stripe_customer_id?: string
  status: SubscriptionStatus
  trial_start?: string
  trial_end?: string
  current_period_start?: string
  current_period_end?: string
  cancel_at?: string
  canceled_at?: string
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  tenant_id: string
  email: string
  full_name?: string
  avatar_url?: string
  role: 'owner' | 'admin' | 'member'
  birth_date?: string
  gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say'
  height_cm?: number
  initial_weight_kg?: number
  goal_weight_kg?: number
  activity_level: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'
  unit_system: 'metric' | 'imperial'
  timezone: string
  notifications_enabled: boolean
  onboarding_completed: boolean
  created_at: string
  updated_at: string
}

export interface WeightRecord {
  id: string
  tenant_id: string
  user_id: string
  recorded_at: string
  weight_kg: number
  body_fat_percentage?: number
  notes?: string
  created_at: string
  updated_at: string
}

export interface BodyMeasurementRecord {
  id: string
  tenant_id: string
  user_id: string
  recorded_at: string
  waist_cm?: number
  arm_cm?: number
  chest_cm?: number
  hip_cm?: number
  thigh_cm?: number
  calf_cm?: number
  neck_cm?: number
  notes?: string
  created_at: string
  updated_at: string
}

export interface WorkoutRecord {
  id: string
  tenant_id: string
  user_id: string
  recorded_at: string
  duration_minutes: number
  workout_type: 'general' | 'strength' | 'cardio' | 'hiit' | 'crossfit' | 'yoga' | 'pilates' | 'stretching' | 'other'
  intensity: 'low' | 'moderate' | 'high' | 'very_high'
  calories_burned?: number
  notes?: string
  created_at: string
  updated_at: string
}

export interface RunRecord {
  id: string
  tenant_id: string
  user_id: string
  recorded_at: string
  duration_minutes: number
  distance_km?: number
  avg_pace_seconds_per_km?: number
  avg_heart_rate?: number
  calories_burned?: number
  notes?: string
  created_at: string
  updated_at: string
}
