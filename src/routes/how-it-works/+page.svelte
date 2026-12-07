<script>
	// "How it works": one section per effect on this site, with the code that makes it work.
	// Good for the presentation: open a section, press "Try it", then turn on Slow motion.

	const SECTIONS = [
		{
			title: 'Page to page',
			text: 'In SvelteKit, onNavigate runs before every page change. Wrapping the change in startViewTransition cross-fades the old page into the new one, with no extra CSS.',
			tryIt: 'Switch between Destinations, My trip and How it works.',
			file: 'src/routes/+layout.svelte',
			code: `onNavigate((navigation) => {
  if (!document.startViewTransition) return;
  return new Promise((resolve) => {
    document.startViewTransition(async () => {
      resolve();
      await navigation.complete;
    });
  });
});`
		},
		{
			title: 'The photo travels',
			text: 'The card photo and the big photo on the destination page get the same view-transition-name. The browser treats them as one element and animates its position and size. The name does the same.',
			tryIt: 'Open any destination, then go back.',
			file: 'Card.svelte and [id]/+page.svelte',
			code: `<!-- home page card -->
<Photo src="/img/{d.id}.jpg" name="photo-{d.id}" />

<!-- destination page -->
<Photo src="/img/{d.id}.jpg" name="photo-{d.id}" />

<!-- inside Photo.svelte -->
<span class="ph" style:view-transition-name={name}>`
		},
		{
			title: 'Cards that rearrange',
			text: 'Each card gets an automatic name with view-transition-name: match-element, so there is no card-bali, card-kyoto and so on. view-transition-class gives every card the same springy movement with one rule. The keyed each block keeps the same card elements, so the browser can move each one to its new place.',
			tryIt: 'Beaches, A to Z, or List on the home page.',
			file: 'Card.svelte, +page.svelte, layout.css',
			code: `.card {
  view-transition-name: match-element;
  view-transition-class: card;
}

/* one rule for every card */
::view-transition-group(.card) {
  animation-timing-function: cubic-bezier(.3, 1.3, .5, 1);
}

{#each list as d (d.id)}  <!-- keyed! -->
  <Card {d} />
{/each}`
		},
		{
			title: 'Transition types',
			text: 'Going to the next destination starts a transition of type next, going back one of type prev. The selector :active-view-transition-type() picks the slide. Browsers without types get a data attribute on the html element instead, so the slide still works. Presenter tools shows which one was used.',
			tryIt: 'Arrow keys, or Previous and Next at the bottom of a destination.',
			file: 'transition.svelte.js, layout.css',
			code: `document.startViewTransition({
  update: showNextDestination,
  types: ['next'],
});

html:active-view-transition-type(next)::view-transition-old(*) {
  animation: out-left 0.42s ease both;
}
html:active-view-transition-type(next)::view-transition-new(*) {
  animation: in-right 0.42s ease both;
}`
		},
		{
			title: 'Tabs that slide',
			text: 'Only the tab panel has a name, so only the panel moves. The type, tab-next or tab-prev, says whether the new tab is to the right or to the left. flushSync makes Svelte update the page right away, inside the transition.',
			tryIt: 'Overview, Things to do and Practical on a destination.',
			file: 'src/routes/[id]/+page.svelte',
			code: `.panel { view-transition-name: panel; }

transition(() => {
  flushSync(() => (tab = 'todo'));
}, 'tab-next');

html:active-view-transition-type(tab-next)::view-transition-new(panel) {
  animation: in-right 0.35s ease both;
}`
		},
		{
			title: 'Photo lightbox',
			text: 'The small photo and the big one share a name only for the moment of the change, so the browser grows one into the other. Closing does the same in reverse. decode() waits until the big photo is ready, so there is no empty frame.',
			tryIt: 'Click a photo under Photos on any destination.',
			file: 'src/lib/components/Lightbox.svelte',
			code: `tile.style.viewTransitionName = 'lb-photo';
document.startViewTransition(async () => {
  tile.style.viewTransitionName = '';
  flushSync(() => (index = i));      // lightbox appears
  await big.decode();
  big.style.viewTransitionName = 'lb-photo';
});`
		},
		{
			title: 'Into my trip',
			text: 'The photo gets a temporary name just before the change. Inside the change the name moves to the new circle in the trip bar, so the browser flies a copy of the photo down into it.',
			tryIt: 'Save to my trip on any destination.',
			file: 'src/routes/[id]/+page.svelte',
			code: `photo.style.viewTransitionName = 'fly';
document.startViewTransition(() => {
  photo.style.viewTransitionName = '';
  flushSync(() => trip.ids.push(d.id));
  slot.style.viewTransitionName = 'fly';
});`
		},
		{
			title: 'Between two HTML pages',
			text: 'Everything above happens inside one page, with JavaScript. Cross-document view transitions animate between two separate HTML files without any JavaScript: one CSS rule on both pages, and the same view-transition-name on the shared photo.',
			tryIt: 'Open the two-page demo.',
			file: 'static/mpa/index.html and kyoto.html',
			link: '/mpa/index.html',
			code: `/* in the CSS of BOTH pages */
@view-transition {
  navigation: auto;
}

/* the photo on both pages */
.photo { view-transition-name: hero; }`
		}
	];

	// Copy button: shows "Copied" for a moment
	let copied = $state(-1);
	async function copy(i) {
		try {
			await navigator.clipboard.writeText(SECTIONS[i].code);
			copied = i;
			setTimeout(() => (copied = copied === i ? -1 : copied), 1400);
		} catch {
			copied = -2; // clipboard blocked: the text can still be selected by hand
		}
	}
