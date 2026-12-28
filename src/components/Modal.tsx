import { ReactNode, useEffect, useRef } from 'react'

interface ModalProps {
	isOpen: boolean
	onClose: () => void
	titleId: string
	children: ReactNode
}

export const Modal = ({ isOpen, onClose, titleId, children }: ModalProps) => {
	const ref = useRef<HTMLDialogElement>(null)

	useEffect(() => {
		if (isOpen) {
			ref.current?.showModal()
		} else {
			ref.current?.close()
		}
	}, [isOpen])

	return (
		<dialog
			ref={ref}
			onClose={onClose}
			aria-labelledby={titleId}
			className={`m-auto w-[min(80rem,calc(100%-2rem))] max-h-[calc(100dvh-4rem)] flex-col rounded-2xl bg-white text-ink shadow-xl open:flex backdrop:bg-black/25 backdrop:backdrop-blur-sm`}
		>
			{isOpen && children}
		</dialog>
	)
}
