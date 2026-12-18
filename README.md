# InsideBar AI

InsideBar AI is a Chrome and Edge extension for opening AI provider websites beside your current tab. It lets you reuse prompts and save and search conversations you choose to keep. It uses provider websites, not an API key. A provider may still require its own login or subscription.

![Version](https://img.shields.io/badge/version-1.7.2-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Languages](https://img.shields.io/badge/languages-10-brightgreen.svg)
![Test](https://github.com/shengdabai/insidebar-ai/actions/workflows/test.yml/badge.svg)

## Try it from source

1. In a separate Chrome or Edge profile, open `chrome://extensions` or `edge://extensions`. Enable **Developer mode**, choose **Load unpacked**, and select the checked-out folder containing [manifest.json](manifest.json). No npm build is required to load that folder.
2. Use the InsideBar AI toolbar icon to open the side panel. Open the prompt library and try saving a synthetic prompt before interacting with a provider.
3. The sidebar loads provider websites. Sign-in, embedding and input support depend on the provider and browser. Loading the extension or building a ZIP does not establish that a live provider will work.

Firefox metadata is present for compatibility checks. The sidebar itself uses `chrome.sidePanel` and does not open in Firefox.

## Check and package

Use Node.js 22, as in the [test workflow](.github/workflows/test.yml). From the repository root:

```bash
npm ci
npm run lint
npm test -- --run
npm run build
```

The tests use mocked browser APIs. Lint checks the extension package and may report compatibility warnings. The build writes a ZIP to `web-ext-artifacts/`, omitting tests, tools, screenshots and npm files. It does not publish to an extension store. Before a release, check panel opening, provider switching, prompt insertion, saving a synthetic conversation and history search in a test profile. Provider availability, site permissions and actual browser behavior require separate checks.

## What the extension can access

- Your saved prompts and conversations are stored in IndexedDB. Preferences can sync through the browser. The settings export is a readable JSON file that can contain conversations, URLs and prompts.
- A page context-menu action can use the selected text and, depending on settings, its source URL. If nothing is selected and the page is accessible, the action can extract page text. Choosing a provider can place that text into the provider’s website. Do not use the action on sensitive pages or selections unless you intend to share the content.
- If you enable clipboard auto-paste, opening the prompt workspace without a selection can read the clipboard. Saved-history Markdown is filtered before rendering, but external images can still make network requests.
- The manifest lists provider and GitHub host access and a general page-extraction content script. Settings can contact GitHub to check the upstream version. See [Privacy and data handling](PRIVACY.md) for details.

## Directory Structure

```text
Insidebar-AI/
├── manifest.json       # Chrome / Edge Manifest V3 extension definition
├── background/         # Extension service worker (service-worker.js)
├── content-scripts/    # Provider-specific extractors, Enter-key & text injection scripts
├── sidebar/            # Side panel UI (sidebar.html, sidebar.js, sidebar.css, marked.min.js)
├── options/            # Settings & import/export UI (options.html, options.js, options.css)
├── modules/            # Core logic: providers, prompt/history managers, i18n, theme, URL validation
├── data/               # Built-in prompt libraries and version metadata
├── rules/              # Declarative Net Request header rules (bypass-headers.json)
├── libs/               # Vendored Readability.js for page content extraction
├── _locales/           # 10-language extension localization bundles
├── icons/              # Extension, provider, and UI icons
├── tools/              # Prompt library transformation script
├── tests/              # Vitest regression & security test suites
├── Screenshots/        # Extension preview screenshots
├── vitest.config.js    # Vitest test configuration
├── package.json        # Lint, test, and web-ext packaging scripts
├── PRIVACY.md          # Privacy and data-handling notice
├── SECURITY.md         # Security reporting policy
├── CHANGELOG.md        # Release changelog
└── LICENSE             # MIT License
```

## Repository map

| Path | Purpose |
| --- | --- |
| [sidebar](sidebar/) and [options](options/) | Side panel, prompts, history and settings |
| [background](background/) and [content-scripts](content-scripts/) | Browser actions and provider/page integrations |
| [modules](modules/) and [data](data/) | Storage, settings, provider definitions and built-in prompt data |
| [tests](tests/) and [Screenshots](Screenshots/) | Browser API fixtures and screenshots |

## History, search and imports

- Settings imports skip a matching prompt or conversation and keep the existing record. A prompt matches by title, ignoring case and surrounding whitespace. If several local prompts share a title, the oldest is the match. A conversation matches by title plus a timestamp within one minute. Imported IDs and internal overwrite controls do not select local records.
- The programmatic overwrite strategy, not offered in Settings, replaces a matching record’s imported fields without changing its local ID. It preserves local favorites, plus prompt use count, last-used time and creation time. Both strategies add unmatched rows and leave records absent from the file alone. Within one import, a later row with the same prompt title replaces the earlier row under overwrite and is skipped under skip.
- History search accepts multiple providers and tolerates partial names, case differences and minor spelling differences. Search applies provider filters after scanning saved conversations. Original-conversation links accept HTTP(S) only.

## License & Attribution

See [CHANGELOG.md](CHANGELOG.md). Report sensitive issues privately using [SECURITY.md](SECURITY.md). The repository is maintained by [Tony Sheng](https://github.com/shengdabai) and based on [Xiaolai’s InsideBar AI](https://github.com/xiaolai/insidebar-ai). Licensed under the [MIT License](LICENSE).
