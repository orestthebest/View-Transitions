<script>
	/**
	 * A destination photo that fills its box (object-fit: cover).
	 * `pos` keeps the subject in frame when the photo is cropped.
	 * `name` becomes the view-transition-name (used from step 4 on).
	 */
	let { src, alt = '', pos = '50% 50%', name = undefined, children } = $props();
</script>

<span class="ph" style:view-transition-name={name}>
	<img {src} {alt} style:object-position={pos} draggable="false" />
	{@render children?.()}
</span>

<style>
	.ph {
		position: relative;
		display: block;
		overflow: hidden;
		border-radius: 16px;
		background: var(--mist);
	}
	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
</style>
