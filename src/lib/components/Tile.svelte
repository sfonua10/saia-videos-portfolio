<script lang="ts">
	import Preview from '#lib/components/Preview.svelte';
	import { thumbnail, watchUrl, type Video } from '#lib/work.js';

	interface Props {
		video: Video;
		onplay: (video: Video) => void;
		/** Load the thumbnail right away (for tiles near the top of the page). */
		eager?: boolean;
		/** Play a silent, looping preview over the thumbnail. */
		live?: boolean;
	}

	let { video, onplay, eager = false, live = false }: Props = $props();

	function play(event: MouseEvent) {
		// Let people open the YouTube link in a new tab the usual way.
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		onplay(video);
	}
</script>

<a
	class="tile"
	class:vertical={video.vertical}
	href={watchUrl(video)}
	rel="external"
	onclick={play}
>
	<span class="frame">
		<img
			src={thumbnail(video)}
			alt=""
			width={video.vertical ? 405 : 1280}
			height={720}
			loading={eager ? 'eager' : 'lazy'}
			decoding="async"
		/>
		{#if live}
			<Preview {video} />
		{/if}
	</span>
	<span class="caption">
		<span class="sr-only">Play </span>
		<span class="title">{video.title}</span>
		<span class="facts">
			{#if video.views}<span class="views">{video.views} views</span>{/if}
			<span class="runtime">
				<svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true">
					<path d="M6 3.5v17l14-8.5z" />
				</svg>
				{#if video.runtime}{video.runtime}{/if}
			</span>
		</span>
		<span class="note">{video.note}</span>
	</span>
</a>

<style>
	.tile {
		display: block;
		text-decoration: none;
	}

	.frame {
		position: relative;
		display: block;
		overflow: hidden;
		aspect-ratio: 16 / 9;
		background: #111;
	}

	.vertical .frame {
		aspect-ratio: 9 / 16;
	}

	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		filter: brightness(0.88);
		transition: filter 160ms ease-out;
	}

	.tile:hover img,
	.tile:focus-visible img {
		filter: none;
	}

	.caption {
		display: grid;
		grid-template-columns: 1fr auto;
		column-gap: 1rem;
		align-items: baseline;
		padding: 0.75rem 0.25rem 0;
	}

	.title {
		font-family: var(--display);
		font-size: clamp(1.25rem, 1.7vw, 1.625rem);
		line-height: 1.15;
	}

	.facts {
		display: inline-flex;
		align-items: baseline;
		gap: 0.9rem;
		font-family: var(--data);
		font-size: 1.0625rem;
		font-weight: 500;
		font-variant-numeric: tabular-nums;
		letter-spacing: 0.02em;
		white-space: nowrap;
		color: var(--chalk);
	}

	.views {
		font-weight: 650;
		color: var(--white);
	}

	.runtime {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		fill: currentColor;
	}

	.tile:hover .runtime,
	.tile:focus-visible .runtime {
		color: var(--white);
	}

	.note {
		grid-column: 1 / -1;
		margin-top: 0.2rem;
		font-size: 0.9375rem;
		line-height: 1.4;
		color: var(--chalk);
	}

	.vertical .title {
		font-size: 1.125rem;
	}

	.vertical .note {
		font-size: 0.875rem;
	}

	@media (prefers-reduced-motion: reduce) {
		img {
			transition: none;
		}
	}
</style>
