import { useQuery } from '@tanstack/react-query'

import { getFilters } from './getFilters'

export const useFiltersQuery = () =>
	useQuery({ queryKey: ['filters'], queryFn: getFilters })
