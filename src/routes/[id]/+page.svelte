<script>
	// Destination page: big photo with the name on it, intro, tabs, key facts, gallery, previous / next.
	import Photo from '#lib/components/Photo.svelte';
	import { days, COST } from '#lib/destinations.js';
	import { transition } from '#lib/transition.svelte.js';
	import { goto } from '$app/navigation';
	import { flushSync } from 'svelte';
	import { trip } from '#lib/state.svelte.js';
	import Lightbox from '#lib/components/Lightbox.svelte';

	// data comes from +page.js
	let { data } = $props();
	const d = $derived(data.d);

	// Left / right arrow keys: previous / next destination.
	// The direction (and so the slide) is worked out in onNavigate in +layout.svelte.
	function pageKeys(event) {
		if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
		if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName ?? '')) return;
		if (event.key === 'ArrowRight') goto('/' + data.next.id);
		if (event.key === 'ArrowLeft') goto('/' + data.prev.id);
	}

	// ---------- Save to my trip ----------
	const saved = $derived(trip.ids.includes(d.id));

	/**
	 * The "fly" effect, done with a TEMPORARY view-transition-name:
	 *   1. before the change, the big photo gets the name "fly" (browser takes the old picture),
	 *   2. inside the change, the name moves to the new circle in the trip bar,
	 *   3. the browser sees one element "fly" that moved, and animates a copy of the photo down into the bar.
	 * The big photo itself stays where it is.
	 */
	function toggleSave() {
		// Removing: just a soft cross-fade
		if (saved) {
			transition(() => flushSync(() => (trip.ids = trip.ids.filter((id) => id !== d.id))));
			return;
		}

		const from = document.querySelector('.top .ph img');
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!document.startViewTransition || reduce || !from) {
			trip.ids.push(d.id);
			return;
		}

		from.style.viewTransitionName = 'fly';
		const t = transition(() => {
			from.style.viewTransitionName = '';
			flushSync(() => trip.ids.push(d.id));
			const slot = document.querySelector(`[data-slot="${d.id}"]`);
			if (slot) slot.style.viewTransitionName = 'fly';
		});
		// afterwards remove the name again, so it can be used next time
		t?.finished.finally(() => {
			const slot = document.querySelector(`[data-slot="${d.id}"]`);
			if (slot) slot.style.viewTransitionName = '';
		});
	}

	// ---------- Gallery lightbox ----------
	// All photos of this place: the big one at the top (0) and the gallery (1, 2, ...)
	const shots = $derived([[d.id, d.photo, d.pos], ...d.gallery]);
	/** @type {Lightbox | undefined} */
	let viewer = $state();

	// ---------- Tabs ----------
	const TABS = [
		['overview', 'Overview'],
		['todo', 'Things to do'],
		['practical', 'Practical']
	];
	// SvelteKit reuses this component when you go from /kyoto to /bali,
	// so we remember for WHICH destination a tab was picked; a new destination starts on Overview.
	let picked = $state({ id: '', tab: 'overview' });
	const tab = $derived(picked.id === d.id ? picked.tab : 'overview');

	/**
	 * Switch tab with a same-page view transition.
	 * Only the panel has a view-transition-name, so only the panel moves.
	 * The type says which way: 'tab-next' slides left, 'tab-prev' slides right.
	 */
	function selectTab(value) {
		if (value === tab) return;
		const order = (v) => TABS.findIndex(([t]) => t === v);
		const type = order(value) > order(tab) ? 'tab-next' : 'tab-prev';
		transition(() => {
			flushSync(() => {
				picked = { id: d.id, tab: value };
			});
		}, type);
	}

	// Arrow keys inside the tab list move between tabs (standard tab behaviour)
	function tabKeys(event) {
		if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
		const i = TABS.findIndex(([v]) => v === tab);
		const j = (i + (event.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length;
		selectTab(TABS[j][0]);
		document.getElementById('tab-' + TABS[j][0])?.focus();
		event.preventDefault();
	}
</script>

<svelte:head><title>{d.name} · Farflung</title></svelte:head>
<svelte:window onkeydown={pageKeys} />

<a class="back" href="/">
	<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"
		><path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg
	>All destinations
</a>

<!-- Big photo; the name sits on top of it.
     Same view-transition-names as the card on the home page (photo-<id>, name-<id>),
     so the card photo grows into this photo and the name flies onto it. -->
<div class="top" data-shot="0">
	<Photo src="/img/{d.id}.jpg" alt="{d.photo}, {d.name}" pos={d.pos} name="photo-{d.id}">
		<div class="ttl">
			<h1 class="x" style:view-transition-name="name-{d.id}">{d.name}</h1>
			<p>{d.country}. {d.line}</p>
		</div>
	</Photo>
</div>

<div class="lay">
	<div>
		<p class="intro">{d.intro}</p>

		<div class="tabs" role="tablist" aria-label="{d.name} details" tabindex="-1" onkeydown={tabKeys}>
			{#each TABS as [value, label] (value)}
				<button
					type="button"
					role="tab"
					id="tab-{value}"
					aria-selected={tab === value}
					aria-controls="panel"
					tabindex={tab === value ? 0 : -1}
					onclick={() => selectTab(value)}>{label}</button
				>
			{/each}
		</div>

		<div class="panel" id="panel" role="tabpanel" aria-labelledby="tab-{tab}">
			{#if tab === 'todo'}
				<ul class="todo">
					{#each d.todo as [title, text] (title)}
						<li><b class="x">{title}</b><span>{text}</span></li>
					{/each}
				</ul>
			{:else if tab === 'practical'}
				<dl class="prac">
					{#each d.prac as [key, value] (key)}
						<div><dt>{key}</dt><dd>{value}</dd></div>
					{/each}
				</dl>
			{:else}
				<p>{d.more}</p>
				<p class="kn">Known for</p>
				<ul class="chips">
					{#each d.known as k (k)}<li>{k}</li>{/each}
				</ul>
			{/if}
		</div>
	</div>

	<aside class="side" aria-label="Key facts">
		<dl class="facts">
			<div><dt>Best time</dt><dd>{d.best}</dd></div>
			<div><dt>Stay</dt><dd>{days(d)}</dd></div>
			<div><dt>Currency</dt><dd>{d.money}</dd></div>
			<div><dt>Language</dt><dd>{d.lang}</dd></div>
			<div><dt>Time zone</dt><dd>{d.tz}</dd></div>
			<div><dt>Cost</dt><dd>{COST[d.cost]}</dd></div>
		</dl>
		<button class="save" type="button" aria-pressed={saved} onclick={toggleSave}>
			<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"
				><path
					d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"
					fill={saved ? 'currentColor' : 'none'}
					stroke="currentColor"
					stroke-width="2"
					stroke-linejoin="round"
				/></svg
			>
			{saved ? 'Saved to my trip' : 'Save to my trip'}
		</button>
	</aside>
</div>

<section class="gal">
	<h2 class="x">Photos</h2>
	<div class="gg">
		<!-- each photo is a button; data-shot tells the lightbox which small photo to grow from -->
		{#each d.gallery as [file, caption, pos], i (file)}
			<button class="gt" type="button" data-shot={i + 1} aria-label="Open photo: {caption}" onclick={() => viewer?.show(i + 1)}>
				<Photo src="/img/{file}.jpg" alt="" {pos} />
				<span>{caption}</span>
			</button>
		{/each}
	</div>
</section>

<Lightbox bind:this={viewer} {shots} place={d.name} />

<nav class="pg" aria-label="More destinations">
	<a href="/{data.prev.id}">
		<Photo src="/img/{data.prev.id}.jpg" pos={data.prev.pos} />
		<span><small>Previous</small><b class="x">{data.prev.name}</b></span>
	</a>
	<a href="/{data.next.id}" class="nx">
		<Photo src="/img/{data.next.id}.jpg" pos={data.next.pos} />
		<span><small>Next</small><b class="x">{data.next.name}</b></span>
	</a>
</nav>
<p class="keys">Tip: the left and right arrow keys move between destinations. In the photo viewer they move between photos.</p>

<style>
	.back {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 44px;
		margin: 0 0 12px;
		font-weight: 600;
		text-decoration: none;
	}

	/* Big photo with a dark fade so the white title is readable */
	.top :global(.ph) {
		height: clamp(320px, 52vw, 600px);
		border-radius: 22px;
	}
	.top :global(.ph)::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(transparent 45%, rgba(5, 20, 18, 0.65));
	}
	.ttl {
		position: absolute;
		z-index: 1;
		left: clamp(20px, 3.4vw, 44px);
		right: 20px;
		bottom: clamp(18px, 3vw, 40px);
		color: #fff;
	}
	.ttl h1 {
		margin: 0;
		width: fit-content;
		font-size: clamp(48px, 8vw, 112px);
		line-height: 0.95;
		text-shadow: 0 2px 24px rgba(0, 0, 0, 0.3);
	}
	.ttl p {
		margin: 10px 0 0;
		font-size: 18px;
		font-weight: 600;
		opacity: 0.92;
	}

	/* Two columns: text and tabs left, facts right */
	.lay {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 340px;
		gap: clamp(28px, 5vw, 64px);
		align-items: start;
		margin-top: 40px;
	}
	.intro {
		margin: 0;
		max-width: 60ch;
		font-size: 21px;
		line-height: 1.55;
	}

	/* Tabs */
	.tabs {
		display: flex;
		gap: 4px;
		margin: 36px 0 0;
		border-bottom: 1px solid var(--line);
		overflow-x: auto;
	}
	.tabs button {
		min-height: 48px;
		padding: 0 18px;
		border: 0;
		border-bottom: 2px solid transparent;
		background: none;
		font-weight: 700;
		color: var(--mute);
		white-space: nowrap;
	}
	.tabs button[aria-selected='true'] {
		color: var(--ink);
		border-bottom-color: var(--acc);
	}
	.panel {
		padding-top: 24px;
		/* only element that slides when you switch tabs (see layout.css) */
		view-transition-name: panel;
	}
	.panel p {
		max-width: 62ch;
		margin: 0 0 16px;
	}
	.kn {
		margin-bottom: 8px !important;
		font-weight: 700;
	}
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.chips li {
		padding: 6px 14px;
		border-radius: 999px;
		border: 1px solid var(--line);
		font-size: 15px;
		font-weight: 600;
	}
	.todo {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16px;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.todo li {
		padding: 20px;
		border-radius: 16px;
		background: var(--mist);
	}
	.todo b {
		display: block;
		margin-bottom: 6px;
		font-size: 22px;
	}
	.todo span {
		font-size: 16px;
		color: var(--mute);
	}
	.prac {
		margin: 0;
	}
	.prac div {
		display: grid;
		grid-template-columns: 11em minmax(0, 1fr);
		gap: 16px;
		padding: 14px 0;
		border-top: 1px solid var(--line);
	}
	.prac dt {
		font-weight: 700;
	}
	.prac dd {
		margin: 0;
	}

	/* Key facts card */
	.side {
		position: sticky;
		top: 20px;
		padding: 24px;
		border-radius: 20px;
		border: 1px solid var(--line);
		background: var(--bg);
	}
	.facts {
		margin: 0;
	}
	.facts div {
		display: flex;
		justify-content: space-between;
		gap: 16px;
		padding: 11px 0;
		border-bottom: 1px solid var(--line);
	}
	.facts dt {
		color: var(--mute);
		font-size: 15px;
	}
	.facts dd {
		margin: 0;
		font-weight: 600;
		text-align: right;
	}

	.save {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 10px;
		width: 100%;
		min-height: 52px;
		margin-top: 20px;
		border: 0;
		border-radius: 999px;
		background: var(--acc);
		color: var(--on-acc);
		font-weight: 700;
	}
	.save[aria-pressed='true'] {
		background: none;
		color: var(--ink);
		box-shadow: inset 0 0 0 1.5px var(--ink);
	}
	.save[aria-pressed='true'] svg {
		color: var(--heart);
	}

	/* Gallery */
	.gal {
		margin-top: 72px;
	}
	.gal h2 {
		margin: 0 0 20px;
		font-size: clamp(26px, 3vw, 36px);
	}
	.gg {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16px;
	}
	.gt {
		display: block;
		padding: 0;
		border: 0;
		background: none;
		text-align: left;
		color: inherit;
		cursor: zoom-in;
	}
	.gt :global(.ph) {
		aspect-ratio: 3 / 2;
	}
	.gt :global(img) {
		transition: transform 0.4s ease;
	}
	.gt:hover :global(img) {
		transform: scale(1.03);
	}
	.gt span {
		display: block;
		margin-top: 8px;
		font-size: 15px;
		font-weight: 600;
		color: var(--mute);
	}

	/* Previous / Next */
	.pg {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 20px;
		margin-top: 80px;
		padding-top: 20px;
		border-top: 1.5px solid var(--ink);
	}
	.pg a {
		display: flex;
		align-items: center;
		gap: 16px;
		min-height: 72px;
		text-decoration: none;
	}
	.pg .nx {
		flex-direction: row-reverse;
		text-align: right;
	}
	.pg a :global(.ph) {
		flex: none;
		width: 96px;
		height: 72px;
		border-radius: 10px;
	}
	.pg small {
		display: block;
		font-size: 14px;
		color: var(--mute);
	}
	.pg b {
		font-size: 24px;
	}
	.keys {
		margin: 14px 0 0;
		font-size: 14px;
		color: var(--mute);
	}

	@media (max-width: 900px) {
		.lay {
			grid-template-columns: 1fr;
		}
		.side {
			position: static;
		}
		.todo {
			grid-template-columns: 1fr;
		}
	}
	@media (max-width: 640px) {
		.pg,
		.gg {
			grid-template-columns: 1fr;
		}
		.prac div {
			grid-template-columns: 1fr;
			gap: 4px;
		}
	}
</style>
