import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fireEvent, render, screen } from '@testing-library/react'

import '../../../shared/i18n'
import { useFilterStore } from '../../../shared/store/filterStore'
import { App } from './App'

const click = (name: string) =>
	fireEvent.click(screen.getByRole('button', { name }))

const gym = () => screen.findByRole('checkbox', { name: 'Gym' })

const openFilters = async () => {
	click('Open filters')
	return gym()
}

describe('filter flow', () => {
	beforeEach(() => {
		useFilterStore.setState({ filter: [] })
		render(
			<QueryClientProvider client={new QueryClient()}>
				<App />
			</QueryClientProvider>
		)
	})

	it('saves the selection after confirmation and pre-fills it', async () => {
		fireEvent.click(await openFilters())
		click('Apply')
		expect(useFilterStore.getState().filter).toEqual([])
		click('Apply new filter')

		expect(useFilterStore.getState().filter).toEqual([
			{
				id: 'HEALTH_ENTERTAINMENT_SPORTS',
				type: 'OPTION',
				optionsIds: ['gym']
			}
		])
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
		expect(await openFilters()).toBeChecked()
	})

	it('keeps the previous selection when the old filter is chosen', async () => {
		fireEvent.click(await openFilters())
		click('Apply')
		click('Use old filter')

		expect(useFilterStore.getState().filter).toEqual([])
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
		expect(await openFilters()).not.toBeChecked()
	})

	it('discards unapplied changes when the modal is closed', async () => {
		fireEvent.click(await openFilters())
		click('Close')

		expect(await openFilters()).not.toBeChecked()
	})
})
