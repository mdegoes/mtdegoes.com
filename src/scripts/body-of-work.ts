const categoryButtons = document.querySelectorAll<HTMLButtonElement>('[data-category-filter]');
const entries = document.querySelectorAll<HTMLElement>('[data-body-of-work-entry]');
const resultCount = document.querySelector<HTMLElement>('[data-result-count]');
const noResults = document.querySelector<HTMLElement>('[data-no-results]');

function activeCategories(): string[] {
	return Array.from(categoryButtons)
		.filter((button) => button.getAttribute('aria-pressed') === 'true')
		.map((button) => button.dataset.category ?? '');
}

function applyFilters() {
	const selected = activeCategories();

	let visibleCount = 0;

	entries.forEach((entry) => {
		const categories = (entry.dataset.categories ?? '').split(' ');
		const visible = selected.length === 0 || selected.some((category) => categories.includes(category));
		entry.classList.toggle('hidden', !visible);
		if (visible) visibleCount++;
	});

	if (resultCount) {
		resultCount.textContent = `${visibleCount} result${visibleCount === 1 ? '' : 's'}`;
	}
	noResults?.classList.toggle('hidden', visibleCount !== 0);
}

categoryButtons.forEach((button) => {
	button.addEventListener('click', () => {
		const pressed = button.getAttribute('aria-pressed') === 'true';
		button.setAttribute('aria-pressed', String(!pressed));
		applyFilters();
	});
});
