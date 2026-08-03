const header = document.querySelector('header');

if (header) {
	const setHeaderHeight = () => {
		document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);
	};

	setHeaderHeight();
	new ResizeObserver(setHeaderHeight).observe(header);
}
