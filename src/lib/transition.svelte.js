// One helper that every View Transition on the site goes through.
//
// View transition TYPES let CSS pick an animation:
//   document.startViewTransition({ update, types: ['next'] })
//   html:active-view-transition-type(next)::view-transition-old(*) { ... }
//
// Not every browser knows types yet (Firefox's first version did not), so those
// get a data attribute on <html> instead: <html data-vt-type="next">.
// layout.css has rules for both, so the animation looks the same everywhere.

/** Does this browser support view transition types? */
export const typesSupported = () => typeof ViewTransition !== 'undefined' && 'types' in ViewTransition.prototype;

/** Shown in the presenter tools (step 9): which kind of transition ran last */
export const vtInfo = $state({ last: 'none yet' });

/**
 * Start a same-document view transition.
 * @param {() => void | Promise<void>} update  changes the DOM
 * @param {string} [type]  e.g. 'next', 'prev', 'tab-next', 'tab-prev'; empty = default animation
 * @returns {ViewTransition | null}
 */
export function transition(update, type = '') {
	// No View Transitions in this browser (or reduced motion is handled by CSS): just update
	if (!document.startViewTransition) {
		update();
		return null;
	}

	const root = document.documentElement;
	let t;

	if (type && typesSupported()) {
		t = document.startViewTransition({ update, types: [type] });
		vtInfo.last = `types: ['${type}']`;
	} else {
		if (type) root.dataset.vtType = type; // fallback
		t = document.startViewTransition(update);
		vtInfo.last = type ? `data-vt-type="${type}" (fallback)` : 'no type (default)';
	}

	// remove the fallback attribute when this transition is over
	t.finished.finally(() => {
		if (root.dataset.vtType === type) delete root.dataset.vtType;
	});
	return t;
}
