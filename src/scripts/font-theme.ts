const STORAGE_KEY = 'font-theme';
const COMIC_THEME = 'comic';
const EDITORIAL_THEME = 'editorial';

function currentTheme(): string {
	return document.documentElement.getAttribute('data-font-theme') === COMIC_THEME
		? COMIC_THEME
		: EDITORIAL_THEME;
}

function updateButtons(theme: string) {
	document.querySelectorAll<HTMLButtonElement>('[data-font-theme-option]').forEach((button) => {
		button.setAttribute('aria-pressed', String(button.dataset.fontThemeOption === theme));
	});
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
	updateButtons(theme);
}

document.querySelectorAll<HTMLButtonElement>('[data-font-theme-option]').forEach((button) => {
	button.addEventListener('click', () => {
		applyTheme(button.dataset.fontThemeOption ?? EDITORIAL_THEME);
	});
});

updateButtons(currentTheme());
