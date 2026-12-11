# The Point

Interactive news demo with a Payload CMS editorial backend. The reader simulates payments and rewards.

## Run

Use Node.js 24.22.1 or newer (`.node-version` is provided).

npm install
npm run dev

The static demo runs at http://localhost:5173. The database-backed publication directory runs at http://localhost:3000 and the CMS at http://localhost:3000/admin. The static demo’s development server also proxies `/admin`, `/api`, `/preview`, `/publications` and publication slugs to the CMS, so http://localhost:5173/admin works too. Open `/publications` on either server to explore CMS publications. No login or first-user setup is required: everyone uses a shared editor identity and can create, edit, and delete content.

`npm run dev:web` and `npm run dev:cms` start either app independently. SQLite is created automatically in `cms/data/payload.db`; uploaded files are stored in `cms/media/`. Both survive restarts and are ignored by Git.

The static reader also serves `/real-publishers/` in development and in the web build. **Discover → Bookshelf** lists 24 publication editions. Daily Mail, The Guardian, The Sun, The Times and Good Housekeeping use supplied logos. The North American and Nine Publishing editions use text mastheads and publisher-inspired palettes. Their stories come from the fictional demo catalogue. The wallet, reading progress and newsletter choices are stored separately from the root demo. See the [logo sources](public/publisher-logos/SOURCES.md) and [Nine brand references](https://www.nineforbrands.com.au/branding/).

The [UK publisher catalogue](src/realPublisherCatalog.ts) and [international publisher catalogue](src/internationalPublishers.ts) assign headline, body and interface fonts. The browser uses the requested custom families when installed locally, with system fonts and open webfonts as fallbacks. To serve a licensed webfont to all readers, add an `@font-face` declaration using its family name from the catalogue. The demo has no New York Times supplement edition for NYT Karnak.

Open `/publishers/` for a plain list of direct links to every static edition, including `/the-sun`, `/daily-mail` and `/the-scoop`. These demo routes work on the Vite server and in the static build. `/publications` is the CMS directory.

The Sun and Good Housekeeping editions each open with three Axate summaries of published reporting, followed by fictional demo stories. The summaries link to their sources and show the photo credits and Creative Commons licences in the article.

Open **Bookshelf** from the top of Discover to browse publication covers. Swipe sideways or use the arrows to browse. The publication you are reading appears first and is labelled **Current edition**. Select it to return to where you were reading.

Tap the plus above the publisher logo on a Discover cover to save that publisher. Tap the checkmark to remove it. The bottom navigation switches between **Favourites**, **Discover**, and **My Axate**, which opens the wallet. Favourites are saved in this browser. On `/real-publishers/`, the heart in the reader controls the same favourites.

Stories on `/real-publishers/` open with a full-height video or photo. The Daily Mail, The Sun and The Times reuse clips from their own folders in `videos/` across the existing video slots. The web build serves the browser-ready MP4s from each folder’s `web/` subfolder. The Guardian and Good Housekeeping use photo covers.

Scroll down from a full-height photo to read the same story, or choose **Read story** to jump to the text. Swipe left for the next story and right for the previous one. From a video cover, swipe right or choose **Read story** for the article. Swipe left from the text or choose **Back to video** to return to the video cover. Swipe up or down on the video cover to move between stories. Full-height videos start muted when browser settings allow it and keep the story photo visible if playback is unavailable. Tap a number in **Today’s journey** to jump directly to an article.

On the bonus page, swipe right to return to the last article or left to open the next saved publisher in the Favourites bookshelf order. The list wraps at the end. If you’re reading a publication outside your favourites, the first favourite is next.

## Editorial workflow

1. Open **Publications**, create a publication, and enter its name, headline, uploaded logo, and one **Brand colour** hex value (for example `#2563eb`). The **Slug** is generated from its name on first save. Media uploads ask for a description / alt text.
2. Save the publication, then use **Add new** in its **Editions** section. The publication is filled in automatically. Set the start and end dates; the edition is named from those dates. The end cannot precede the start.
3. Add articles inside the edition. Each has a title, a Lexical rich-text body (formatting toolbar, headings, links, lists, quotes, and inline images), and a main image or video URL.
4. Collapse article rows and drag their handles into reading order, then save the edition. The array order returned by the API is the reading order. Articles belong to that edition rather than a separate shared article library.

**Articles & editions** is the main editorial workspace. Article writing is the main panel, with publication and dates in the edition details sidebar. Article fields open immediately; use **Collapse All** when arranging the reading order.

Save a new edition once, then click **Live preview** above the articles to open Payload’s split-screen reader while you write. Unsaved headlines, rich text, images, video links, publication selection, dates, and article ordering update automatically. Both live and saved previews always use a 390 × 844 phone viewport. The reader follows the article you edit, preserves its scroll position while typing, and shows full article text without simulated charges or automatic page turns. Live changes stay in memory; click **Save** to store them. **Hide live preview** returns to the full editor.

To test the saved edition’s reading experience, save it and click **Saved preview** above the articles (or **Preview** next to Save). This opens a new tab at `/preview/editions/<id>` using the same Svelte reader, layouts, and components as the root demo. It includes swipe/arrow-key navigation, directional transitions, the reading journey, simulated 20p edition unlocking and wallet top-ups, story cards and collections, halfway and finish moments, completion XP/streaks, and publication discovery. Article counts, milestone copy, and navigation adapt to the saved edition's length. Rich text, uploaded images, video links, the publication logo/headline, and the edition date come from Payload.

Preview wallet/progress use a separate localStorage key for each edition and never change `the-point-demo-v3`. The preview toolbar offers **Reset preview**, **This edition**, **Refresh**, and **Edit edition**; save changes in the editor, then refresh to load them. Discovery includes the existing demo publications so network interactions and the completion bonus remain available. Empty and future editions can also be previewed. Installation and service-worker registration stay with the root demo, so editorial previews do not overwrite its offline app.

In development, the preview loads the reader from the same host on Vite port 5173; run `npm run dev` for both apps. Set `READER_DEV_ORIGIN` in `cms/.env` if Vite is on another port/host. A CMS production build bundles the same reader and its assets into `cms/public/reader/`, so production previews work without a Vite server.

The static GitHub Pages demo keeps its fictional dataset. The Fly-hosted publication directory and public readers use the SQLite-backed CMS content. Public readers have no editorial preview toolbar, show only their own publication’s articles, and keep browser progress separate from both previews and the static demo. Wallet/payments remain simulated; no real payment service is connected.

Payload exposes the content at `/api/publications`, `/api/editions`, and `/api/media`. For example, `/api/editions?where[publication][equals]=1&sort=-startDate&depth=1` returns a publication's editions with their ordered articles and populated media. The publication response also includes its related editions through a join field. Delete a publication's editions before deleting the publication.

## Build

npm run build
npm run preview

`npm run build` checks/builds the static reader and the CMS. Set `PAYLOAD_SECRET` in `cms/.env` first (see `cms/.env.example`), or supply it in the build environment. `npm run start:cms` serves the production CMS build on port 3000. `npm run preview` only serves the static reader. For a reader-only build, use `npm run build:web`; the GitHub Pages workflow uses this command because Pages cannot run Payload.

`npm run check` checks both apps. `npm run test:cms` checks the content workflow against an isolated temporary SQLite database, plus variable-length reader navigation, rich-text preview trimming, and media/link handling. The CMS regenerates its admin import map automatically before development startup and production builds. `npm run cms:generate` regenerates Payload types and the admin import map after changing fields or editor features. If an already-running dev server reports a missing custom component after an edit, refresh the admin; restarting `npm run dev` will regenerate the map before Next.js loads it.

## Publication URLs and colours

Every publication has a unique public URL such as `/test-gazette`. The slug is generated on first save, with numeric suffixes for duplicate names; renaming a publication keeps its URL. You can edit the slug explicitly to change its address. Reserved app routes such as `admin`, `api`, `reader`, `preview`, and `health` cannot be used. Existing local publications receive slugs when the CMS next starts.

A public URL selects that publication’s most recent saved edition whose start date has arrived. Future editions remain preview-only until their start date. If no started edition has articles, the publication shows a “next edition is on its way” page. Unknown publication URLs return 404. Saved edits become visible on refresh; there is no separate publish/draft workflow.

Set **Brand colour** to a three- or six-digit hex value. The reader derives a tinted paper/background, masthead, buttons and accent colours, choosing dark or light text for readable contrast. The same palette appears in editorial previews. Public readers use the uploaded logo and publication headline. **Preview** on a publication opens its public URL.

## Deploy on Fly.io

`Dockerfile` builds the Svelte reader assets and the standalone Next/Payload server together. Production listens on `0.0.0.0:8080`: the container's `PORT`, Docker `EXPOSE`, and Fly's `http_service.internal_port` all agree. `fly.toml` runs one Machine in London (`lhr`) with a persistent volume mounted at `/data`: SQLite is `/data/payload.db` and uploads are `/data/media`. Change the region if needed and keep the volume in the same region. Fly volumes belong to one Machine and are not replicated automatically: keep this configuration at one Machine. See [Fly volume storage](https://docs.fly.io/volumes/overview).

Install/login to `flyctl`, choose a globally unique app name, and set `app` in `fly.toml` to it (currently `point-beta`). From the repository root:

```sh
fly apps create point-beta
fly volumes create point_media_data --region lhr --size 3 --app point-beta
fly secrets set PAYLOAD_SECRET="$(openssl rand -hex 32)" --app point-beta
fly deploy --app point-beta --config ./fly.toml --ha=false
fly scale count 1 --app point-beta
```

Open `https://YOUR_APP_NAME.fly.dev/` for the publication directory, `/admin` for editing, and `/<publication-slug>` for a reader. The runtime requires a stable secret; do not replace it on each deploy. The Docker build uses a separate disposable build secret and never packages local `.env`, databases, uploaded files or `node_modules` from your machine. A first deployment starts with an empty database: create publications/editions in the deployed admin. Existing local content is not uploaded by deployment.

The checked-in initial migration creates the production database on the mounted volume. Payload applies pending migrations during initialization; `/health` checks the server and database before Fly routes traffic. There is no Fly `release_command`, because release Machines do not mount persistent volumes. See [Payload runtime migrations](https://payloadcms.com/docs/database/migrations#running-migrations-in-production) and [Fly release commands](https://docs.fly.io/reference/configuration#run-one-off-commands-before-releasing-a-deployment).

For subsequent schema changes, generate and commit a migration before redeploying:

```sh
npm run cms:generate
npm run migrate:create --workspace @point-media/cms -- describe_the_change
```

Commit the generated `.ts`, `.json` and migration `index.ts` together. Local development pushes schema changes automatically; do not copy a development SQLite database over a migrated production database. The Fly volume keeps database records and uploads across deploys/restarts; daily volume snapshots are retained for 14 days. A single Machine/volume does not provide database replication or high availability.

For a local container check:

```sh
docker build -t point-media .
docker run --rm -p 3000:8080 -v point-media-data:/data \
  -e PAYLOAD_SECRET="$(openssl rand -hex 32)" point-media
```

The public directory is served by Next on Fly; GitHub Pages continues to host only the static demo. `npm run test:cms` includes a production-mode test that migrates an empty temporary database, uploads a logo, saves a publication, restarts Payload and verifies persistence.

### Recover a failed first deployment

For `point-beta`, run these commands from the repository root after `fly auth login`:

```sh
fly ips list --app point-beta
fly config show --app point-beta --toml
```

If the app has no shared IPv4, allocate one with `fly ips allocate-v4 --shared --app point-beta`. If public IPv6 allocation failed with `org_slug is only supported with private_v6 type`, retry explicitly with `fly ips allocate-v6 --app point-beta`, without `--org`, `--network` or `--private`. This site needs public addresses; `--private` creates an address for Flycast private networking. Update `flyctl` if the same allocation error persists. See [Fly public IP allocation](https://docs.fly.io/networking/app-services/#allocate-a-public-or-private-ip-to-the-app).

Redeploy using this repository's explicit configuration:

```sh
fly deploy --app point-beta --config ./fly.toml --ha=false --wait-timeout 5m
fly checks list --app point-beta
```

When deploying through Fly's dashboard/GitHub integration, commit the updated `Dockerfile` and `fly.toml`, and use the repository-root `fly.toml` for the deployment. A previously built image can also use the corrected port when deployed with this file: its `[env] PORT = "8080"` overrides the image's default. The running service must show `internal_port = 8080` and Next must listen on `0.0.0.0:8080`. Development continues to use port 3000. If checks still fail after the ports agree, inspect `fly logs --app point-beta` and `fly checks list --app point-beta`; the health endpoint checks SQLite initialization as well as HTTP availability.

**Admin and API writes retain the existing open shared-editor access, including on Fly. Anyone with the deployed URL can edit/delete content.** The `PAYLOAD_SECRET` secures Payload internals; it does not add an editor login. The custom `open-editor` strategy is in `cms/collections/Editors.ts`, and CRUD rules are in `cms/collections/access.ts`.

## Phone demo

This is configured as an installable PWA for easier demos.

On iOS, open the hosted HTTPS URL in Safari, tap Share, then Add to Home Screen. On Android, use the in-app Install app control or the browser's install prompt/menu. The installed demo launches full screen, works after its first successful load, and keeps its state on the device.

Svelte 5 + Vite + TypeScript; localStorage retains the demo state between launches, with sessionStorage as a fallback. Reset demo restores the initial £1 balance. The reader uses no payment service or account integration. Photography credits are in public/PHOTO-CREDITS.txt.

## Structure

`src/App.svelte` composes the publication shell. The article reader, scroll unlock footer, discovery deck, wallet sheets, and notifications live in `src/components/`. Shared reactive demo state and reading/payment actions are in `src/demo.svelte.ts`; publication and story helpers are in `src/data.ts`. `src/style.css` retains the publication themes.

The six publication names, taglines, and palettes are defined in `src/data.ts`. Wordmarks and icons use the SVGs in `public/newspaper-logos/`. The previous four publication IDs migrate to the new brands when saved state loads, keeping the wallet and article progress.

Discover shuffles 56 distinct fictional articles across the six demo publications. The 24 November stories are randomly assigned across the network, with four new articles per title; their placement stays the same on reload. Editions vary in length: The Scoop has 12 articles, Brightwire 10, Full Time 14, The Evening Lantern 11, The Northgate Ledger 16, and Pitchline 9. Every Discover card opens its full article in that publication. The carousel loops in both directions without a position or total counter. Imported stories retain their original headlines, text, bylines, and dates, with existing demo photography used as illustrations.

Discover's **Bookshelf** button opens a horizontal row of publication covers. Covers keep each title's logo and lead headline, and their buttons include the publication name and article count. Tap a cover to open its edition. The **Discover** tab returns to the same carousel card. Public readers also include other publications returned by the Discover API, grouped into one cover per edition.

Discover alternates video and image covers across all 56 demo stories: 28 videos and 28 images, starting with a video and keeping the pattern when the carousel loops. Stories are shuffled within each media group. Covers fill the screen without card borders; videos autoplay muted and loop. Only the active card loads a player; its photo stays visible until playback starts or if the video is unavailable. Reduced-motion and data-saving preferences keep the photo instead.

Six clips from the supplied stock-footage playlist are reused across randomly chosen stories to balance video and image covers. The same clip animates its Discover card and appears above the story numbers with the headline overlaid. Photo stories keep the headline above the image. Sources and story assignments are listed in `public/VIDEO-CREDITS.txt`.

Articles use a responsive newspaper layout with publication-specific headline fonts, paper colours, bylines, photo captions, and pull quotes. Swipe left or right to move between articles. Free previews show 25–50% of the article text, including the opening paragraph. The percentage varies by article and stays consistent on revisits. The fixed 20p footer tracks the scroll to the end of that preview before unlocking every full article in the edition for one charge. The minimum-scroll guard still prevents a charge on arrival. Subsequent articles and revisits open in full without another charge; each publication's edition is purchased separately. The wallet shows editions unlocked and actual unlock spending. Older article purchases carry over to the full edition without a new charge, preserving the balance, historical spending, and reading progress.

The sticky “Today’s journey” indicator follows the current article through the edition and highlights previously opened stories. Finishing the edition unlocks a bonus preview, numbered one beyond that edition's article count. The same `EditionJourney.svelte` component stays mounted across navigation, uses publication colours, and provides screen-reader announcements and a layout for enlarged text. Longer editions put the bonus marker below the article steps to keep every number legible. Saved completion screens remain on the bonus page after reload; saves beyond the end of a shortened edition resume on its final article while retaining the wallet and history.

Each article offers its publication's newsletter halfway through the displayed text, including CMS rich text. **Enable newsletter** changes to a checked **You’re subscribed** button and stays enabled across articles and reloads, separately for each publication. This is a symbolic signup: it does not collect an email address or send a request. Choices are saved under `the-point-newsletters-v1`, with a session-storage fallback; CMS choices follow the publication across its editions. **Reset everything** clears newsletter choices along with the demo state.

The partner moment is paused with `partnerMomentEnabled = false` in `src/demo.svelte.ts`. Navigation skips it in both directions, and saves on that moment resume at the next article. Its content, styling, and reward logic remain available for reuse; previously earned credits stay in the wallet and receipt. Set the flag to `true` to restore it.

Each article has a numbered `EditionCard.svelte` cover. Reaching the end of an unlocked full article collects its card once, records it in the publication's `collected` map, and marks the journey segment with a check. The reader's “Your set” button and the completion page open `EditionCollection.svelte` inside the existing dialog, showing every card in that edition and allowing readers to revisit a story. Opening the collection makes no wallet transaction; previously unlocked stories remain unlocked when revisited. Older saves preserve their wallet, visited stories, and unlocks, starting with no cards collected.

The middle article (rounded up for odd edition lengths) closes with `HalfwayMoment.svelte`: a collection seal, stamps for the first half's cards, and the topics in that publication's second half. Shared `halfwayProgress()` derives the milestone from the collected cards, not visits or unlocks. A newly earned milestone pauses automatic advancement so the reader can continue by button, swipe, or arrow key. If needed, it reveals the checkpoint below the sticky masthead and journey; reduced motion makes that adjustment immediate. Revisits and restored saves retain the milestone without replaying its celebration, and normal auto-advancement resumes on those revisits. No new wallet transaction or storage schema is introduced.

Every publication opens directly on its first article. The masthead and First article button return there; older saved cover screens also resume on the first article.

Wallet updates and edition unlocking update the existing components. The reader remounts only when navigating to another story, publication, or screen. Existing saved progress uses the same storage key.

`src/editionNavigation.ts` gives story changes a 360ms directional handoff, using viewport view-transition snapshots while the masthead, journey, and unlock footer stay anchored. Only one live reader is mounted, and scroll resets before the next reader starts its unlock/collection timers. Rapid navigation commits pending destinations once and skips obsolete motion. Browsers without the API use a small card-only reveal; reduced motion navigates immediately, including when the preference changes mid-turn. Publication and collection sheets retain their own navigation treatment. Optional browser model tools await the destination update before reporting its state.

Run `npm run check:web` for Svelte and TypeScript diagnostics. `npm run build:web` runs those checks before generating the static site.

## Performance

Photos use responsive WebP variants at 480, 960, and 1920 pixels, with the original JPEGs as a fallback. Generated assets have content hashes and live in `public/images/optimized/`; `src/image-assets.json` maps each photo to its variants. If photographs change, install Pillow in your Python environment and run `python3 scripts/optimize-images.py`. These files are checked in, so normal builds do not require Python.

Wallet sheets and the discovery deck load on demand. Discover alternates video and photo covers throughout the loop, repeating the smaller group when needed to keep every article available. Background videos load when visible and pause when the page or article is hidden. Reduced motion and data saving disable autoplay. Discover and article backgrounds retain their photograph fallback. Scroll geometry refreshes on layout changes rather than every scroll frame. Content-hashed scripts and photos use the service worker cache without repeated background downloads.
