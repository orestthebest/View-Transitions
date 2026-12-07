<script>
	// The small bar at the bottom left that shows the saved destinations.
	// Each circle has data-slot="<id>": when you press "Save to my trip", the big photo
	// flies into the matching circle (see toggleSave in src/routes/[id]/+page.svelte).
	import { trip } from '#lib/state.svelte.js';
	import { byId } from '#lib/destinations.js';
	import { page } from '$app/state';

	const show = $derived(trip.ids.length > 0 && !page.url.pathname.startsWith('/trip'));
</script>

{#if show}
	<a class="bar" href="/trip">
		<span class="slots">
			{#each trip.ids as id (id)}
				{@const d = byId(id)}
				<img class="slot" data-slot={id} src="/img/{id}.jpg" alt="" style:object-position={d?.pos} />
			{/each}
		</span>
		My trip, {trip.ids.length} saved
	</a>
{/if}

<style>
	.bar {
		position: fixed;
		left: 16px;
		bottom: 16px;
		z-index: 39;
		display: flex;
		align-items: center;
		gap: 12px;
		min-height: 56px;
		padding: 6px 20px 6px 6px;
		border-radius: 999px;
		background: var(--ink);
		color: var(--bg);
		font-weight: 700;
		text-decoration: none;
		box-shadow: 0 18px 36px -18px rgba(0, 0, 0, 0.5);
		/* own name: the bar stays put while pages slide (see layout.css) */
		view-transition-name: trip-bar;
	}
	.slots {
		display: flex;
	}
	.slot {
		width: 44px;
		height: 44px;
		margin-left: -10px;
		border-radius: 50%;
		border: 2px solid var(--ink);
		object-fit: cover;
	}
	.slot:first-child {
		margin-left: 0;
	}
</style>
