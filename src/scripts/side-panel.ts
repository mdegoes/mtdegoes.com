const triggers = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-panel-trigger]'));
const navLinks = document.querySelectorAll<HTMLAnchorElement>('nav a[href^="/#"]');

const panelIds = Array.from(
	new Set(triggers.map((trigger) => trigger.getAttribute('aria-controls')).filter((id): id is string => Boolean(id))),
);

function triggersFor(panelId: string): HTMLButtonElement[] {
	return triggers.filter((trigger) => trigger.getAttribute('aria-controls') === panelId);
}

function setPanelOpen(panelId: string, open: boolean) {
	const panel = document.getElementById(panelId);
	if (!panel) return;

	panel.classList.toggle('is-open', open);
	panel.toggleAttribute('inert', !open);
	panel.setAttribute('aria-hidden', String(!open));
	triggersFor(panelId).forEach((trigger) => trigger.setAttribute('aria-expanded', String(open)));
}

function closeAll() {
	panelIds.forEach((id) => setPanelOpen(id, false));
	document.body.classList.remove('panel-open');
}

function openOnly(panelId: string) {
	panelIds.forEach((id) => setPanelOpen(id, id === panelId));
	document.body.classList.add('panel-open');
}

triggers.forEach((trigger) => {
	trigger.addEventListener('click', () => {
		const panelId = trigger.getAttribute('aria-controls');
		if (!panelId) return;
		const isOpen = trigger.getAttribute('aria-expanded') === 'true';
		isOpen ? closeAll() : openOnly(panelId);
	});
});

panelIds.forEach((id) => {
	const minimizeButton = document.getElementById(id)?.querySelector<HTMLButtonElement>('[data-panel-minimize]');
	minimizeButton?.addEventListener('click', closeAll);
});

navLinks.forEach((link) => {
	link.addEventListener('click', closeAll);
});

document.addEventListener('keydown', (event) => {
	if (event.key === 'Escape' && panelIds.some((id) => document.getElementById(id)?.classList.contains('is-open'))) {
		closeAll();
	}
});
