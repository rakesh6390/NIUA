export type PropertyStatus = 'Approved' | 'Rejected' | 'Pending'

export type PropertyType =
  | 'Residential'
  | 'Commercial'
  | 'Industrial'
  | 'Agricultural'
  | 'Mixed Use'

export interface PropertyRecord {
  property_id: string
  tenant: string
  owner_name: string
  property_type: PropertyType
  ward: string
  area_sqft: number
  status: PropertyStatus
  annual_tax_inr: number
  collection_inr: number
  registration_date: string
  floor_count: number
  address: string
}

export interface KPIData {
  totalRegistered: number
  totalApproved: number
  totalRejected: number
  totalCollection: number
}

export interface CityCollectionPoint {
  city: string
  collection: number
}

export interface CityDistributionPoint {
  city: string
  count: number
}

export interface CityStatusPoint {
  city: string
  Approved: number
  Rejected: number
  Pending: number
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  createdAt: string
}
