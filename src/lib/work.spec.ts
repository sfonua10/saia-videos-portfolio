import { describe, expect, it } from 'vitest';
import {
	allVideos,
	embedUrl,
	previewUrl,
	releasedOn,
	thumbnail,
	watchLinks,
	watchUrl
} from './work';

describe('video data', () => {
	it('gives every video a unique slug and YouTube ID', () => {
		const slugs = allVideos.map((video) => video.slug);
		const ids = allVideos.map((video) => video.youtube);
		expect(new Set(slugs).size).toBe(slugs.length);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it('uses well-formed YouTube IDs, dates and runtimes', () => {
		for (const video of allVideos) {
			expect(video.youtube, video.slug).toMatch(/^[\w-]{11}$/);
			expect(video.released, video.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
			expect(Number.isNaN(Date.parse(video.released)), video.slug).toBe(false);
			if (video.runtime) expect(video.runtime, video.slug).toMatch(/^\d+:\d{2}$/);
			if (video.views) expect(video.views, video.slug).toMatch(/^\d+(\.\d)?[KM]$/);
		}
	});
});

describe('video links', () => {
	const wide = allVideos.find((video) => video.slug === 'check-the-tape')!;
	const tall = allVideos.find((video) => video.slug === 'blue-christmas')!;

	it('points wide videos at the watch page and Shorts at the Shorts page', () => {
		expect(watchUrl(wide)).toBe('https://www.youtube.com/watch?v=iCE1oU5RThc');
		expect(watchUrl(tall)).toBe('https://www.youtube.com/shorts/fx7gCdjo7uw');
	});

	it('picks the thumbnail that matches the shape', () => {
		expect(thumbnail(wide)).toBe('https://i.ytimg.com/vi/iCE1oU5RThc/maxresdefault.jpg');
		expect(thumbnail(tall)).toBe('https://i.ytimg.com/vi/fx7gCdjo7uw/oar2.jpg');
	});

	it('embeds through the no-cookie player', () => {
		expect(embedUrl(wide)).toContain('https://www.youtube-nocookie.com/embed/iCE1oU5RThc');
	});

	it('builds a muted, looping preview that reports back to this site', () => {
		const url = new URL(previewUrl(tall, 'https://example.com'));
		expect(url.origin + url.pathname).toBe('https://www.youtube-nocookie.com/embed/fx7gCdjo7uw');
		expect(url.searchParams.get('mute')).toBe('1');
		expect(url.searchParams.get('loop')).toBe('1');
		expect(url.searchParams.get('playlist')).toBe('fx7gCdjo7uw');
		expect(url.searchParams.get('origin')).toBe('https://example.com');
	});

	it('lists YouTube first, then only the platforms the video is on', () => {
		expect(watchLinks(wide).map((link) => link.name)).toEqual([
			'YouTube',
			'TikTok',
			'X',
			'Instagram'
		]);
		const youtubeOnly = allVideos.find((video) => video.slug === 'last-whistle-vertical')!;
		expect(watchLinks(youtubeOnly).map((link) => link.name)).toEqual(['YouTube']);
	});

	it('formats the release date without shifting the day', () => {
		expect(releasedOn(wide)).toBe('Nov 11, 2026');
	});
});
