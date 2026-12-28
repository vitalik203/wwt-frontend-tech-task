import type { FilterItem } from '../../../shared/api/types/Filter'

interface FilterSectionProps {
	item: FilterItem
	selectedIds: string[]
	onToggle: (optionId: string) => void
}

export const FilterSection = ({
	item,
	selectedIds,
	onToggle
}: FilterSectionProps) => (
	<fieldset>
		<legend className="mb-6 text-2xl font-medium">{item.name}</legend>
		<ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
			{item.options.map(option => (
				<li key={option.id}>
					<label
						title={option.description}
						className="flex cursor-pointer items-center gap-4 text-base leading-5"
					>
						<input
							type="checkbox"
							checked={selectedIds.includes(option.id)}
							onChange={() => onToggle(option.id)}
							className="checkbox"
						/>
						{option.name}
					</label>
				</li>
			))}
		</ul>
	</fieldset>
)
