// Runs before the destination page renders (on the server and in the browser).
// [id] in the folder name means: /kyoto, /bali, ... all use this one page.
import { error } from '@sveltejs/kit';
import { destinations, byId } from '#lib/destinations.js';

export function load({ params }) {
	const d = byId(params.id);
	if (!d) error(404, 'Destination not found');

	// neighbours for the Previous / Next links (the list wraps around)
	const i = destinations.indexOf(d);
	const n = destinations.length;
	return {
		d,
		prev: destinations[(i - 1 + n) % n],
		next: destinations[(i + 1) % n]
	};
}
