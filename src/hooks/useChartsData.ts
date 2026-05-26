import { useMemo } from 'react'
import type { PropertyRecord } from '../types/property'
import {
  getCityDistribution,
  getCityWiseCollection,
  getCityWiseStatus,
} from '../utils/dataTransforms'

export const useChartsData = (records: PropertyRecord[]) =>
  useMemo(
    () => ({
      cityCollection: getCityWiseCollection(records),
      cityDistribution: getCityDistribution(records),
      cityWiseStatus: getCityWiseStatus(records),
    }),
    [records],
  )
