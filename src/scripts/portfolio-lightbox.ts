interface PortfolioItem {
	slug: string;
	category: 'project' | 'resource';
	title: string;
	company: string;
	story: string;
	image: string;
	alt: string;
}

const dataEl = document.getElementById('portfolio-data');
const dialog = document.querySelector<HTMLDialogElement>('[data-portfolio-dialog]');

if (dataEl && dialog) {
	const dialogEl: HTMLDialogElement = dialog;
	const items: PortfolioItem[] = JSON.parse(dataEl.textContent ?? '[]');
	const image = dialogEl.querySelector<HTMLImageElement>('[data-portfolio-dialog-image]');
	const company = dialogEl.querySelector<HTMLElement>('[data-portfolio-dialog-company]');
	const title = dialogEl.querySelector<HTMLElement>('[data-portfolio-dialog-title]');
	const story = dialogEl.querySelector<HTMLElement>('[data-portfolio-dialog-story]');
	const closeButton = dialogEl.querySelector<HTMLButtonElement>('[data-portfolio-close]');

	function openItem(slug: string) {
		const item = items.find((candidate) => candidate.slug === slug);
		if (!item || !image || !company || !title || !story) return;

		image.src = item.image;
		image.alt = item.alt;
		company.textContent = item.company;
		title.textContent = item.title;
		story.textContent = item.story;
		dialogEl.showModal();
	}

	document.querySelectorAll<HTMLButtonElement>('[data-portfolio-trigger]').forEach((trigger) => {
		trigger.addEventListener('click', () => {
			if (trigger.dataset.slug) openItem(trigger.dataset.slug);
		});
	});

	closeButton?.addEventListener('click', () => dialogEl.close());

	dialogEl.addEventListener('click', (event) => {
		if (event.target === dialogEl) dialogEl.close();
	});
}
