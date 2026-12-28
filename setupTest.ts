// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom'

// jsdom does not implement the modal methods of <dialog>
HTMLDialogElement.prototype.showModal = function () {
	this.open = true
}

HTMLDialogElement.prototype.close = function () {
	if (this.open) {
		this.open = false
		this.dispatchEvent(new Event('close'))
	}
}
