// Portfolio collage layout.
//
// Tiles are shuffled and given a random size once per page load, then packed
// into explicit rows that always span 100% of the grid's width. Light-grey
// decorative filler blocks make up the difference:
// - an occasional fixed-width filler *before* a tile, for a looser, abstract feel;
// - a flexible filler at the end of each row that takes whatever space is left.
// If a row's leftover space is too thin for a filler to read as a block, the
// row's tiles stretch to absorb it instead (images use object-cover, so they
// crop rather than distort). Every item in a row stretches to the row's
// height, so rows are flush on all sides and the whole thing reads as a grid.
//
// The rows are rebuilt whenever the grid's width changes, since what fits on a
// line depends on it.

const TILE_SIZES = [
	{ cls: 'w-56', px: 224 },
	{ cls: 'w-72', px: 288 },
	{ cls: 'w-96', px: 384 },
] as const;
const TILE_SIZE_CLASSES = TILE_SIZES.map((s) => s.cls);

const GAP_PX = 16; // must match the `gap-4` used on the grid and on each row
const INNER_FILLER_WIDTHS_PX = [64, 128, 192] as const;
const INNER_FILLER_CHANCE = 0.3;
const MIN_END_FILLER_PX = 48;

const grid = document.getElementById('portfolio-grid');

function pick<T>(items: readonly T[]): T {
	return items[Math.floor(Math.random() * items.length)];
}

function makeFiller(widthPx?: number): HTMLElement {
	const filler = document.createElement('div');
	filler.setAttribute('aria-hidden', 'true');
	filler.dataset.portfolioFiller = '';
	filler.className = 'bg-surface-100 min-h-24 rounded-lg';
	if (widthPx === undefined) {
		filler.classList.add('grow', 'basis-0');
	} else {
		filler.classList.add('shrink-0');
		filler.style.width = `${widthPx}px`;
	}
	return filler;
}

function makeRow(): HTMLElement {
	const row = document.createElement('div');
	// w-full: the grid itself stays `flex flex-wrap` (the no-JS fallback), so
	// each row must claim a whole line of it.
	row.className = 'flex w-full gap-4';
	return row;
}

interface PlacedTile {
	el: HTMLElement;
	widthPx: number;
	// Decided once per page load, so re-packing on resize doesn't reshuffle
	// the grey blocks: the width of the filler to try before this tile, if any.
	innerFillerPx: number | null;
}

if (grid) {
	const tiles: PlacedTile[] = Array.from(
		grid.querySelectorAll<HTMLElement>('[data-portfolio-card]'),
	).map((el) => {
		const size = pick(TILE_SIZES);
		el.classList.remove(...TILE_SIZE_CLASSES);
		el.classList.add(size.cls);
		const innerFillerPx = Math.random() < INNER_FILLER_CHANCE ? pick(INNER_FILLER_WIDTHS_PX) : null;
		return { el, widthPx: size.px, innerFillerPx };
	});

	for (let i = tiles.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[tiles[i], tiles[j]] = [tiles[j], tiles[i]];
	}

	let lastWidth = -1;

	const layout = () => {
		const gridWidth = grid.clientWidth;
		if (gridWidth <= 0 || gridWidth === lastWidth) return;
		lastWidth = gridWidth;

		const rows: HTMLElement[] = [];
		let row = makeRow();
		let rowTiles: HTMLElement[] = [];
		let used = 0; // px consumed in the current row, including gaps

		const closeRow = () => {
			const leftover = gridWidth - used;
			if (leftover >= GAP_PX + MIN_END_FILLER_PX) {
				row.appendChild(makeFiller());
			} else {
				rowTiles.forEach((t) => t.classList.add('grow'));
			}
			rows.push(row);
			row = makeRow();
			rowTiles = [];
			used = 0;
		};

		const widthWithGap = (px: number) => (used === 0 ? px : used + GAP_PX + px);

		for (const tile of tiles) {
			tile.el.classList.remove('grow');
			const tileWidth = Math.min(tile.widthPx, gridWidth);

			if (rowTiles.length > 0 && widthWithGap(tileWidth) > gridWidth) {
				closeRow();
			}

			if (tile.innerFillerPx !== null) {
				const fillerWidth = tile.innerFillerPx;
				const afterFiller = widthWithGap(fillerWidth);
				if (afterFiller + GAP_PX + tileWidth <= gridWidth) {
					row.appendChild(makeFiller(fillerWidth));
					used = afterFiller;
				}
			}

			row.appendChild(tile.el);
			rowTiles.push(tile.el);
			used = widthWithGap(tileWidth);
		}

		if (rowTiles.length > 0) closeRow();

		grid.replaceChildren(...rows);
	};

	layout();
	new ResizeObserver(layout).observe(grid);
}