</script>

<svelte:head><title>How it works · Farflung</title></svelte:head>

<h1 class="x big">How the transitions work</h1>
<p class="lead">
	Almost everything on this site uses document.startViewTransition(). The browser takes a picture of the page, you
	change the DOM, and it animates from the old picture to the new one. The last section shows the other kind, between
	two separate HTML pages. Turn on Slow motion in Presenter tools to watch each step.
</p>

{#each SECTIONS as s, i (s.title)}
	<section class="hw">
		<div>
			<h2 class="x">{s.title}</h2>
			<p>{s.text}</p>
			<p class="try">Try it: {s.tryIt}</p>
			{#if s.link}
				<!-- data-sveltekit-reload: a normal page load, so the browser leaves the SvelteKit app -->
				<a class="open" href={s.link} data-sveltekit-reload>Open the two-page demo</a>
			{/if}
		</div>
		<div class="code">
			<div class="bar">
				<span>{s.file}</span>
				<button type="button" onclick={() => copy(i)}>
					{copied === i ? 'Copied' : copied === -2 ? 'Select and copy' : 'Copy'}
				</button>
			</div>
			<pre><code>{s.code}</code></pre>
		</div>
	</section>
{/each}

<style>
	.big {
		margin: 20px 0 0;
		font-size: clamp(40px, 6vw, 76px);
	}
	.lead {
		max-width: 60ch;
		margin: 18px 0 0;
		font-size: 19px;
		color: var(--mute);
	}
	.hw {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
		gap: 20px 56px;
		margin-top: 52px;
		padding-top: 24px;
		border-top: 1px solid var(--line);
	}
	.hw h2 {
		margin: 0 0 10px;
		font-size: 30px;
	}
	.hw p {
		max-width: 46ch;
		margin: 0 0 12px;
	}
	.try {
		font-size: 15px;
		font-weight: 600;
		color: var(--acc);
	}
	.open {
		display: inline-flex;
		align-items: center;
		min-height: 48px;
		margin-top: 6px;
		padding: 0 24px;
		border-radius: 999px;
		background: var(--acc);
		color: var(--on-acc);
		font-weight: 700;
		text-decoration: none;
	}
	.code {
		overflow: hidden;
		border-radius: 14px;
		background: #13312d;
		color: #e6efed;
	}
	.bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 12px;
		padding: 10px 10px 10px 22px;
		border-bottom: 1px solid #2c4a46;
		font-size: 13px;
		color: #a9c2be;
	}
	.bar button {
		flex: none;
		min-height: 36px;
		padding: 0 14px;
		border: 1px solid #4f6663;
		border-radius: 999px;
		background: none;
		color: #e6efed;
		font-size: 13px;
		font-weight: 600;
	}
	.bar button:focus-visible {
		outline-color: #e6efed;
	}
	pre {
		margin: 0;
		padding: 20px 22px 22px;
		overflow-x: auto;
		font: 14px/1.65 ui-monospace, Menlo, Consolas, monospace;
	}
	@media (max-width: 760px) {
		.hw {
			grid-template-columns: 1fr;
		}
	}
</style>
