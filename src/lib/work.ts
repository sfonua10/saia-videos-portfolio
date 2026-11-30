// Everything the site shows lives in this file.
// To add a video: copy one of the entries below into the series it belongs to
// and fill in the YouTube ID (the part after "watch?v=" or "/shorts/").

export type Tone = 'blue' | 'red' | 'white';

export interface Video {
	/** Unique, lowercase, used for keys. */
	slug: string;
	title: string;
	/** One plain line saying what the video is. */
	note: string;
	/** YouTube video ID. The thumbnail and the player both come from it. */
	youtube: string;
	/** Runtime as m:ss. Leave it out for Shorts. */
	runtime?: string;
	/** Release date, YYYY-MM-DD. */
	released: string;
	/** True for 9:16 cuts (Shorts). */
	vertical?: boolean;
	/**
	 * Total views across platforms, rounded down, such as '20K'. Leave it out unless
	 * the number helps. These were counted by hand on 2026-11-29, so update them now and then.
	 */
	views?: string;
	/** The same piece on other platforms: post IDs only. */
	tiktok?: string;
	x?: string;
	instagram?: string;
}

export interface Series {
	id: string;
	title: string;
	note: string;
	tone: Tone;
	columns: 2 | 3;
	videos: Video[];
}

export const profile = {
	name: 'Saia Fonua',
	statement: 'Hype videos and original songs for game day.',
	about:
		'I’m Saia Fonua. I make original songs and hype videos with AI tools, mostly for college football Saturdays in Utah. A matchup becomes a track, a full-length video, and vertical cuts for Shorts, TikTok, Reels and X.',
	channels: [
		{
			name: 'YouTube',
			handle: '@siosaiafonua9286',
			url: 'https://www.youtube.com/@siosaiafonua9286'
		},
		{ name: 'TikTok', handle: '@siosaiafonua', url: 'https://www.tiktok.com/@siosaiafonua' },
		{ name: 'X', handle: '@CougarTape', url: 'https://x.com/CougarTape' },
		{
			name: 'Instagram',
			handle: '@siosaiafonua',
			url: 'https://www.instagram.com/siosaiafonua/'
		}
	]
};

