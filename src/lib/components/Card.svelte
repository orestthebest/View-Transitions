<script>
	// One destination in the grid (or a row in the list view).
	import Photo from './Photo.svelte';
	import { days } from '#lib/destinations.js';

	/** @type {{ d: import('#lib/destinations.js').Destination }} */
	let { d } = $props();

	// "December to April, ..." -> "December–April"
	const best = $derived(d.best.split(',')[0].replace(' to ', '–'));
</script>

<!--
	Shared-element transition: the photo and the name have the SAME view-transition-name here
	and on the destination page (photo-kyoto, name-kyoto, ...). The browser sees one element
	that moved and animates its position and size from the card to the big header.
	Names must be unique on a page, so each destination uses its id.
-->
<a class="card" href="/{d.id}">
	<Photo src="/img/{d.id}.jpg" alt="{d.photo}, {d.name}" pos={d.pos} name="photo-{d.id}" />
	<span class="nm x" style:view-transition-name="name-{d.id}">{d.name}</span>
	<span class="co">{d.country}, {d.region}</span>
	<span class="bt"><span>Best {best}</span><span>{days(d)}</span></span>
</a>

<style>
	.card {
		display: flex;
		flex-direction: column;
		gap: 12px;
		text-decoration: none;
		/* match-element: the browser gives every card its own automatic name,
		   based on the element itself. No need to write card-bali, card-kyoto, ...
		   Works because the keyed each block keeps the same element for each card. */
		view-transition-name: match-element;
		/* view-transition-class: lets ONE CSS rule style all cards (see layout.css) */
		view-transition-class: card;
	}
	.card :global(.ph) {
		aspect-ratio: 4 / 5;
		view-transition-class: card; /* the photo and name inside move with the same timing */
	}
	.nm {
		margin-top: 4px;
		width: fit-content;
		font-size: 28px;
		view-transition-class: card;
	}
	.co {
		font-size: 15px;
		color: var(--mute);
	}
	.bt {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin-top: 4px;
	}
	.bt span {
		padding: 3px 10px;
		border-radius: 999px;
		background: var(--mist);
		font-size: 13px;
		font-weight: 600;
	}
	.card:hover .nm {
		text-decoration: underline;
		text-decoration-thickness: 2px;
		text-underline-offset: 5px;
	}

	/* List view: the parent puts the class "list" on the wall */
	:global(.list) .card {
		display: grid;
		grid-template-columns: 132px minmax(0, 1fr);
		align-items: center;
		gap: 6px 24px;
		padding: 14px 0;
		border-top: 1px solid var(--line);
	}
	:global(.list) .card :global(.ph) {
		aspect-ratio: 4 / 3;
		grid-row: span 3;
		border-radius: 10px;
	}
	:global(.list) .nm {
		margin: 0;
		font-size: 26px;
	}
	@media (max-width: 600px) {
		:global(.list) .card {
			grid-template-columns: 96px minmax(0, 1fr);
		}
	}
</style>
