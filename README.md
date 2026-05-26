# Video Editor Starter Kit — Auto-Extend Audio Demo

This is a fork of the official [CE.SDK Video Editor starter kit](https://github.com/imgly/starterkit-video-editor-ts-web) with one addition: a small plugin that **auto-extends every audio block to match the page's total duration** whenever a new clip is added (or anything else changes the timeline length).

The plugin lives in [`src/imgly/plugins/auto-extend-audio.ts`](src/imgly/plugins/auto-extend-audio.ts) — about 50 lines of code. It is wired up in [`src/imgly/index.ts`](src/imgly/index.ts) via `setupAutoExtendAudio(cesdk)`.

## How to verify

1. Open the StackBlitz / run locally.
2. Add an audio clip from the "Add Audio" panel — it lands at the default 5s duration.
3. Add or trim video clips on the background track — the audio block automatically grows or shrinks to match the page duration. Looping is enabled, so short music repeats to fill the timeline.

To opt-out for voiceovers or sound effects, tag those blocks at insertion time (e.g. via `engine.block.setMetadata`) and skip them in the `forEach` loop inside the plugin.

![Video Editor starter kit showing a video editing interface with timeline](./hero.webp)

## Getting Started

### Clone the Repository

```bash
git clone https://github.com/imgly/starterkit-video-editor-ts-web.git
cd starterkit-video-editor-ts-web
```

### Install Dependencies

```bash
npm install
```

### Download Assets

CE.SDK requires engine assets (fonts, icons, UI elements) served from your `public/` directory.

```bash
curl -O https://cdn.img.ly/packages/imgly/cesdk-js/$UBQ_VERSION$/imgly-assets.zip
unzip imgly-assets.zip -d public/
rm imgly-assets.zip
```

### Run the Development Server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Configuration

### Loading Content

Load content into the editor using one of these methods:

```typescript
// Create a blank video scene
await cesdk.actions.run('scene.create');

// Load from a template archive
await cesdk.loadFromArchiveURL('https://example.com/video-template.zip');

// Load from a scene file
await cesdk.loadFromURL('https://example.com/scene.json');

// Load from a video URL
await cesdk.createFromVideo('https://example.com/video.mp4');
```

See [Open the Editor](https://img.ly/docs/cesdk/web/guides/open-editor/) for all loading methods.

### Theming

```typescript
cesdk.ui.setTheme('dark'); // 'light' | 'dark' | 'system'
```

See [Theming](https://img.ly/docs/cesdk/web/ui-styling/theming/) for custom color schemes and styling.

### Localization

```typescript
cesdk.i18n.setTranslations({
  de: { 'common.export': 'Exportieren' }
});
cesdk.i18n.setLocale('de');
```

See [Localization](https://img.ly/docs/cesdk/web/ui-styling/localization/) for supported languages and translation keys.

## Architecture

```
starterkit-video-editor-ts-web/
├── src/
│   ├── index.ts              # Application entry point
│   └── imgly/
│       ├── index.ts          # Editor initialization
│       ├── config/
│       │   ├── plugin.ts         # Main plugin orchestration
│       │   ├── actions.ts        # Load, Save, Export actions
│       │   ├── features.ts       # Feature toggles
│       │   ├── settings.ts       # Engine behavior
│       │   ├── i18n.ts           # Internationalization
│       │   └── ui/               # UI layout configuration
│       └── plugins/
│           └── background-removal.ts
├── public/                   # Static assets
├── package.json
└── vite.config.ts
```

## Key Capabilities

- **Video Trimming** – Cut and arrange video clips on timeline
- **Text Overlays** – Add animated text and titles
- **Transitions** – Smooth transitions between clips
- **Audio** – Add background music and sound effects
- **Stickers & Graphics** – Overlay graphics and animations
- **Export** – MP4 video with configurable quality

## Prerequisites

- **Node.js v20+** with npm – [Download](https://nodejs.org/)
- **Supported browsers** – Chrome 114+, Edge 114+, Firefox 115+, Safari 15.6+

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Editor doesn't load | Verify assets are accessible at `baseURL` |
| Assets don't appear | Check `public/assets/` directory exists |
| Video doesn't play | Check browser autoplay policies and video format (MP4, WebM) |
| Watermark appears | Add your license key |

## Documentation

For complete integration guides and API reference, visit the [Video Editor Documentation](https://img.ly/docs/cesdk/starterkits/video-editor/).

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<p align="center">Built with <a href="https://img.ly/creative-sdk?utm_source=github&utm_medium=project&utm_campaign=starterkit-video-editor">CE.SDK</a> by <a href="https://img.ly?utm_source=github&utm_medium=project&utm_campaign=starterkit-video-editor">IMG.LY</a></p>
