import { FormEvent, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useFiltersQuery } from '../../../shared/api/filters/useFiltersQuery'
import type { SearchRequestFilter } from '../../../shared/api/types/SearchRequest/SearchRequestFilter'
import { toggleOption } from '../model/toggleOption'
import { FilterSection } from './FilterSection'

interface FilterFormProps {
	initialFilter: SearchRequestFilter
	onApply: (filter: SearchRequestFilter) => void
}

export const FilterForm = ({ initialFilter, onApply }: FilterFormProps) => {
	const { t } = useTranslation('filter')
	const { data, isPending, isError, refetch } = useFiltersQuery()
	const [draft, setDraft] = useState(initialFilter)

	const handleSubmit = (e: FormEvent) => {
		e.preventDefault()
		onApply(draft)
	}

	if (isPending) {
		return (
			<p
				role="status"
				className="p-8 text-center"
			>
				{t('loading')}
			</p>
		)
	}

	if (isError) {
		return (
			<div
				role="alert"
				className="p-8 text-center"
			>
				<p className="mb-4">{t('error')}</p>
				<button
					type="button"
					onClick={() => refetch()}
					className="cursor-pointer underline"
				>
					{t('retry')}
				</button>
			</div>
		)
	}

	return (
		<form
			onSubmit={handleSubmit}
			className="flex min-h-0 flex-col"
		>
			<div className="overflow-y-auto px-8">
				{data.map(item => (
					<div
						key={item.id}
						className="border-b border-line py-10 last:border-b-0"
					>
						<FilterSection
							item={item}
							selectedIds={
								draft.find(({ id }) => id === item.id)?.optionsIds ?? []
							}
							onToggle={optionId =>
								setDraft(prev => toggleOption(prev, item.id, optionId))
							}
						/>
					</div>
				))}
			</div>

			<footer className="grid grid-cols-1 items-center gap-4 border-t border-line p-8 sm:grid-cols-[1fr_auto_1fr]">
				<button
					type="submit"
					className="button-primary sm:col-start-2"
				>
					{t('apply')}
				</button>
				<button
					type="button"
					onClick={() => setDraft([])}
					className="cursor-pointer underline sm:justify-self-end"
				>
					{t('clearAll')}
				</button>
			</footer>
		</form>
	)
}
