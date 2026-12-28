import { FilterType } from '../../../shared/api/types/Filter'
import type { SearchRequestFilter } from '../../../shared/api/types/SearchRequest/SearchRequestFilter'

export const toggleOption = (
	filter: SearchRequestFilter,
	filterId: string,
	optionId: string
): SearchRequestFilter => {
	const current = filter.find(item => item.id === filterId)

	if (!current) {
		return [
			...filter,
			{ id: filterId, type: FilterType.OPTION, optionsIds: [optionId] }
		]
	}

	const optionsIds = current.optionsIds.includes(optionId)
		? current.optionsIds.filter(id => id !== optionId)
		: [...current.optionsIds, optionId]

	return optionsIds.length
		? filter.map(item => (item === current ? { ...current, optionsIds } : item))
		: filter.filter(item => item !== current)
}
