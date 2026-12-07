<script>
	// The layout wraps every page: header, footer and global CSS.
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { page } from '$app/state';
	import { onNavigate } from '$app/navigation';
	import { transition } from '#lib/transition.svelte.js';
	import { destinations, byId } from '#lib/destinations.js';
	import { trip } from '#lib/state.svelte.js';
	import TripBar from '#lib/components/TripBar.svelte';
	import PresenterTools from '#lib/components/PresenterTools.svelte';
	import { onMount } from 'svelte';

	let { children } = $props();

	// ---------- Remember "My trip" in the browser ----------
	let loaded = false;
	onMount(() => {
		try {
			trip.ids = JSON.parse(localStorage.getItem('farflung-trip') ?? '[]').filter(byId);
		} catch {
			/* storage blocked or broken: start with an empty trip */
		}
		loaded = true;
	});
	$effect(() => {
		const ids = JSON.stringify(trip.ids); // read inside the effect, so it reruns on every change
		if (!loaded) return;
		try {
			localStorage.setItem('farflung-trip', ids);
		} catch {
			/* ignore */
		}
	});

	// ---------- View Transitions between pages ----------
	// SvelteKit calls onNavigate right before every page change inside the app.
	// We wrap the change in a view transition (see #lib/transition.svelte.js):
	//   1. the browser takes a screenshot of the old page,
	//   2. resolve() lets SvelteKit render the new page,
	//   3. once navigation.complete resolves, the browser takes the "new" picture
	//      and animates from old to new.
	// The TYPE decides the animation: 'next' / 'prev' slide, no type = cross-fade and morph.
	onNavigate((navigation) => {
		// Browsers without View Transitions just change the page normally
		if (!document.startViewTransition) return;

		const type = directionOf(navigation);
		return new Promise((resolve) => {
			transition(async () => {
				resolve();
				await navigation.complete;
			}, type);
		});
	});

	/**
	 * Which way are we going?
	 * Destination to destination: 'next' or 'prev' (the list wraps around: Machu Picchu -> Maldives is 'next').
	 * To or from "How it works": slide by menu order.
	 * Everything else: no type, so the photos can morph.
	 */
	function directionOf(navigation) {
		const from = navigation.from?.route.id;
		const to = navigation.to?.route.id;

		if (from === '/[id]' && to === '/[id]') {
			const n = destinations.length;
			const i = destinations.findIndex((d) => d.id === navigation.from.params.id);
			const j = destinations.findIndex((d) => d.id === navigation.to.params.id);
			if (i === j) return '';
			if ((j - i + n) % n === 1) return 'next';
			if ((i - j + n) % n === 1) return 'prev';
			return j > i ? 'next' : 'prev';
		}

		const rank = (id) => (id === '/how-it-works' ? 2 : id === '/trip' ? 1 : 0);
		if (from === '/how-it-works' || to === '/how-it-works') {
			return rank(to) > rank(from) ? 'next' : 'prev';
		}
		return '';
	}

	// Which menu item is active? (page.url is reactive in Svelte 5 / SvelteKit)
	const tab = $derived(
		page.url.pathname.startsWith('/how-it-works') ? 'how' : page.url.pathname.startsWith('/trip') ? 'trip' : 'home'
	);
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500..800&family=Inter:wght@400..700&display=swap"
	/>
	<title>Farflung — Travel</title>
</svelte:head>

<header class="wrap hd">
	<a class="logo x" href="/">
		<svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
			<circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" stroke-width="2" />
			<path d="M5 19c6-2 9 3 14 1s6-6 8-6" fill="none" stroke="currentColor" stroke-width="2" />
			<circle cx="21" cy="10" r="2.6" fill="#F2B134" />
		</svg>
		<span>Farflung</span>
	</a>
	<nav class="nav" aria-label="Main">
		<a href="/" aria-current={tab === 'home' ? 'page' : undefined}>Destinations</a>
		<a href="/trip" aria-current={tab === 'trip' ? 'page' : undefined}
			>My trip{#if trip.ids.length}<span class="n">{trip.ids.length}</span>{/if}</a
		>
		<a href="/how-it-works" aria-current={tab === 'how' ? 'page' : undefined}>How it works</a>
	</nav>
</header>

<main class="wrap">
	{@render children()}
</main>

<TripBar />
<PresenterTools />

<footer class="wrap ft">
	Farflung is a school demo of the View Transitions API. Travel details are a general guide; check opening times, entry
	rules and prices before you go. Bora Bora photo: Grégoire Le Bacon/TNH.
</footer>

<style>
	.hd {
		/* own name, so the header stays still while the page slides (see layout.css) */
		view-transition-name: header;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px 24px;
		padding-block: 16px;
	}
	.logo {
		display: flex;
		align-items: center;
		gap: 10px;
		font-size: 24px;
		text-decoration: none;
		white-space: nowrap;
	}
	.nav {
		display: flex;
		gap: 24px;
	}
	.nav a {
		display: flex;
		align-items: center;
		min-height: 44px;
		font-weight: 600;
		text-decoration: none;
		white-space: nowrap;
		border-bottom: 2px solid transparent;
	}
	.nav a[aria-current='page'] {
		border-bottom-color: currentColor;
	}
	.n {
		min-width: 22px;
		height: 22px;
		margin-left: 6px;
		padding: 0 6px;
		border-radius: 11px;
		background: var(--acc);
		color: var(--on-acc);
		font-size: 13px;
		display: grid;
		place-items: center;
	}
	.ft {
		margin-top: 96px;
		padding-block: 24px;
		border-top: 1px solid var(--line);
		font-size: 14px;
		color: var(--mute);
	}
	@media (max-width: 560px) {
		.logo span {
			display: none;
		}
		.nav {
			gap: 14px;
		}
		.nav a {
			font-size: 15px;
		}
	}
</style>
