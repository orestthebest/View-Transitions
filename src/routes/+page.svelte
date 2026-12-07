<script>
	// Home page: headline, photo mosaic, filters and the destination grid.
	import { destinations, byId } from '#lib/destinations.js';
	import { ui } from '#lib/state.svelte.js';
	import Card from '#lib/components/Card.svelte';
	import Photo from '#lib/components/Photo.svelte';
	import { flushSync } from 'svelte';

	// The buttons of the three control groups: [value, label]
	const TYPES = [['all', 'All'], ['beach', 'Beaches'], ['culture', 'Culture'], ['nature', 'Nature']];
	const SORTS = [['featured', 'Featured'], ['az', 'A to Z'], ['region', 'By region']];
	const VIEWS = [['grid', 'Grid'], ['list', 'List']];
	const groups = [
		{ label: 'Show', key: 'type', items: TYPES },
		{ label: 'Order', key: 'sort', items: SORTS },
		{ label: 'View', key: 'view', items: VIEWS }
	];

	// The four big photos at the top
	const featured = ['maldives', 'kyoto', 'torres-del-paine', 'marrakech'].map(byId);

	// The visible destinations: filtered and sorted. $derived recalculates when ui changes.
	const list = $derived(
		destinations
			.filter((d) => ui.type === 'all' || d.types.includes(ui.type))
			.toSorted((a, b) => {
				if (ui.sort === 'az') return a.name.localeCompare(b.name);
				if (ui.sort === 'region') return a.region.localeCompare(b.region) || a.name.localeCompare(b.name);
				return destinations.indexOf(a) - destinations.indexOf(b); // featured = order in the data file
			})
	);

	/**
	 * Called by every control button.
	 * This is a same-page View Transition: no navigation, we just change the DOM.
	 * Every card has its own name (match-element, see Card.svelte), so the browser
	 * moves each card from its old place to its new place.
	 */
	function choose(key, value) {
		if (ui[key] === value) return;

		// Old browsers: change without animation
		if (!document.startViewTransition) {
			ui[key] = value;
			return;
		}

		document.startViewTransition(() => {
			// Svelte normally updates the DOM a moment later. flushSync() makes it update
			// right now, inside the callback, so the browser's "new" picture shows the new list.
			flushSync(() => {
				ui[key] = value;
			});
		});
	}
</script>

<svelte:head><title>Farflung — Travel</title></svelte:head>

<section class="hero">
	<h1 class="x big">Eight places worth the long flight</h1>
	<p class="lead">
		Lagoons in the Indian Ocean, temples in Kyoto, glaciers in Patagonia. Open a destination and its photo comes with
		you; save the ones you like to plan your trip.
	</p>
	<div class="mos">
		{#each featured as d (d.id)}
			<a href="/{d.id}">
				<Photo src="/img/{d.id}.jpg" alt="{d.photo}, {d.name}" pos={d.pos}>
					<b class="x">{d.name}</b>
				</Photo>
			</a>
		{/each}
	</div>
</section>

<div class="ctl">
	{#each groups as g (g.key)}
		<div class="grp" role="group" aria-label={g.label}>
			<p>{g.label}</p>
			<div class="seg">
				{#each g.items as [value, label] (value)}
					<button type="button" aria-pressed={ui[g.key] === value} onclick={() => choose(g.key, value)}>{label}</button>
				{/each}
			</div>
		</div>
	{/each}
	<p class="count" aria-live="polite">{list.length} of {destinations.length} destinations</p>
</div>

<!-- keyed each block: every card keeps its own DOM element while the list changes (important for step 5) -->
<div class="wall" class:list={ui.view === 'list'}>
	{#each list as d (d.id)}
		<Card {d} />
	{/each}
</div>

<style>
	.hero {
		display: grid;
		gap: 28px;
		padding-top: clamp(20px, 4vw, 48px);
	}
	.big {
		margin: 0;
		max-width: 15ch;
		font-size: clamp(44px, 7.4vw, 96px);
		line-height: 0.98;
	}
	.lead {
		max-width: 56ch;
		margin: -10px 0 0;
		font-size: 19px;
		color: var(--mute);
	}

	/* Photo mosaic: one big photo left, three on the right */
	.mos {
		display: grid;
		grid-template-columns: 2fr 1fr 1fr;
		grid-template-rows: repeat(2, minmax(0, 1fr));
		gap: 12px;
		height: clamp(300px, 40vw, 500px);
	}
	.mos a {
		position: relative;
		display: block;
		text-decoration: none;
	}
	.mos a:first-child {
		grid-row: span 2;
	}
	.mos a:nth-child(4) {
		grid-column: span 2;
	}
	.mos :global(.ph) {
		height: 100%;
	}
	/* dark fade at the bottom so the white name stays readable */
	.mos :global(.ph)::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(transparent 50%, rgba(5, 20, 18, 0.6));
	}
	.mos b {
		position: absolute;
		z-index: 1;
		left: 18px;
		bottom: 16px;
		color: #fff;
		font-size: clamp(20px, 2.2vw, 30px);
	}
	.mos a:hover b {
		text-decoration: underline;
		text-underline-offset: 5px;
	}

	/* Controls */
	.ctl {
		display: flex;
		flex-wrap: wrap;
		gap: 16px 34px;
		align-items: flex-end;
		margin: 64px 0 28px;
		padding-top: 22px;
		border-top: 1.5px solid var(--ink);
	}
	.grp p {
		margin: 0 0 8px;
		font-size: 14px;
		font-weight: 600;
		color: var(--mute);
	}
	.seg {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}
	.seg button {
		min-height: 44px;
		padding: 0 16px;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: none;
		font-weight: 600;
	}
	.seg button[aria-pressed='true'] {
		background: var(--ink);
		border-color: var(--ink);
		color: var(--bg);
	}
	.count {
		margin: 0 0 0 auto;
		min-height: 44px;
		display: flex;
		align-items: center;
		font-size: 15px;
		color: var(--mute);
	}

	/* Card grid; the "list" class switches to rows (styled in Card.svelte) */
	.wall {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
		gap: 40px 24px;
	}
	.wall.list {
		grid-template-columns: 1fr;
		gap: 0;
	}

	@media (max-width: 600px) {
		.mos {
			grid-template-columns: 1fr 1fr;
			grid-template-rows: 2fr 1fr 1fr;
			height: 520px;
		}
		.mos a:first-child {
			grid-column: span 2;
			grid-row: auto;
		}
		.mos a:nth-child(4) {
			grid-column: auto;
		}
		.count {
			margin-left: 0;
		}
	}
</style>
