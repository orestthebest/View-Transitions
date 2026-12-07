<script>
	/**
	 * Full-screen photo viewer for one destination.
	 *
	 * The grow effect uses a TEMPORARY view-transition-name, like "fly" in step 7:
	 *   open:  small photo gets "lb-photo" -> (change) -> big photo gets "lb-photo"
	 *   close: big photo gets "lb-photo"   -> (change) -> small photo gets "lb-photo"
	 *   step:  the big photo keeps "lb-photo" while its src changes, so it morphs into the next photo
	 * Only one element may have a name at a time, so the name is always moved, never copied.
	 *
	 * The page finds the small photos by data-shot="<number>" (0 = big photo at the top).
	 * The page opens the viewer with  viewer.show(i)  (bind:this={viewer}).
	 */
	import { flushSync } from 'svelte';
	import { beforeNavigate } from '$app/navigation';
	import { transition } from '#lib/transition.svelte.js';

	// shots: [file, caption, pos][]   place: destination name for the alt text
	let { shots, place } = $props();

	let index = $state(-1); // -1 = closed
	const shot = $derived(index >= 0 ? shots[index] : null);

	/** @type {HTMLImageElement | undefined} */
	let big = $state();
	/** @type {HTMLButtonElement | undefined} */
	let closeBtn = $state();

	const fancy = () =>
		!!document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches;
	const tileFor = (i) => /** @type {HTMLElement | null} */ (document.querySelector(`[data-shot="${i}"] img`));

	/**
	 * Show photo i and wait until it is decoded.
	 * Without the wait the browser could take the "new" snapshot before the image is ready (empty frame).
	 */
	async function load(i) {
		flushSync(() => (index = i));
		await big?.decode().catch(() => {});
		closeBtn?.focus();
	}

	export function show(i) {
		const tile = tileFor(i);
		if (!fancy() || !tile) {
			load(i);
			return;
		}
		tile.style.viewTransitionName = 'lb-photo'; // old picture: the small photo
		const t = transition(async () => {
			tile.style.viewTransitionName = '';
			await load(i);
			if (big) big.style.viewTransitionName = 'lb-photo'; // new picture: the big photo
		});
		t?.finished.finally(() => {
			if (big) big.style.viewTransitionName = '';
		});
	}

	function close() {
		if (index < 0) return;
		const tile = tileFor(index);
		const button = tile?.closest('button'); // give focus back to the photo that was opened
		if (!fancy() || !tile || !big) {
			flushSync(() => (index = -1));
			button?.focus();
			return;
		}
		big.style.viewTransitionName = 'lb-photo';
		const t = transition(() => {
			flushSync(() => (index = -1)); // the viewer (and the big photo) are removed here
			tile.style.viewTransitionName = 'lb-photo';
			button?.focus();
		});
		t?.finished.finally(() => (tile.style.viewTransitionName = ''));
	}

	function step(k) {
		const i = (index + k + shots.length) % shots.length; // wraps around
		if (!fancy() || !big) {
			load(i);
			return;
		}
		big.style.viewTransitionName = 'lb-photo';
		const t = transition(() => load(i));
		t?.finished.finally(() => {
			if (big) big.style.viewTransitionName = '';
		});
	}

	// On the document, so it runs BEFORE the page's window handler (arrow keys = next destination).
	// preventDefault tells the page that the key is already used.
	function keys(event) {
		if (index < 0) return;
		if (event.key === 'Escape') close();
		else if (event.key === 'ArrowRight') step(1);
		else if (event.key === 'ArrowLeft') step(-1);
		else return;
		event.preventDefault();
	}

	// Click on the dark area (not on the photo or a button) closes the viewer
	function backdrop(event) {
		if (event.target === event.currentTarget) close();
	}

	// No scrolling behind the viewer
	$effect(() => {
		document.body.style.overflow = shot ? 'hidden' : '';
		return () => (document.body.style.overflow = '');
	});

	// Browser back / a link while open: just close, without animation
	beforeNavigate(() => {
		index = -1;
	});
</script>

<svelte:document onkeydown={keys} />

{#if shot}
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions (Escape is handled on the document) -->
	<div class="lb" role="dialog" aria-modal="true" aria-label="Photo viewer" tabindex="-1" onclick={backdrop}>
		<button bind:this={closeBtn} class="btn cls" type="button" aria-label="Close photo" onclick={close}>
			<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"
				><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" /></svg
			>
		</button>
		<button class="btn prev" type="button" aria-label="Previous photo" onclick={() => step(-1)}>
			<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"
				><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg
			>
		</button>
		<figure>
			<img bind:this={big} src="/img/{shot[0]}.jpg" alt="{shot[1]}, {place}" />
			<figcaption>{shot[1]}<span>{index + 1} / {shots.length}</span></figcaption>
		</figure>
		<button class="btn next" type="button" aria-label="Next photo" onclick={() => step(1)}>
			<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"
				><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" /></svg
			>
		</button>
	</div>
{/if}

<style>
	.lb {
		position: fixed;
		inset: 0;
		z-index: 70;
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		align-items: center;
		gap: 16px;
		padding: clamp(12px, 3vw, 40px);
		background: rgba(8, 12, 14, 0.94);
		color: #fff;
		outline: none;
	}
	figure {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 14px;
		min-height: 0;
		margin: 0;
	}
	img {
		display: block;
		max-width: 100%;
		max-height: 78vh;
		border-radius: 12px;
		object-fit: contain;
	}
	figcaption {
		font-size: 16px;
		font-weight: 600;
		text-align: center;
	}
	figcaption span {
		margin-left: 10px;
		font-weight: 400;
		opacity: 0.7;
	}
	.btn {
		display: grid;
		place-items: center;
		width: 52px;
		height: 52px;
		border: 1px solid rgba(255, 255, 255, 0.35);
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.08);
		color: #fff;
	}
	.btn:hover {
		background: rgba(255, 255, 255, 0.18);
	}
	.btn:focus-visible {
		outline: 2px solid #fff;
		outline-offset: 3px;
	}
	.cls {
		position: absolute;
		top: 16px;
		right: 16px;
	}
	@media (max-width: 640px) {
		.lb {
			grid-template-columns: 1fr;
		}
		.prev,
		.next {
			position: absolute;
			bottom: 20px;
		}
		.prev {
			left: 20px;
		}
		.next {
			right: 20px;
		}
	}
</style>
