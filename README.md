# saia-videos-portfolio

Saia Fonua's video portfolio: hype videos and original songs, grouped into series and played in place from YouTube. Built with SvelteKit.

## Run it

```sh
npm install
npm run dev
```

Then open http://localhost:5173.

## Add or change a video

Everything the site shows is in `src/lib/work.ts`: the intro line, the About text, the channel links, and every video.

To add a video, copy an existing entry into the series it belongs to and fill in:

- `youtube`: the video ID, the part after `watch?v=` or `/shorts/`. The thumbnail and the player both come from it.
- `title`, `note`, `released`, and `runtime` (leave `runtime` out for Shorts).
- `tiktok`, `x`, `instagram`: the post IDs for the same piece on those platforms, if it's there. They become the "Watch on" links in the player.
- `vertical: true` for 9:16 cuts.
- `views`: optional total across platforms, like `'20K'`. It's typed by hand, so only add it where the number helps, and update it now and then.

To add a series, add another block to the `series` list in the same file.

## Check it

```sh
npm run check     # types
npm run lint      # formatting and lint
npm run test:unit # data and link checks
npm run test:e2e  # opens the site in a browser and plays a video
npm run build     # production build
```

# saia-videos-portfolio
