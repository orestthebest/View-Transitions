<script>
	/**
	 * Presenter tools (bottom right), for the live demo in class:
	 *   - Slow motion: puts the class "vt-slow" on <html>, layout.css makes every transition 2.6 s long.
	 *   - Show transition names: draws a dashed box and the name over every element that has a
	 *     view-transition-name. The names are read with getComputedStyle, so nothing is hard-coded.
	 *   - Last transition: which type was used (or the data attribute fallback), from transition.svelte.js.
	 */
	import { onMount } from 'svelte';
	import { vtInfo, typesSupported } from '#lib/transition.svelte.js';

	let slow = $state(false);
	let names = $state(false);
	let supported = $state(true);
	let types = $state(true);
	/** @type {{ name: string, x: number, y: number, w: number, h: number }[]} */
	let boxes = $state([]);

	onMount(() => {
		supported = !!document.startViewTransition;
		types = typesSupported();
	});

	$effect(() => {
		document.documentElement.classList.toggle('vt-slow', slow);
	});

	// Find every element with a view-transition-name and remember where it is on screen
	function measure() {
		const found = [];
		for (const el of document.querySelectorAll('body *')) {
			if (el.closest('.vt-boxes, .pt')) continue; // skip our own boxes and this panel
			const name = getComputedStyle(el).viewTransitionName;
			if (!name || name === 'none') continue;
			const r = el.getBoundingClientRect();
			if (r.width && r.height) found.push({ name, x: r.left, y: r.top, w: r.width, h: r.height });
		}
		boxes = found;
	}

	// While "Show transition names" is on, measure again when the page changes, scrolls or resizes
	$effect(() => {
		if (!names) {
			boxes = [];
			return;
		}
		let frame = 0;
		const update = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(measure);
		};
		// ignore changes to our own boxes, otherwise this would loop forever
		const observer = new MutationObserver((list) => {
			if (list.some((m) => !(m.target instanceof Element && m.target.closest('.vt-boxes')))) update();
		});
		observer.observe(document.body, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: ['style', 'class', 'hidden']
		});
		addEventListener('scroll', update, { passive: true });
		addEventListener('resize', update);
		addEventListener('load', update, true); // images that finish loading change the layout
		update();
		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
			removeEventListener('scroll', update);
			removeEventListener('resize', update);
			removeEventListener('load', update, true);
		};
	});
</script>

{#if boxes.length}
	<div class="vt-boxes" aria-hidden="true">
		{#each boxes as b, i (i)}
			<div class="box" class:inside={b.y < 28} style:left="{b.x}px" style:top="{b.y}px" style:width="{b.w}px" style:height="{b.h}px">
				<span>{b.name}</span>
			</div>
		{/each}
	</div>
{/if}

<details class="pt">
	<summary>
		<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"
			><path d="M4 7h16M4 17h16" stroke="currentColor" stroke-width="2" /><circle cx="9" cy="7" r="2.6" fill="currentColor" /><circle
				cx="15"
				cy="17"
				r="2.6"
				fill="currentColor"
			/></svg
		>Presenter tools
	</summary>
	<div class="in">
		<button class="tg" type="button" aria-pressed={slow} onclick={() => (slow = !slow)}>
			Slow motion<span class="sw" aria-hidden="true"></span>
		</button>
		<button class="tg" type="button" aria-pressed={names} onclick={() => (names = !names)}>
			Show transition names<span class="sw" aria-hidden="true"></span>
		</button>
		<p class="note">Last transition: <b>{vtInfo.last}</b></p>
		{#if !supported}
			<p class="note">This browser has no View Transitions. Everything still works, just without animation.</p>
		{:else if !types}
			<p class="note">This browser has no transition types, so the slides use the data-vt-type fallback.</p>
		{/if}
	</div>
</details>

<style>
	/* ---------- Name boxes ---------- */
	.vt-boxes {
		position: fixed;
		inset: 0;
		z-index: 60;
		pointer-events: none;
	}
	.box {
		position: absolute;
		outline: 2px dashed var(--acc);
		outline-offset: 2px;
		border-radius: 4px;
	}
	.box span {
		position: absolute;
		left: 0;
		bottom: calc(100% + 4px);
		padding: 1px 8px;
		border-radius: 4px;
		background: #f2b134;
		color: #13312d;
		font: 600 12px/1.6 Inter, sans-serif;
		white-space: nowrap;
	}
	/* near the top of the screen the label would be cut off, so put it inside the box */
	.inside span {
		top: 4px;
		left: 4px;
		bottom: auto;
	}

	/* ---------- Panel ---------- */
	.pt {
		position: fixed;
		right: 16px;
		bottom: 16px;
		z-index: 40;
		max-width: calc(100% - 32px);
		border-radius: 16px;
		background: #f2b134;
		color: #13312d;
		box-shadow: 0 18px 36px -18px rgba(0, 0, 0, 0.45);
		/* own name: the panel stays put while pages slide (see layout.css) */
		view-transition-name: presenter;
	}
	summary {
		display: flex;
		align-items: center;
		gap: 8px;
		min-height: 50px;
		padding: 0 18px;
		font-weight: 700;
		cursor: pointer;
		list-style: none;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	.in {
		width: 262px;
		max-width: 100%;
		padding: 0 12px 12px;
	}
	.tg {
		display: flex;
		justify-content: space-between;
		align-items: center;
		width: 100%;
		min-height: 44px;
		padding: 0 6px;
		border: 0;
		background: none;
		font-size: 15px;
		font-weight: 600;
		text-align: left;
	}
	/* the little switch */
	.sw {
		position: relative;
		flex: none;
		width: 38px;
		height: 22px;
		border: 2px solid #13312d;
		border-radius: 11px;
	}
	.sw::after {
		content: '';
		position: absolute;
		top: 2px;
		left: 2px;
		width: 14px;
		height: 14px;
		border-radius: 50%;
		background: #13312d;
		transition: transform 0.2s;
	}
	.tg[aria-pressed='true'] .sw {
		background: #13312d;
	}
	.tg[aria-pressed='true'] .sw::after {
		transform: translateX(16px);
		background: #f2b134;
	}
	.note {
		margin: 6px 6px 0;
		font-size: 13px;
		line-height: 1.4;
	}
	.pt :focus-visible {
		outline-color: #13312d;
	}
	/* small screens: sit above the trip bar */
	@media (max-width: 700px) {
		.pt {
			bottom: 84px;
		}
	}
</style>
