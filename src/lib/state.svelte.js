// Shared state that should survive page changes.
// A $state object in a .svelte.js file can be imported by any component.
// We only change its properties (ui.type = 'beach'), never reassign the object itself.

/** The destinations saved to "My trip" (their ids). Kept in localStorage by +layout.svelte. */
export const trip = $state({ ids: /** @type {string[]} */ ([]) });

/** Filter, sort and view of the home page, so they are still set when you come back from a destination. */
export const ui = $state({
	type: 'all', // 'all' | 'beach' | 'culture' | 'nature'
	sort: 'featured', // 'featured' | 'az' | 'region'
	view: 'grid' // 'grid' | 'list'
});
