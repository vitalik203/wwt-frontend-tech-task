import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { FilterModal } from '../../../features/filter/ui/FilterModal'
import { useFilterStore } from '../../../shared/store/filterStore'

export const App = () => {
	const { t } = useTranslation('filter')
	const filter = useFilterStore(state => state.filter)
	const [isModalOpen, setIsModalOpen] = useState(false)

	return (
		<main className="flex min-h-dvh w-full flex-col items-center justify-center gap-8 p-8 text-ink">
			<h1 className="text-center text-4xl sm:text-6xl">{t('home.heading')}</h1>

			<button
				type="button"
				onClick={() => setIsModalOpen(true)}
				className="button-primary"
			>
				{t('home.open')}
			</button>

			<section
				aria-labelledby="selected-filter"
				className="w-full max-w-xl"
			>
				<h2
					id="selected-filter"
					className="mb-2 text-xl"
				>
					{t('home.selected')}
				</h2>
				<pre className="overflow-x-auto rounded-lg bg-gray-100 p-4 text-sm">
					{JSON.stringify(filter, null, 2)}
				</pre>
			</section>

			<FilterModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
			/>
		</main>
	)
}