export const series: Series[] = [
	{
		id: 'blue-side',
		title: 'Blue side',
		note: 'BYU Cougars, 2026 season.',
		tone: 'blue',
		columns: 2,
		videos: [
			{
				slug: 'cougars-gonna-bite',
				title: 'Cougars Gonna Bite',
				note: 'BYU football hype video, cut to an original song',
				youtube: 'tF2_sWrV4FI',
				runtime: '3:17',
				views: '20K',
				released: '2026-10-17',
				tiktok: '7697774524649065741',
				x: '2111593155011530902'
			},
			{
				slug: 'twenty-eight-to-twenty-four',
				title: 'Twenty-Eight to Twenty-Four',
				note: 'The night Provo shook: BYU 28, No. 2 Notre Dame 24',
				youtube: 'CG3yz6nX2IM',
				runtime: '2:43',
				released: '2026-10-21',
				tiktok: '7699267343536442638',
				x: '2113031093926650287'
			},
			{
				slug: 'storm-the-gate',
				title: 'Storm the Gate',
				note: 'BYU vs UCF hype video, cut to an original song',
				youtube: 'm2-XmZ_QsVc',
				runtime: '4:58',
				released: '2026-10-23',
				tiktok: '7699703173749034253',
				x: '2113475862976717055'
			},
			{
				slug: 'saturday-in-provo',
				title: 'Saturday in Provo',
				note: 'BYU vs No. 2 Notre Dame hype video',
				youtube: 'RBmzyjtB3zA',
				runtime: '2:27',
				released: '2026-10-14',
				tiktok: '7696542206038904077'
			}
		]
	},
	{
		id: 'red-side',
		title: 'Red side',
		note: 'Utah Utes, 2026 season.',
		tone: 'red',
		columns: 2,
		videos: [
			{
				slug: 'hunt-the-buffalo',
				title: 'Hunt the Buffalo',
				note: 'Utah vs Colorado hype video',
				youtube: 'UeTJWA1FjhI',
				runtime: '3:08',
				views: '12K',
				released: '2026-10-16',
				tiktok: '7697300799180836109'
			},
			{
				slug: 'check-the-tape',
				title: 'Check the Tape',
				note: 'Utah 28, BYU 20, and the quarterback’s catch on 4th and 1',
				youtube: 'iCE1oU5RThc',
				runtime: '1:02',
				released: '2026-11-11',
				tiktok: '7706940371254775071',
				x: '2120541948964634737',
				instagram: 'Dfm1cQfvISm'
			},
			{
				slug: 'last-whistle',
				title: 'Last Whistle',
				note: 'Utah vs Cincinnati hype video',
				youtube: '5TAaEP0eUf4',
				runtime: '3:39',
				released: '2026-10-30',
				tiktok: '7702330113844694286',
				x: '2116041491756024099'
			},
			{
				slug: 'beehive-boot',
				title: 'Beehive Boot',
				note: 'Utah goes 2-0 in the state: 33-0 over Utah State, 28-20 over BYU',
				youtube: 'VV4cHvsPSyI',
				runtime: '3:45',
				released: '2026-11-25',
				tiktok: '7712170003025366286',
				x: '2125650638487105622',
				instagram: 'DgLIGkzBgcu'
			}
		]
	},
	{
		id: 'same-state',
		title: 'Same state',
		note: 'BYU and Utah in the same frame.',
		tone: 'white',
		columns: 2,
		videos: [
			{
				slug: 'holy-war',
				title: 'Holy War',
				note: 'Rivalry week: BYU vs Utah, cut to an original song',
				youtube: 'jk8QZxPGf54',
				runtime: '3:33',
				views: '11K',
				released: '2026-11-02',
				tiktok: '7703759664806169870',
				x: '2117437187570671915'
			},
			{
				slug: 'big-12-powerhouses',
				title: 'Big 12 Powerhouses',
				note: 'West Coast anthem music video for No. 2 Utah and No. 10 BYU',
				youtube: 'V5XwDlXQN0g',
				runtime: '3:42',
				released: '2026-11-13',
				tiktok: '7707495280924544270',
				instagram: 'Dfqr5Mvtsf2'
			}
		]
	},
	{
		id: 'out-of-state',
		title: 'Out of state',
		note: 'Lubbock, Tonga, and a game trailer.',
		tone: 'white',
		columns: 3,
		videos: [
			{
				slug: 'guns-up-bear-down',
				title: 'Guns Up, Bear Down',
				note: 'Texas Tech vs Arizona hype video',
				youtube: 'qLodp8y791g',
				runtime: '3:39',
				released: '2026-10-30',
				tiktok: '7702274511428734222',
				x: '2115987051774673363'
			},
			{
				slug: 'mate-maa-tonga',
				title: 'Mate Ma’a Tonga',
				note: 'Tonga rugby league hype video, from the Sipi Tau to Tonga v Samoa',
				youtube: 'dkvMUszuvfU',
				runtime: '2:20',
				released: '2026-10-31',
				tiktok: '7702675834967969037'
			},
			{
				slug: 'book-of-mormon-journeys',
				title: 'Book of Mormon Journeys',
				note: 'Trailer for a free browser game where you play as Nephi',
				youtube: 'EKpEcItTnWM',
				runtime: '0:26',
				released: '2026-11-14',
				tiktok: '7708177655840902413',
				x: '2121747166872129983',
				instagram: 'DfvcNkxPaW9'
			}
		]
	}
];

/** The most-watched piece, shown beside the headline at the top of the page. */
export const featured: Video = {
	slug: 'blue-christmas',
	title: 'Blue Christmas',
	note: 'BYU quarterback Bear Bachmeier with BYU Vocal Point, set to his best plays',
	youtube: 'fx7gCdjo7uw',
	released: '2026-11-24',
	views: '122K',
	vertical: true,
	tiktok: '7711750494754016525',
	x: '2125240467311013973',
	instagram: 'DgINuQ5BjAt'
};

