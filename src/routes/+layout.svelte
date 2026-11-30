<script lang="ts">
	import '@fontsource/gloock';
	import '@fontsource-variable/sofia-sans';
	import '@fontsource-variable/sofia-sans-condensed';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { profile } from '#lib/work.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header class="bar">
	<a class="name" href="#top">{profile.name}</a>
	<nav aria-label="Sections">
		<a href="#work">Work</a>
		<a href="#about">About</a>
		<a href="#follow">Follow</a>
	</nav>
</header>

<main id="top">
	{@render children()}
</main>

<footer id="follow">
	<h2>See you Saturday.</h2>
	<ul class="channels">
		{#each profile.channels as channel (channel.name)}
			<li>
				<a href={channel.url} target="_blank" rel="external noopener">
					<span class="where">{channel.name}</span>
					<span class="handle">{channel.handle}</span>
				</a>
			</li>
		{/each}
	</ul>
	<p class="legal">© 2026 {profile.name}</p>
</footer>

<style>
	.bar {
		position: fixed;
		inset: 0 0 auto;
		z-index: 10;
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: var(--header);
		padding-inline: var(--inset);
		background: var(--black);
	}

	.name {
		font-family: var(--display);
		font-size: 1.25rem;
		text-decoration: none;
	}

	nav {
		display: flex;
		gap: clamp(1.25rem, 3vw, 2.5rem);
	}

	nav a {
		padding-block: 0.8rem;
		font-size: 1rem;
		font-weight: 500;
		text-decoration: none;
		color: var(--chalk);
	}

	nav a:hover {
		color: var(--white);
	}

	main {
		padding-top: var(--header);
	}

	footer {
		display: grid;
		grid-template-columns: 1fr minmax(16rem, 26rem);
		gap: 2.5rem clamp(2rem, 6vw, 6rem);
		align-items: end;
		padding: var(--section) var(--inset) 2.5rem;
	}

	h2 {
		font-family: var(--display);
		font-size: clamp(3rem, 9vw, 8rem);
		font-weight: 400;
		line-height: 0.95;
		letter-spacing: -0.01em;
	}

	.channels a {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
		padding: 0.7rem 0;
		border-top: 1px solid var(--line);
		text-decoration: none;
	}

	.channels li:last-child a {
		border-bottom: 1px solid var(--line);
	}

	.where {
		font-size: 1.125rem;
		font-weight: 600;
	}

	.handle {
		font-family: var(--data);
		font-size: 1.0625rem;
		font-weight: 500;
		letter-spacing: 0.02em;
		color: var(--chalk);
	}

	.channels a:hover .handle {
		color: var(--white);
	}

	.legal {
		grid-column: 1 / -1;
		font-size: 0.875rem;
		color: var(--chalk);
	}

	@media (max-width: 48rem) {
		footer {
			grid-template-columns: 1fr;
		}
	}
</style>
