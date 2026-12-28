import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Modal } from '../../../components/Modal'
import type { SearchRequestFilter } from '../../../shared/api/types/SearchRequest/SearchRequestFilter'
import { useFilterStore } from '../../../shared/store/filterStore'
import { CloseButton } from './CloseButton'
import { FilterForm } from './FilterForm'

interface FilterModalProps {
	isOpen: boolean
	onClose: () => void
}

export const FilterModal = ({ isOpen, onClose }: FilterModalProps) => {
	const { t } = useTranslation('filter')
	const titleId = useId()
	const confirmTitleId = useId()
	const filter = useFilterStore(state => state.filter)
	const setFilter = useFilterStore(state => state.setFilter)
	const [pending, setPending] = useState<SearchRequestFilter | null>(null)

	const closeAll = () => {
		setPending(null)
		onClose()
	}

	const handleConfirm = () => {
		if (pending) {
			setFilter(pending)
		}
		closeAll()
	}

	return (
		<>
			<Modal
				isOpen={isOpen}
				onClose={onClose}
				titleId={titleId}
			>
				<header className="relative mx-8 border-b border-line py-8 text-center">
					<h2
						id={titleId}
						className="text-[2.5rem] leading-12 font-medium"
					>
						{t('title')}
					</h2>
					<CloseButton
						onClick={onClose}
						className="-right-2"
					/>
				</header>
				<FilterForm
					initialFilter={filter}
					onApply={setPending}
				/>
			</Modal>

			<Modal
				isOpen={pending !== null}
				onClose={() => setPending(null)}
				titleId={confirmTitleId}
			>
				<header className="relative px-20 pt-8 text-center">
					<h2
						id={confirmTitleId}
						className="text-[2.5rem] leading-12 font-medium"
					>
						{t('confirm.title')}
					</h2>
					<CloseButton
						onClick={() => setPending(null)}
						className="right-6"
					/>
				</header>
				<div className="flex flex-col justify-center gap-4 px-8 pt-28 pb-8 sm:flex-row sm:gap-8">
					<button
						type="button"
						onClick={closeAll}
						className="button-secondary"
					>
						{t('confirm.useOld')}
					</button>
					<button
						type="button"
						onClick={handleConfirm}
						className="button-primary"
					>
						{t('confirm.applyNew')}
					</button>
				</div>
			</Modal>
		</>
	)
}
