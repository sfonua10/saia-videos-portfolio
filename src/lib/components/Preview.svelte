<script lang="ts">
	import { PLAYER_ORIGIN, previewUrl, type Video } from '#lib/work.js';

	// A silent, looping preview that sits on top of a tile's thumbnail.
	// It stays invisible until the video is really playing, so a slow or blocked
	// player just leaves the thumbnail in place.

	let { video }: { video: Video } = $props();

	let holder: HTMLElement | undefined = $state();
	let player: HTMLIFrameElement | undefined = $state();
	/** On screen, and the visitor hasn't asked for less motion or less data. */
	let wanted = $state(false);
	/** The video is actually playing. */
	let rolling = $state(false);
	let answered = false;

	function tell(message: object) {
		player?.contentWindow?.postMessage(JSON.stringify(message), PLAYER_ORIGIN);
	}

	$effect(() => {
		if (!holder) return;
		const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const connection = (navigator as Navigator & { connection?: { saveData?: boolean } })
			.connection;
		if (calm || connection?.saveData) return;

		const watcher = new IntersectionObserver(([entry]) => (wanted = entry.isIntersecting), {
			threshold: 0.25
		});
		watcher.observe(holder);
		return () => watcher.disconnect();
	});

	$effect(() => {
		if (!wanted) {
			rolling = false;
			return;
		}

		const timers: ReturnType<typeof setTimeout>[] = [];
		answered = false;

		function hear(event: MessageEvent) {
			if (event.origin !== PLAYER_ORIGIN || event.source !== player?.contentWindow) return;
			answered = true;

			let message: { info?: { playerState?: number } };
			try {
				message = JSON.parse(String(event.data)) as typeof message;
			} catch {
				return;
			}

			// State 1 is "playing". It fires again each time the loop restarts.
			if (message.info?.playerState === 1) {
				rolling = true;
				// YouTube switches captions on for muted playback. They load a moment
				// after playback starts, so ask a few times to switch them back off.
				for (const wait of [0, 600, 2000]) {
					timers.push(
						setTimeout(
							() => tell({ event: 'command', func: 'unloadModule', args: ['captions'] }),
							wait
						)
					);
				}
			}
		}

		window.addEventListener('message', hear);
		return () => {
			window.removeEventListener('message', hear);
			timers.forEach(clearTimeout);
		};
	});

	// The player only reports its state after it's been greeted, and it may not
	// be listening yet when the frame first loads, so greet it until it answers.
	function greet(tries = 0) {
		if (answered || tries > 10) return;
		tell({ event: 'listening', id: 1, channel: 'widget' });
		setTimeout(() => greet(tries + 1), 500);
	}
</script>

<span class="preview" bind:this={holder} inert>
	{#if wanted}
		<iframe
			bind:this={player}
			class:rolling
			src={previewUrl(video, location.origin)}
			title="Silent preview of {video.title}"
			tabindex="-1"
			allow="autoplay; encrypted-media"
			onload={() => greet()}
		></iframe>
	{/if}
</span>

<style>
	.preview {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}

	iframe {
		display: block;
		width: 100%;
		height: 100%;
		border: 0;
		opacity: 0;
		transition: opacity 500ms ease-out;
	}

	iframe.rolling {
		opacity: 1;
	}
</style>