export const verticalCuts: Video[] = [
	{
		slug: 'hunt-the-buffalo-vertical',
		title: 'Hunt the Buffalo',
		note: 'Utah vs Colorado',
		youtube: 'HmZpVy1Bxfo',
		released: '2026-10-16',
		vertical: true
	},
	{
		slug: 'saturday-in-provo-vertical',
		title: 'Saturday in Provo',
		note: 'BYU vs Notre Dame',
		youtube: 'V3dB9ClkGh4',
		released: '2026-10-14',
		vertical: true
	},
	{
		slug: 'byu-stuns-notre-dame-vertical',
		title: 'BYU Stuns Notre Dame',
		note: 'No. 8 BYU 28, No. 2 Notre Dame 24',
		youtube: 'x3U7C7Bo3Fg',
		released: '2026-10-21',
		vertical: true
	},
	{
		slug: 'check-the-tape-vertical',
		title: 'Check the Tape',
		note: 'Utah 28, BYU 20',
		youtube: 'NdT1x5ACveo',
		released: '2026-11-11',
		vertical: true
	},
	{
		slug: 'last-whistle-vertical',
		title: 'Last Whistle',
		note: 'Utah vs Cincinnati',
		youtube: 'qHJ8rhcFlPo',
		released: '2026-10-30',
		vertical: true
	},
	{
		slug: 'guns-up-bear-down-vertical',
		title: 'Guns Up, Bear Down',
		note: 'Texas Tech vs Arizona',
		youtube: 'QMATqWyGjc4',
		released: '2026-10-30',
		vertical: true
	}
];

export const allVideos: Video[] = [...series.flatMap((s) => s.videos), featured, ...verticalCuts];

export function thumbnail(video: Video): string {
	const file = video.vertical ? 'oar2.jpg' : 'maxresdefault.jpg';
	return `https://i.ytimg.com/vi/${video.youtube}/${file}`;
}

export function watchUrl(video: Video): string {
	return video.vertical
		? `https://www.youtube.com/shorts/${video.youtube}`
		: `https://www.youtube.com/watch?v=${video.youtube}`;
}

export const PLAYER_ORIGIN = 'https://www.youtube-nocookie.com';

export function embedUrl(video: Video): string {
	return `${PLAYER_ORIGIN}/embed/${video.youtube}?autoplay=1&rel=0&playsinline=1`;
}

/** A silent, looping player with no controls, for previews. `pageOrigin` is the site's own address. */
export function previewUrl(video: Video, pageOrigin: string): string {
	const options = new URLSearchParams({
		autoplay: '1',
		mute: '1',
		loop: '1',
		playlist: video.youtube, // YouTube only loops when the video is also its own playlist
		controls: '0',
		disablekb: '1',
		fs: '0',
		iv_load_policy: '3',
		playsinline: '1',
		rel: '0',
		enablejsapi: '1', // lets the page hear when playback starts
		origin: pageOrigin
	});
	return `${PLAYER_ORIGIN}/embed/${video.youtube}?${options.toString()}`;
}

/** Every place the piece can be watched, YouTube first. */
export function watchLinks(video: Video): { name: string; url: string }[] {
	const links = [{ name: 'YouTube', url: watchUrl(video) }];
	if (video.tiktok)
		links.push({
			name: 'TikTok',
			url: `https://www.tiktok.com/@siosaiafonua/video/${video.tiktok}`
		});
	if (video.x) links.push({ name: 'X', url: `https://x.com/CougarTape/status/${video.x}` });
	if (video.instagram)
		links.push({ name: 'Instagram', url: `https://www.instagram.com/reel/${video.instagram}/` });
	return links;
}

const dateFormat = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	day: 'numeric',
	year: 'numeric',
	timeZone: 'UTC'
});

export function releasedOn(video: Video): string {
	return dateFormat.format(new Date(`${video.released}T00:00:00Z`));
}
