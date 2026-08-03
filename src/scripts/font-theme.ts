const STORAGE_KEY = 'font-theme';
const COMIC_THEME = 'comic';

function currentTheme(): string {
	return document.documentElement.getAttribute('data-font-theme') ?? 'editorial';
}

function applyTheme(theme: string) {
	if (theme === COMIC_THEME) {
		document.documentElement.setAttribute('data-font-theme', COMIC_THEME);
	} else {
		document.documentElement.removeAttribute('data-font-theme');
	}
	try {
		localStorage.setItem(STORAGE_KEY, theme);
	} catch {
		// localStorage unavailable (private browsing, etc.) — toggle still works for this page view
	}
}

document.querySelectorAll<HTMLButtonElement>('[data-font-theme-toggle]').forEach((button) => {
	button.addEventListener('click', () => {
		const next = currentTheme() === COMIC_THEME ? 'editorial' : COMIC_THEME;
		applyTheme(next);
	});
});
