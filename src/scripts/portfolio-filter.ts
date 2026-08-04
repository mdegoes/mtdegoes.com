const FILTER_BUTTON_SELECTOR = '[data-filter]';
const CARD_SELECTOR = '[data-portfolio-card]';

function applyFilter(filter: string) {
	document.querySelectorAll<HTMLButtonElement>(FILTER_BUTTON_SELECTOR).forEach((button) => {
		button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
	});

	document.querySelectorAll<HTMLElement>(CARD_SELECTOR).forEach((card) => {
		const matches = filter === 'all' || card.dataset.category === filter;
		card.classList.toggle('hidden', !matches);
	});
}

document.querySelectorAll<HTMLButtonElement>(FILTER_BUTTON_SELECTOR).forEach((button) => {
	button.addEventListener('click', () => {
		applyFilter(button.dataset.filter ?? 'all');
	});
});
