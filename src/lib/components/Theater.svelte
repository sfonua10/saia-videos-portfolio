<script lang="ts">
	import { embedUrl, releasedOn, watchLinks, type Video } from '#lib/work.js';

	interface Props {
		/** The video to play, or null when the player is closed. */
		video: Video | null;
		onclose: () => void;
	}

	let { video, onclose }: Props = $props();
	let dialog: HTMLDialogElement | undefined = $state();

	$effect(() => {
		if (!dialog) return;
		if (video && !dialog.open) dialog.showModal();
		if (!video && dialog.open) dialog.close();
	});

	function closeOnBackdrop(event: MouseEvent) {
		if (event.target === dialog) dialog?.close();
	}
</script>

<!-- Escape and the Close button cover keyboard use; the backdrop click is a pointer shortcut. -->
<dialog bind:this={dialog} {onclose} onclick={closeOnBackdrop} aria-labelledby="theater-title">
	{#if video}
		<div class="stage" class:vertical={video.vertical}>
			<button class="close" type="button" onclick={() => dialog?.close()}>Close</button>

			<div class="screen">
				<iframe
					src={embedUrl(video)}
					title={video.title}
					allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
					allowfullscreen
				></iframe>
			</div>

			<div class="details">
				<div>
					<h2 id="theater-title">{video.title}</h2>
					<p class="note">{video.note}</p>
				</div>
				<p class="facts">
					{#if video.views}<span class="views">{video.views} views</span>{/if}
					<span>{releasedOn(video)}</span>
					{#if video.runtime}<span>{video.runtime}</span>{/if}
				</p>
				<ul class="links" aria-label="Watch on">
					{#each watchLinks(video) as link (link.name)}
						<li><a href={link.url} target="_blank" rel="external noopener">{link.name}</a></li>
					{/each}
				</ul>
			</div>
		</div>
	{/if}
</dialog>

<style>
	dialog {
		width: 100vw;
		max-width: none;
		height: 100dvh;
		max-height: none;
		margin: 0;
		padding: 0;
		border: 0;
		background: rgb(0 0 0 / 0.94);
		color: var(--white);
		overflow-y: auto;
	}

	dialog[open] {
		display: grid;
		place-items: center;
	}

	dialog::backdrop {
		background: var(--black);
	}

	/* Width is the smaller of the viewport width and what the height allows. */
	.stage {
		--screen-ratio: 16 / 9;
		--fit-height: calc((100dvh - 14rem) * 16 / 9);
		width: min(100vw - 2 * var(--inset), var(--fit-height), 80rem);
		padding-block: 1rem;
	}

	.stage.vertical {
		--screen-ratio: 9 / 16;
		--fit-height: calc((100dvh - 18rem) * 9 / 16);
		min-width: min(100vw - 2 * var(--inset), 17rem);
	}

	/* With room to spare, a vertical video sits beside its details instead of above them. */
	@media (min-width: 48rem) {
		.stage.vertical {
			display: grid;
			grid-template-columns: auto minmax(14rem, 20rem);
			column-gap: 2.5rem;
			width: auto;
			min-width: 0;
		}

		.stage.vertical .close {
			grid-column: 1 / -1;
		}

		.stage.vertical .screen {
			height: min(100dvh - 7rem, 50rem);
		}

		.stage.vertical .details {
			align-self: end;
			padding-top: 0;
		}
	}

	.close {
		display: block;
		margin: 0 0 0.75rem auto;
		padding: 0.4rem 0;
		border: 0;
		background: none;
		color: var(--white);
		font: 500 1rem / 1 var(--text);
		text-decoration: underline;
		text-underline-offset: 0.25em;
		cursor: pointer;
	}

	.screen {
		aspect-ratio: var(--screen-ratio);
		background: #111;
	}

	iframe {
		display: block;
		width: 100%;
		height: 100%;
		border: 0;
	}

	.details {
		display: grid;
		grid-template-columns: 1fr auto;
		gap: 0.5rem 2rem;
		align-items: start;
		padding-top: 1rem;
	}

	h2 {
		font-family: var(--display);
		font-size: clamp(1.5rem, 2.6vw, 2.25rem);
		font-weight: 400;
		line-height: 1.1;
	}

	.note {
		margin-top: 0.35rem;
		color: var(--chalk);
	}

	.facts {
		display: flex;
		gap: 1.25rem;
		font-family: var(--data);
		font-size: 1.0625rem;
		font-weight: 500;
		font-variant-numeric: tabular-nums;
		letter-spacing: 0.02em;
		color: var(--chalk);
		white-space: nowrap;
	}

	.views {
		font-weight: 650;
		color: var(--white);
	}

	.links {
		grid-column: 1 / -1;
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.5rem;
		padding-top: 0.75rem;
		border-top: 1px solid var(--line);
	}

	.links::before {
		content: 'Watch on';
		color: var(--chalk);
	}

	.links a {
		text-underline-offset: 0.25em;
	}

	.vertical .details {
		grid-template-columns: 1fr;
	}

	@media (max-width: 40rem) {
		.details {
			grid-template-columns: 1fr;
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		dialog[open] .stage {
			animation: arrive 200ms ease-out;
		}

		@keyframes arrive {
			from {
				opacity: 0;
				transform: scale(0.98);
			}
		}
	}
</style>
