const SIZE_CLASSES = ['w-56', 'w-72', 'w-96'] as const;

const grid = document.getElementById('portfolio-grid');

if (grid) {
	const tiles = Array.from(grid.children) as HTMLElement[];

	for (let i = tiles.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[tiles[i], tiles[j]] = [tiles[j], tiles[i]];
	}

	tiles.forEach((tile) => {
		tile.classList.remove(...SIZE_CLASSES);
		const size = SIZE_CLASSES[Math.floor(Math.random() * SIZE_CLASSES.length)];
		tile.classList.add(size);
		grid.appendChild(tile);
	});
}
