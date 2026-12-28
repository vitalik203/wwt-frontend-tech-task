import { toggleOption } from './toggleOption'

describe('toggleOption', () => {
	it('adds a filter, extends it and removes it once it is empty', () => {
		const one = toggleOption([], 'BED_TYPE', 'twin-beds')
		const two = toggleOption(one, 'BED_TYPE', 'double-bed')

		expect(two).toEqual([
			{
				id: 'BED_TYPE',
				type: 'OPTION',
				optionsIds: ['twin-beds', 'double-bed']
			}
		])
		expect(
			toggleOption(
				toggleOption(two, 'BED_TYPE', 'twin-beds'),
				'BED_TYPE',
				'double-bed'
			)
		).toEqual([])
	})
})
