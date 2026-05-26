import { useMemo } from 'react'
import type { PropertyRecord } from '../types/property'
import { calculateKPIs } from '../utils/dataTransforms'

export const useKPIData = (records: PropertyRecord[]) =>
  useMemo(() => calculateKPIs(records), [records])
