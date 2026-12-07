<script>
	// "My trip": the saved destinations, with a short summary.
	// The photos and names have the same view-transition-names as on the destination page
	// (photo-<id>, name-<id>), so they morph between the two pages.
	import Photo from '#lib/components/Photo.svelte';
	import { byId, days } from '#lib/destinations.js';
	import { trip } from '#lib/state.svelte.js';
	import { transition } from '#lib/transition.svelte.js';
	import { flushSync } from 'svelte';

	const list = $derived(trip.ids.map(byId).filter(Boolean));
	const minDays = $derived(list.reduce((n, d) => n + d.stay[0], 0));
	const maxDays = $derived(list.reduce((n, d) => n + d.stay[1], 0));
	const regions = $derived([...new Set(list.map((d) => d.region))].join(', '));

	// Removing a row: the other rows slide up (each row has its own name via match-element)
	function remove(id) {
		transition(() => flushSync(() => (trip.ids = trip.ids.filter((x) => x !== id))));
	}
</script>

<svelte:head><title>My trip · Farflung</title></svelte:head>

<h1 class="x big">My trip</h1>

{#if list.length === 0}
	<div class="empty">
		<p>Nothing saved yet. Open a destination and press Save to my trip.</p>
		<p>Start with <a href="/kyoto">Kyoto</a>, <a href="/bali">Bali</a> or <a href="/zanzibar">Zanzibar</a>.</p>
	</div>
{:else}
	<div class="sum">
		<div><span>Destinations</span><b class="x">{list.length}</b></div>
		<div><span>Suggested length</span><b class="x">{minDays}–{maxDays} days</b></div>
		<div><span>Regions</span><b class="x">{regions}</b></div>
	</div>

	<div class="rows">
		{#each list as d (d.id)}
			<div class="row">
				<a href="/{d.id}" aria-label="Open {d.name}">
					<Photo src="/img/{d.id}.jpg" alt="{d.photo}, {d.name}" pos={d.pos} name="photo-{d.id}" />
				</a>
				<div>
					<h2 class="x" style:view-transition-name="name-{d.id}">{d.name}</h2>
					<p>{d.country}. Best time: {d.best}. Stay {days(d)}.</p>
				</div>
				<button class="rm" type="button" onclick={() => remove(d.id)}>Remove</button>
			</div>
		{/each}
	</div>
{/if}

<style>
	.big {
		margin: 20px 0 0;
		font-size: clamp(40px, 6vw, 76px);
	}
	.empty {
		max-width: 52ch;
		margin: 32px 0;
		padding: 28px;
		border: 1px dashed var(--line);
		border-radius: 18px;
	}
	.empty p {
		margin: 0 0 10px;
	}
	.empty a {
		font-weight: 700;
		color: var(--acc);
	}
	.sum {
		display: flex;
		flex-wrap: wrap;
		gap: 12px 40px;
		margin-top: 24px;
		padding: 22px 24px;
		border-radius: 18px;
		background: var(--mist);
	}
	.sum div {
		display: grid;
	}
	.sum span {
		font-size: 14px;
		color: var(--mute);
	}
	.sum b {
		font-size: 28px;
	}
	.rows {
		margin-top: 32px;
	}
	.row {
		display: grid;
		grid-template-columns: 180px minmax(0, 1fr) auto;
		gap: 24px;
		align-items: center;
		padding: 18px 0;
		border-top: 1px solid var(--line);
		view-transition-name: match-element; /* rows slide up when one is removed */
	}
	.row :global(.ph) {
		aspect-ratio: 4 / 3;
		border-radius: 12px;
	}
	.row h2 {
		margin: 0;
		width: fit-content;
		font-size: 30px;
	}
	.row p {
		margin: 4px 0 0;
		color: var(--mute);
	}
	.rm {
		min-height: 44px;
		padding: 0 16px;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: none;
		font-weight: 600;
	}
	@media (max-width: 760px) {
		.row {
			grid-template-columns: 110px minmax(0, 1fr);
		}
		.rm {
			grid-column: 2;
			justify-self: start;
		}
	}
</style>
