// Click-to-expand for Portfolio tiles.
//
// Clicking a tile (or pressing Enter/Space on it) fades every other item in
// the grid, real tiles and grey fillers alike, to transparent without moving
// them. The clicked image then grows from its tile into the grid's visible
// area, sized to fit the whole image, with its caption underneath.
//
// The enlarged image is a copy laid over the grid (an overlay inside the
// panel). The original tile is only hidden, so the grid's layout never changes
// and the image can shrink back to exactly where it came from.
//
// Close it by clicking anywhere on the overlay or pressing Escape. Escape
// collapses the image first; a second Escape closes the panel as usual.
// Closing the panel, or resizing the window, collapses it instantly.

// Makes this file a module, so its top-level names don't clash with other
// scripts' (e.g. `grid` in portfolio-shuffle.ts) in TypeScript's global scope.
export {};

const DURATION_MS = 350;
const EASING = 'cubic-bezier(0.2, 0, 0, 1)';
const CAPTION_GAP_PX = 16;

const grid = document.getElementById('portfolio-grid');
const panel = grid?.closest<HTMLElement>('[data-panel]');
const scroller = grid?.parentElement;

interface Rect {
	left: number;
	top: number;
	width: number;
	height: number;
}

interface Expanded {
	tile: HTMLElement;
	overlay: HTMLElement;
	backdrop: HTMLElement;
	frame: HTMLElement;
	caption: HTMLElement;
	from: Rect;
	to: Rect;
}

