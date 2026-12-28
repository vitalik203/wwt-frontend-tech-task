import { useTranslation } from 'react-i18next'

interface CloseButtonProps {
	onClick: () => void
	className: string
}

export const CloseButton = ({ onClick, className }: CloseButtonProps) => {
	const { t } = useTranslation('filter')

	return (
		<button
			type="button"
			onClick={onClick}
			aria-label={t('close')}
			className={`absolute top-1/2 -translate-y-1/2 cursor-pointer p-2 ${className}`}
		>
			<svg
				aria-hidden="true"
				viewBox="0 0 24 24"
				className="size-6 stroke-current stroke-2"
			>
				<path d="M3 3l18 18M21 3L3 21" />
			</svg>
		</button>
	)
}
