<script lang="ts">
	import Theater from '#lib/components/Theater.svelte';
	import Tile from '#lib/components/Tile.svelte';
	import { featured, profile, series, verticalCuts, type Video } from '#lib/work.js';

	let playing: Video | null = $state(null);

	function play(video: Video) {
		playing = video;
	}
</script>

<svelte:head>
	<title>{profile.name} | Hype videos and original songs</title>
	<meta
		name="description"
		content="Hype videos and original songs by Saia Fonua, made with AI tools for college football Saturdays in Utah and beyond."
	/>
</svelte:head>

<section class="intro">
	<div class="intro-text">
		<h1>{profile.statement}</h1>
		<ul class="watch-on" aria-label="Watch on">
			{#each profile.channels as channel (channel.name)}
				<li><a href={channel.url} target="_blank" rel="external noopener">{channel.name}</a></li>
			{/each}
		</ul>
	</div>
	<div class="most-watched">
		<!-- The preview steps aside while the full player is open. -->
		<Tile video={featured} onplay={play} eager live={!playing} />
	</div>
</section>

<div id="work">
	{#each series as group, index (group.id)}
		<section class="series" aria-labelledby={group.id}>
			<header class="series-head">
				<h2 id={group.id} class={group.tone}>{group.title}</h2>
				<p>{group.note}</p>
			</header>
			<div class="grid" class:three={group.columns === 3}>
				{#each group.videos as video (video.slug)}
					<Tile {video} onplay={play} eager={index === 0} />
				{/each}
			</div>
		</section>
	{/each}
</div>

<section id="about" class="about" aria-labelledby="about-title">
	<h2 id="about-title">Every hit on the beat.</h2>
	<p>{profile.about}</p>
</section>

<section class="series" aria-labelledby="vertical-cuts">
	<header class="series-head">
		<h2 id="vertical-cuts">Vertical cuts</h2>
		<p>The same stories, cut for Shorts, TikTok, Reels and X.</p>
	</header>
	<div class="grid verticals">
		{#each verticalCuts as video (video.slug)}
			<Tile {video} onplay={play} />
		{/each}
	</div>
</section>

<Theater video={playing} onclose={() => (playing = null)} />

<style>
	h1,
	h2 {
		font-family: var(--display);
		font-weight: 400;
		letter-spacing: -0.01em;
	}

	/* A poster: the video stands as tall as the screen allows, and the headline
	   sits at its foot. */
	.intro {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 3rem clamp(2rem, 5vw, 5rem);
		align-items: end;
		padding: clamp(1.25rem, 2.5vw, 2rem) var(--inset) 0;
	}

	.intro-text {
		container-type: inline-size;
	}

	.most-watched {
		width: clamp(14rem, calc((100svh - var(--header) - 10rem) * 9 / 16), 26rem);
	}

	/* Sized from its own column, so the longest line always fits beside the video. */
	h1 {
		max-width: 16ch;
		font-size: clamp(2.75rem, 12cqi, 7.5rem);
		line-height: 0.95;
	}

	.watch-on {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1.5rem;
		margin-top: clamp(1.5rem, 3vw, 2.5rem);
		font-size: 1.0625rem;
	}

	.watch-on::before {
		content: 'Watch on';
		color: var(--chalk);
	}

	.watch-on a {
		text-underline-offset: 0.25em;
	}

	.series {
		padding: var(--section) var(--gutter) 0;
	}

	/* The first series follows the poster closely, so it shows at the foot of the first screen. */
	#work .series:first-child {
		padding-top: clamp(3.5rem, 6vw, 5.5rem);
	}

	.series-head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem 2rem;
		padding-inline: calc(var(--inset) - var(--gutter));
		margin-bottom: clamp(1.25rem, 2.5vw, 2rem);
	}

	.series-head h2 {
		font-size: clamp(2.5rem, 6vw, 5rem);
		line-height: 1;
	}

	.series-head p {
		color: var(--chalk);
	}

	.blue {
		color: var(--blue);
	}

	.red {
		color: var(--red);
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: clamp(2rem, 3vw, 2.75rem) var(--gap);
	}

	.grid.three {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}

	.grid.verticals {
		grid-template-columns: repeat(6, minmax(0, 1fr));
	}

	.about {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(16rem, 30rem);
		gap: 2rem clamp(2rem, 6vw, 6rem);
		align-items: end;
		padding: var(--section) var(--inset) 0;
	}

	.about h2 {
		font-size: clamp(3rem, 9vw, 8rem);
		line-height: 0.95;
	}

	.about p {
		max-width: 34rem;
		padding-bottom: 0.6rem;
		font-size: 1.1875rem;
		line-height: 1.55;
		color: var(--chalk);
	}

	@media (max-width: 68rem) {
		.grid.verticals {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	@media (max-width: 56rem) {
		.grid.three {
			grid-template-columns: minmax(0, 1fr);
		}

		.intro,
		.about {
			grid-template-columns: minmax(0, 1fr);
		}

		.most-watched {
			width: auto;
			max-width: 20rem;
		}
	}

	@media (max-width: 40rem) {
		.grid {
			grid-template-columns: minmax(0, 1fr);
		}

		.grid.verticals {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
