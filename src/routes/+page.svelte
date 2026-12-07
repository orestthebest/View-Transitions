<script>
	// Step 1: a simple check that the data and photos load.
	// The real home page (hero, filters, card grid) comes in step 2.
	import { destinations } from '#lib/destinations.js';
</script>

<h1 class="x">Eight places worth the long flight</h1>

<ul>
	{#each destinations as d (d.id)}
		<li>
			<img src="/img/{d.id}.jpg" alt={d.photo} width="120" height="80" style="object-fit: cover" />
			{d.name}, {d.country}
		</li>
	{/each}
</ul>
