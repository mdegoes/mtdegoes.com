const DURATION_MS = 350;

function easeOutQuad(t: number): number {
	return t * (2 - t);
}

function getHeaderOffset(): number {
	const raw = getComputedStyle(document.documentElement).getPropertyValue('--header-height');
	return parseFloat(raw) || 0;
}

function animateScrollTo(targetY: number) {
	const startY = window.scrollY;
	const distance = targetY - startY;
	const startTime = performance.now();

	function step(now: number) {
		const progress = Math.min((now - startTime) / DURATION_MS, 1);
		window.scrollTo(0, startY + distance * easeOutQuad(progress));
		if (progress < 1) requestAnimationFrame(step);
	}

	requestAnimationFrame(step);
}

document.addEventListener('click', (event) => {
	const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
	if (!link) return;

	const url = new URL(link.href, window.location.href);
	if (url.pathname !== window.location.pathname || !url.hash) return;

	const target = document.getElementById(url.hash.slice(1));
	if (!target) return;

	event.preventDefault();

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		target.scrollIntoView();
	} else {
		const targetY = target.getBoundingClientRect().top + window.scrollY - getHeaderOffset();
		animateScrollTo(targetY);
	}

	history.pushState(null, '', url.hash);
});
