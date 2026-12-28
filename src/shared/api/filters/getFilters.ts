import type { FilterItem } from '../types/Filter'

export const getFilters = async (): Promise<FilterItem[]> => {
	const { default: data } = await import('../../temp/filterData.json')

	return data.filterItems as FilterItem[]
}
