import axios from 'axios'
import type { PropertyRecord } from '../types/property'
import { normalizeProperties } from '../utils/normalizeProperties'

export const fetchProperties = async (): Promise<PropertyRecord[]> => {
  const response = await axios.get<Partial<PropertyRecord>[]>('/properties.json', {
    timeout: 30000,
  })
  return normalizeProperties(response.data)
}
