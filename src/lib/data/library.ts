/**
 * The library: books and films as DATA, separated from how any page shows
 * them. /books renders full shelves, the home page renders compact strips,
 * and both stay in sync because there is exactly one list to edit.
 *
 * Covers are self-hosted under static/covers/ — fetched once by
 * `bun scripts/fetch-covers.ts` (Open Library by ISBN for books, the iTunes
 * search API for film posters; both keyless). The site never hotlinks at
 * runtime: a forever-portfolio shouldn't rot when someone else's CDN moves.
 * An item with no cover file renders as a typographic spine, so adding a
 * title before fetching its art degrades gracefully.
 */

export interface LibraryItem {
	title: string;
	/** author (books) / director (films) */
	by: string;
	year?: number;
	/** one-line why — the margin note, not a review */
	note?: string;
	/** books: drives the Open Library cover fetch */
	isbn?: string;
	/** films: search term for the iTunes poster fetch (defaults to title) */
	search?: string;
}

export interface Shelf {
	label: string;
	items: LibraryItem[];
}

/** /covers/<slug>.jpg — shared by the fetch script and the renderer. */
export function coverPath(item: LibraryItem): string {
	const slug = item.title
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
	return `/covers/${slug}.jpg`;
}

export const bookshelf: Shelf[] = [
	{
		label: 'ALL-TIME FAVORITES',
		items: [
			{
				title: 'Thinking Fast and Slow',
				by: 'Daniel Kahneman',
				note: '1st principle thinking',
				isbn: '9780374275631'
			}
		]
	},
	{
		label: 'COMPUTATION & CODE',
		items: [
			{
				title: 'Structure and Interpretation of Computer Programs',
				by: 'Abelson & Sussman',
				note: 'the ur-text',
				isbn: '9780262011532'
			},
			{
				title: 'The Elements of Computing Systems',
				by: 'Nisan & Schocken',
				note: 'NAND to Tetris',
				isbn: '9780262640688'
			},
			{
				title: 'A Philosophy of Software Design',
				by: 'John Ousterhout',
				note: 'complexity as enemy',
				isbn: '9781732102200'
			}
		]
	},
	{
		label: 'DESIGN & SYSTEMS',
		items: [
			{
				title: 'The Design of Everyday Things',
				by: 'Don Norman',
				note: 'affordances',
				isbn: '9780465050659'
			},
			{
				title: 'Design as Art',
				by: 'Bruno Munari',
				note: 'function becomes form',
				isbn: '9780141035819'
			},
			{
				title: 'Speculative Everything',
				by: 'Dunne & Raby',
				note: 'design as critique',
				isbn: '9780262019842'
			}
		]
	},
	{
		label: 'LITERARY & THEORY',
		items: [
			{
				title: 'Pale Fire',
				by: 'Vladimir Nabokov',
				note: 'the unreliable poem',
				isbn: '9780679723424'
			},
			{
				title: 'House of Leaves',
				by: 'Mark Z. Danielewski',
				note: 'typography as architecture',
				isbn: '9780375703768'
			},
			{
				title: 'The Poetics of Space',
				by: 'Gaston Bachelard',
				note: 'the intimate immensity',
				isbn: '9780143107521'
			}
		]
	},
	{
		label: 'SCI-FI & FUTURES',
		items: [
			{
				title: 'Neuromancer',
				by: 'William Gibson',
				note: 'the sky above the port',
				isbn: '9780441569595'
			},
			{
				title: 'Blindsight',
				by: 'Peter Watts',
				note: 'consciousness is a bug',
				isbn: '9780765312181'
			},
			{
				title: 'The Three-Body Problem',
				by: 'Liu Cixin',
				note: 'cosmic sociology',
				isbn: '9780765382030'
			}
		]
	},
	{
		label: 'TECHNICAL MONOGRAPHS',
		items: [
			{
				title: 'Real-Time Rendering',
				by: 'Akenine-Möller et al.',
				note: 'the graphics bible',
				isbn: '9781138627000'
			},
			{
				title: 'Physically Based Rendering',
				by: 'Pharr, Jakob, Humphreys',
				note: 'from theory to implementation',
				isbn: '9780128006450'
			},
			{
				title: 'GPU Gems (I-III)',
				by: 'NVIDIA / various',
				note: 'the shader canon',
				isbn: '9780321228321'
			}
		]
	}
];

export const films: Shelf[] = [
	{
		label: 'FILMS',
		items: [
			{
				title: 'Eternal Sunshine of the Spotless Mind',
				by: 'Michel Gondry',
				year: 2004,
				note: 'memory as medium'
			}
		]
	}
];

/** Flat views for compact strips (home page) and the cover fetcher. */
export const allBooks: LibraryItem[] = bookshelf.flatMap((s) => s.items);
export const allFilms: LibraryItem[] = films.flatMap((s) => s.items);