function reducedMotion(): boolean {
	return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function duration(): number {
	return reducedMotion() ? 0 : DURATION_MS;
}

function rectStyle(r: Rect): Keyframe {
	return { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` };
}

function applyRect(el: HTMLElement, r: Rect) {
	Object.assign(el.style, rectStyle(r));
}

if (grid && panel && scroller) {
	let expanded: Expanded | null = null;
	let busy = false;

	const gridItems = () =>
		Array.from(grid.querySelectorAll<HTMLElement>('[data-portfolio-card], [data-portfolio-filler]'));

	// Fades every grid item except `skip`, which the caller hides/shows instantly
	// (it sits under the enlarged copy, so it must never visibly fade itself).
	const fadeItems = (visible: boolean, skip: HTMLElement) => {
		gridItems().forEach((item) => {
			if (item === skip) return;
			item.style.transition = `opacity ${duration()}ms ease-out`;
			item.style.opacity = visible ? '' : '0';
		});
	};

	// The part of the grid currently visible in the panel, relative to the panel.
	const visibleGridRegion = (): Rect => {
		const panelRect = panel.getBoundingClientRect();
		const scrollerRect = scroller.getBoundingClientRect();
		const gridRect = grid.getBoundingClientRect();
		const styles = getComputedStyle(scroller);
		const top = Math.max(gridRect.top, scrollerRect.top + parseFloat(styles.paddingTop));
		const bottom = Math.min(gridRect.bottom, scrollerRect.bottom - parseFloat(styles.paddingBottom));
		return {
			left: gridRect.left - panelRect.left,
			top: top - panelRect.top,
			width: gridRect.width,
			height: Math.max(bottom - top, 0),
		};
	};

	const open = (tile: HTMLElement) => {
		if (expanded || busy) return;
		const img = tile.querySelector('img');
		if (!img) return;

		const region = visibleGridRegion();
		const tileRect = tile.getBoundingClientRect();

		const overlay = document.createElement('div');
		overlay.setAttribute('role', 'dialog');
		overlay.setAttribute('aria-label', tile.querySelector('h3')?.textContent ?? 'Portfolio item');
		overlay.tabIndex = -1;
		overlay.className = 'absolute z-[6] cursor-zoom-out focus:outline-none';
		applyRect(overlay, region);

		const frame = document.createElement('div');
		frame.className = 'absolute overflow-hidden rounded-lg';
		const bigImg = img.cloneNode() as HTMLImageElement;
		bigImg.removeAttribute('loading');
		bigImg.className = 'h-full w-full object-cover';
		frame.appendChild(bigImg);

		const caption = document.createElement('div');
		caption.className = 'absolute inset-x-0 bottom-0';
		caption.style.opacity = '0';
		const company = tile.querySelector('p')?.textContent ?? '';
		const title = tile.querySelector('h3')?.textContent ?? '';
		const story = tile.querySelector('h3 + p')?.textContent ?? '';
		caption.innerHTML = `
			<p class="font-body text-muted text-xs tracking-wide uppercase"></p>
			<h3 class="font-heading text-ink text-2xl"></h3>
			<p class="font-body text-ink/80 mt-1 max-w-2xl text-base"></p>`;
		const [companyEl, titleEl, storyEl] = Array.from(caption.children) as HTMLElement[];
		companyEl.textContent = company;
		titleEl.textContent = title;
		storyEl.textContent = story;

		overlay.append(frame, caption);

		// Semi-transparent white wash over the whole panel, under the enlarged
		// image and caption, so the caption always has a solid-enough backdrop.
		// The panel's Minimize button (z-10) stays above it.
		const backdrop = document.createElement('div');
		backdrop.setAttribute('aria-hidden', 'true');
		backdrop.className = 'bg-paper/85 absolute inset-0 z-[5] cursor-zoom-out backdrop-blur-sm';

		panel.append(backdrop, overlay);

		// Fit the whole image (its natural aspect ratio) into the space above the caption.
		const captionHeight = caption.offsetHeight + CAPTION_GAP_PX;
		const areaWidth = region.width;
		const areaHeight = Math.max(region.height - captionHeight, 0);
		const aspect =
			img.naturalWidth > 0 && img.naturalHeight > 0
				? img.naturalWidth / img.naturalHeight
				: tileRect.width / tileRect.height;
		const width = Math.min(areaWidth, areaHeight * aspect);
		const height = width / aspect;

		const from: Rect = {
			left: tileRect.left - (panel.getBoundingClientRect().left + region.left),
			top: tileRect.top - (panel.getBoundingClientRect().top + region.top),
			width: tileRect.width,
			height: tileRect.height,
		};
		const to: Rect = { left: (areaWidth - width) / 2, top: (areaHeight - height) / 2, width, height };

		applyRect(frame, to);
		tile.style.transition = 'none';
		tile.style.opacity = '0';
		fadeItems(false, tile);
		grid.inert = true;
		// No scroll lock needed: the backdrop covers the panel and isn't inside
		// the scroll container, so wheel/touch scrolling can't reach the grid.
		// (Toggling the container's overflow would add/remove its scrollbar,
		// changing the grid's width and making portfolio-shuffle.ts re-pack it.)

		expanded = { tile, overlay, backdrop, frame, caption, from, to };
		busy = true;
		backdrop.animate([{ opacity: 0 }, { opacity: 1 }], { duration: duration(), easing: 'ease-out' });
		const grow = frame.animate([rectStyle(from), rectStyle(to)], { duration: duration(), easing: EASING });
		grow.finished
			.catch(() => {})
			.then(() => {
				busy = false;
				caption.animate([{ opacity: 0 }, { opacity: 1 }], { duration: duration() / 2, fill: 'forwards' });
			});

		overlay.addEventListener('click', () => close());
		backdrop.addEventListener('click', () => close());
		overlay.focus({ preventScroll: true });
	};

	const close = (instant = false) => {
		// A normal close waits for the grow animation to finish; an instant one
		// (panel closed, window resized) always goes through.
		if (!expanded || (busy && !instant)) return;
		const { tile, overlay, backdrop, frame, caption, from, to } = expanded;
		expanded = null;

		const finish = () => {
			overlay.remove();
			backdrop.remove();
			tile.style.transition = 'none';
			tile.style.opacity = '';
			grid.inert = false;
			busy = false;
			if (!instant) tile.focus({ preventScroll: true });
		};

		if (instant) {
			gridItems().forEach((item) => {
				item.style.transition = 'none';
				item.style.opacity = '';
			});
			finish();
			return;
		}

		busy = true;
		caption.getAnimations().forEach((a) => a.cancel());
		caption.style.opacity = '0';
		fadeItems(true, tile);
		backdrop.animate([{ opacity: 1 }, { opacity: 0 }], {
			duration: duration(),
			easing: 'ease-out',
			fill: 'forwards',
		});
		const shrink = frame.animate([rectStyle(to), rectStyle(from)], {
			duration: duration(),
			easing: EASING,
			fill: 'forwards',
		});
		shrink.finished.catch(() => {}).then(finish);
	};

	grid.addEventListener('click', (event) => {
		const tile = (event.target as Element).closest<HTMLElement>('[data-portfolio-card]');
		if (tile) open(tile);
	});

	grid.addEventListener('keydown', (event) => {
		if (event.key !== 'Enter' && event.key !== ' ') return;
		const tile = (event.target as Element).closest<HTMLElement>('[data-portfolio-card]');
		if (!tile) return;
		event.preventDefault();
		open(tile);
	});

	// Capture phase, so this runs before side-panel.ts's document-level Escape
	// handler and can stop it: the first Escape only collapses the image.
	document.addEventListener(
		'keydown',
		(event) => {
			if (event.key === 'Escape' && expanded) {
				event.stopPropagation();
				close();
			}
		},
		{ capture: true },
	);

	new MutationObserver(() => {
		if (!panel.classList.contains('is-open')) close(true);
	}).observe(panel, { attributes: true, attributeFilter: ['class'] });

	// Width only: mobile browsers fire height-only resizes as the address bar
	// shows and hides, which shouldn't collapse the image.
	let lastWidth = window.innerWidth;
	window.addEventListener('resize', () => {
		if (window.innerWidth === lastWidth) return;
		lastWidth = window.innerWidth;
		close(true);
	});
}
